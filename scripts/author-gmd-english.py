"""One-off authoring aid. Inference is local to the runner; no student/runtime API.
Keep the generated static overlay under review before publishing it.
"""
import json
import re
import sys
from collections import OrderedDict
from pathlib import Path

import torch
from transformers import AutoModelForSeq2SeqLM, AutoTokenizer

MODEL = "Helsinki-NLP/opus-mt-id-en"
INVARIANTS = {
    "id", "key", "slug", "kind", "type", "mode", "code", "domain", "difficulty",
    "correctOptionId", "misconceptionTag", "latex", "unit", "data", "sourceDetails",
    "relatedProblemId", "analysisFormat", "theoryOnly", "url", "playback", "defaultPlaying",
}
TOPIC_TITLES = [
    "Fundamentals and free vibration", "Energy and equivalent parameters",
    "Viscous damping and identification", "Dry friction damping",
    "Harmonic forcing and phase", "Rotating unbalance", "Vibration isolation",
    "Vibration instruments", "Two degrees of freedom and mode shapes",
    "Dynamic vibration absorbers",
]
GLOSSARY = {
    "Mode": "Mode", "Rasio frekuensi r": "Frequency ratio r",
    "Sudut awal": "Initial angle", "Simpangan awal": "Initial displacement",
    "Rasio redaman ζ": "Damping ratio ζ", "Diketahui dan ditanya": "Known and find",
    "Asumsi dan model": "Assumptions and model", "Alur analisis": "Analysis",
    "Hasil dan pemeriksaan": "Results and checks",
    "UTS 1": "Midterm 1", "UTS 2": "Midterm 2", "UAS": "Final exam",
    "Semester 1": "Semester 1", "D’Alembert": "D’Alembert",
    "Nilai contoh untuk eksplorasi; gambar mengikuti susunan sistem. Panah FBD menyatakan arah acuan, bukan besar gaya.": "Sample values for exploration; the drawing follows the system layout. FBD arrows show reference directions, not force magnitudes.",
    "Panah FBD menyatakan arah acuan. Grafik dan gerak memakai waktu yang sama; pembesaran gerak hanya untuk tampilan.": "FBD arrows show reference directions. The graph and motion use the same time; motion is magnified only for display.",
    "Model uji massa–pegas dan diagram benda bebas": "Mass–spring test model and free-body diagram",
    "Model contoh untuk metode massa–pegas; nilai parameter bukan data ujian. Simpangan x positif ke bawah dari setimbang statis. FBD membedakan berat, gaya pegas total, dan gaya inersia.": "Example model for the mass–spring method; the parameters are not exam data. Displacement x is positive downward from static equilibrium. The FBD distinguishes weight, total spring force, and inertia force.",
    "koordinat": "coordinates", "getaran bebas": "free vibration",
    "energi": "energy", "ekuivalen": "equivalent", "menggelinding": "rolling",
    "puntir": "torsion", "redaman": "damping", "identifikasi": "identification",
    "gesekan": "friction", "berhenti": "stopping", "getaran paksa": "forced vibration",
    "resonansi": "resonance", "fase": "phase", "rotor": "rotor",
    "isolasi": "isolation", "transmisibilitas": "transmissibility",
    "suspensi": "suspension", "akselerometer": "accelerometer",
    "seismometer": "seismometer", "galat": "error", "dua DoF": "two DOF",
    "modus getar": "mode shape", "matriks": "matrix", "antiresonansi": "antiresonance",
    "keputusan model": "model selection", "kondisi awal": "initial conditions",
    "logarithmic decrement": "logarithmic decrement", "Coulomb": "Coulomb",
    "rpm": "rpm", "unbalance": "unbalance", "absorber": "absorber",
}
MATH_LABELS = {
    "(vertikal)": "(vertical)", "atas": "top", "batang": "rod", "batas": "limit",
    "dari cakram 1": "from disk 1", "kanan": "right", "kiri": "left",
    "km/jam": "km/h", "kritis": "critical", "nyata": "real", "puncak": "peak",
    "setengah siklus": "half cycle", "siklus": "cycle", "simpul": "node",
    "tetap": "fixed",
}
# Protected math/links/quantities and Markdown punctuation survive authoring verbatim.
PROTECTED = re.compile(
    r"(\$\$[\s\S]*?\$\$|\$(?:\\.|[^$\n])+\$|"
    r"\x60[^\x60\n]+\x60|\]\([^)\n]+\)|https?://[^\s\])]+|"
    r"\*\*|(?<!\w)\[|\]|(?<!\w)(?:[+-]?\d+(?:[.,]\d+)*(?:[eE][+-]?\d+)?)(?!\w)|"
    r"[|]|\n+)"
)
LETTER = re.compile(r"[A-Za-zÀ-ÿ]")
MARKER = re.compile(r"ZXQ(\d+)QXZ")
PREFIX = re.compile(r"^(\s*(?:#{1,6}\s+|[-*]\s+|\d+\.\s+|>\s+))")
SOURCE_TERMS = re.compile(r"^(UTS [12]|UAS) (\d{4}) · Soal (.+)$")
# Use explicit reviewed terminology wherever machine translation is ambiguous.
PHRASES = [
    ("diagram benda bebas", "free-body diagram"),
    ("momen inersia massa", "mass moment of inertia"),
    ("penurunan logaritmik", "logarithmic decrement"),
    ("derajat kebebasan", "degrees of freedom"),
    ("setimbang statis", "static equilibrium"),
    ("setimbang statik", "static equilibrium"),
    ("frekuensi alami", "natural frequency"),
    ("frekuensi sudut", "angular frequency"),
    ("redaman viskos", "viscous damping"),
    ("redaman gesekan", "dry friction damping"),
    ("massa tak seimbang", "unbalanced mass"),
    ("ketakseimbangan putar", "rotating unbalance"),
    ("bentuk mode", "mode shape"),
    ("gaya inersia", "inertia force"),
    ("kopel inersia", "inertia couple"),
    ("gaya pemulih", "restoring force"),
    ("gaya luar", "external force"),
    ("gaya harmonik", "harmonic force"),
    ("kondisi awal", "initial conditions"),
    ("respons tunak", "steady-state response"),
    ("simpangan relatif", "relative displacement"),
    ("sudut kecil", "small angle"),
    ("pegas linier", "linear spring"),
]

def math_text(text):
    return re.sub(
        r"\\(text|mathrm)\{([^{}]*)\}",
        lambda m: "\\" + m[1] + "{" + MATH_LABELS.get(m[2], m[2]) + "}",
        text,
    )

def direct(text):
    if text in GLOSSARY:
        return GLOSSARY[text]
    match = SOURCE_TERMS.fullmatch(text)
    if match:
        return f"{GLOSSARY[match[1]]} {match[2]} · Problem {match[3]}"
    if not LETTER.search(text):
        return text
    return None

def prepare(text):
    # Treat display equations as indivisible, including multi-line equations.
    pieces = []
    for block in re.split(r"(\$\$[\s\S]*?\$\$)", text):
        if block.startswith("$") and block.endswith("$"):
            pieces.append((math_text(block), [], None))
            continue
        pieces.extend(prepare_lines(block))
    return pieces

def prepare_lines(text):
    # Translate line by line so headings, tables and paragraph breaks remain stable.
    pieces = []
    for line in text.splitlines(keepends=True):
        newline = "\n" if line.endswith("\n") else ""
        line = line.removesuffix("\n")
        prefix = PREFIX.match(line)
        before = prefix[1] if prefix else ""
        if prefix:
            line = line[len(before):]
        if not line or re.fullmatch(r"[\s|:-]+", line):
            pieces.append((before + line + newline, [], None))
            continue
        protected = []
        def mask(match):
            protected.append(math_text(match[0]) if match[0].startswith("$") else match[0])
            return f"ZXQ{len(protected)-1}QXZ"
        masked = PROTECTED.sub(mask, line)
        # Long lines are not truncated. Split at sentence ends before inference.
        pieces.append((before, protected, (masked, line, newline)))
    return pieces

def strip_marker_space(value):
    # The tokenizer may separate letters/digits in a copied sentinel.
    return re.sub(r"Z\s*X\s*Q\s*(\d+)\s*Q\s*X\s*Z", r"ZXQ\1QXZ", value, flags=re.I)

def replace_terms(text):
    # Post-process recurring mistranslations, without changing source math/values.
    substitutions = {
        "viscous attenuation": "viscous damping",
        "logarithmic decline": "logarithmic decrement",
        "logarithmic reduction": "logarithmic decrement",
        "natural angular velocity": "natural angular frequency",
        "free object diagram": "free-body diagram",
        "free body diagram": "free-body diagram",
        "steady response": "steady-state response",
        "damping ration": "damping ratio",
    }
    for src, dst in substitutions.items():
        text = re.sub(r"\b" + re.escape(src) + r"\b", dst, text, flags=re.I)
    return text

def collect(value, strings, key=""):
    if key in INVARIANTS:
        return
    if isinstance(value, str) and value.strip():
        strings[value] = None
    elif isinstance(value, list):
        for item in value:
            collect(item, strings)
    elif isinstance(value, dict):
        for name, item in value.items():
            collect(item, strings, name)

def overlay(value, translations, key=""):
    if key in INVARIANTS:
        return None
    if isinstance(value, str):
        return translations.get(value, value)
    if isinstance(value, list):
        # The localizer matches arrays of objects by stable IDs/keys.
        out = []
        for item in value:
            translated = overlay(item, translations)
            if isinstance(item, dict):
                for identity in ("id", "key"):
                    if identity in item:
                        if translated is None:
                            translated = {}
                        translated[identity] = item[identity]
            out.append(translated)
        return out if any(entry is not None for entry in out) else None
    if isinstance(value, dict):
        out = {}
        for name, item in value.items():
            translated = overlay(item, translations, name)
            if translated is not None:
                out[name] = translated
        return out
    return None

def merge_reviewed(generated, reviewed):
    # Explicit human-reviewed copy wins without dropping generated fields.
    if isinstance(generated, dict) and isinstance(reviewed, dict):
        return {**generated, **{k: merge_reviewed(generated.get(k), v) for k, v in reviewed.items()}}
    if isinstance(generated, list) and isinstance(reviewed, list):
        result = list(generated)
        for index, item in enumerate(result):
            if isinstance(item, dict) and ("id" in item or "key" in item):
                identity = "id" if "id" in item else "key"
                match = next((r for r in reviewed if isinstance(r, dict) and r.get(identity) == item[identity]), None)
            else:
                match = reviewed[index] if index < len(reviewed) else None
            if match is not None:
                result[index] = merge_reviewed(item, match)
        return result
    return reviewed

def main(source_file, output_file):
    source = json.loads(Path(source_file).read_text())
    GLOSSARY.update(source.pop("visualTitles", {}))
    reviewed = source.pop("reviewedTranslation", {})
    strings = OrderedDict()
    for module in source["modules"]:
        for item in module["items"]:
            collect(item, strings)
    plans = {}
    queue = OrderedDict()
    for text in strings:
        exact = direct(text)
        if exact is not None:
            strings[text] = exact
            continue
        parts = prepare(text)
        plans[text] = parts
        for _, _, info in parts:
            if info is None:
                continue
            masked, _, _ = info
            if LETTER.search(MARKER.sub("", masked)):
                queue[masked] = None
    torch.set_num_threads(4)
    tokenizer = AutoTokenizer.from_pretrained(MODEL, trust_remote_code=False)
    model = AutoModelForSeq2SeqLM.from_pretrained(MODEL, trust_remote_code=False).eval()
    def infer(texts):
        output = {}
        # Avoid silent truncation: split very long plain paragraphs by sentence, and fail
        # rather than accepting a truncated beam when a line still exceeds the model limit.
        def chunks(text):
            if len(tokenizer.encode(text)) <= 380:
                return [text]
            sentences = re.split(r"(?<=[.!?])\s+", text)
            if len(sentences) == 1 or any(len(tokenizer.encode(s)) > 380 for s in sentences):
                raise ValueError("Source line too long for safe translation: " + text[:90])
            return sentences
        expanded = {text: chunks(text) for text in texts}
        unique = list(dict.fromkeys(part for parts in expanded.values() for part in parts))
        for offset in range(0, len(unique), 24):
            batch = unique[offset:offset+24]
            inputs = tokenizer(batch, return_tensors="pt", padding=True, truncation=False)
            with torch.inference_mode():
                generated = model.generate(**inputs, num_beams=2, max_new_tokens=480)
            for src, result in zip(batch, tokenizer.batch_decode(generated, skip_special_tokens=True)):
                output[src] = strip_marker_space(result).strip()
            if offset % 240 == 0:
                print(f"Translated {min(offset+24,len(unique))}/{len(unique)} segments", flush=True)
        return {src: " ".join(output[p] for p in parts) for src, parts in expanded.items()}
    translated = infer(list(queue))
    # If a model alters, omits or reorders a protected marker, use a conservative
    # segmented fallback. Only translate human-readable pieces; insert all formulas,
    # quantities, and links at their original positions.
    fallback = OrderedDict()
    for text, parts in plans.items():
        for _, protected, info in parts:
            if info is None:
                continue
            masked, _, _ = info
            if not LETTER.search(MARKER.sub("", masked)):
                continue
            result = translated[masked]
            if [int(x) for x in MARKER.findall(result)] != list(range(len(protected))):
                for span in MARKER.split(masked)[::2]:
                    if LETTER.search(span):
                        fallback[span.strip()] = None
    translated_fallback = infer(list(fallback)) if fallback else {}
    for text, parts in plans.items():
        result_parts = []
        for before, protected, info in parts:
            if info is None:
                result_parts.append(before)
                continue
            masked, original, newline = info
            if not LETTER.search(MARKER.sub("", masked)):
                result = masked
            else:
                result = translated[masked]
            if [int(x) for x in MARKER.findall(result)] == list(range(len(protected))):
                result = MARKER.sub(lambda m: protected[int(m[1])], replace_terms(result))
            else:
                spans = MARKER.split(masked)
                output = []
                for i, span in enumerate(spans):
                    if i % 2:
                        output.append(protected[int(span)])
                    elif LETTER.search(span):
                        leading = re.match(r"\s*", span)[0]
                        trailing = re.search(r"\s*$", span)[0]
                        output.append(leading + replace_terms(translated_fallback[span.strip()]) + trailing)
                    else:
                        output.append(span)
                result = "".join(output)
            result_parts.append(before + result + newline)
        value = "".join(result_parts)
        if not value.strip():
            raise ValueError("Empty translated value: " + text[:90])
        strings[text] = value
    result = {
        "title": "Basic Mechanical Vibrations",
        "subtitle": "Lessons, concept practice, and 25 worked problems from eight exam sets, 2023 to 2025.",
        "semester": "Semester 1",
        "modules": {
            module["id"]: {
                "title": TOPIC_TITLES[index],
                "items": {item["id"]: overlay(item, strings) for item in module["items"]},
            }
            for index, module in enumerate(source["modules"])
        },
    }
    result = merge_reviewed(result, reviewed)
    Path(output_file).write_text(
        "import type { CourseTranslation } from '@tutor/core';\n\n"
        "// Static English authoring overlay. Keep source IDs and physics unchanged.\n"
        "export const english: CourseTranslation = "
        + json.dumps(result, ensure_ascii=False, indent=2)
        + ";\n"
    )
    print(f"Generated static English overlay for {sum(len(m['items']) for m in source['modules'])} lessons and {len(strings)} unique text values.", flush=True)

if __name__ == "__main__":
    main(*sys.argv[1:])
