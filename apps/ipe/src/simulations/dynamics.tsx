import { seismicState } from "../lib/seismic";
import { frequencyResponse } from "../lib/measurement";
import { secondOrderFrequencyPlot } from "../lib/frequency-plot";
import { useModelChoice, useParamState, useSimulation } from "./context";
import { useMemo } from "react";
import { AgentButton } from "@tutor/core";
import type { Locale, VisualSpec } from "./types";
import { TextSelect } from "./controls";
import { Formula, InlineMathText, SvgMath, texNum, texUnit } from "./math";
import { num, text } from "../lib/i18n";
import { Metric, Playback, Svg, pnum, pstr, useClock } from "./common";
import { Plot, type Series } from "./plot";
import { PiezoProofMassFbd } from './mechanics-fbd';
import { HarmonicPlayback } from './harmonic-playback';

type Props = { spec: VisualSpec; locale: Locale };
const green = "var(--primary)",
  ink = "var(--muted-foreground)",
  orange = "var(--warning)";
const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
  gap: 12,
} as const;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export function DynamicsVisual(props: Props) {
  return typeof props.spec.params?.tau === "number" ? (
    <FirstOrderVisual {...props} />
  ) : (
    <SecondOrderVisual {...props} />
  );
}

function FirstOrderVisual({ spec, locale }: Props) {
  const sourceTau = pnum(spec, "tau", 1),
    initial = pnum(spec, "initial", 0),
    final = pnum(spec, "final", 1),
    stepTime = pnum(spec, "stepTime", 0);
  const [tau, setTau] = useParamState("tau", sourceTau);
  const end = stepTime + Math.max(6 * tau, 0.5);
  const displaySpeed = (stepTime + Math.max(6 * sourceTau, 0.5)) / 12;
  const clock = useClock(end, displaySpeed);
  const unit = pstr(spec, "unit", spec.kind === "rtd" ? "Ω" : ""),
    label = spec.kind === "rtd" ? "R" : text(locale, "Keluaran", "Output");
  const response = (t: number) =>
    t < stepTime
      ? initial
      : initial + (final - initial) * (1 - Math.exp(-(t - stepTime) / tau));
  const value = response(clock.t),
    span = Math.abs(final - initial) || 1;
  const series = useMemo<Series[]>(
    () => [
      {
        name: text(locale, "Masukan setara", "Equivalent input"),
        data: [
          [0, initial],
          [stepTime, initial],
          [stepTime, final],
          [end, final],
        ],
        color: "var(--muted-foreground)",
        dashed: true,
      },
      {
        name: text(locale, "Respons", "Response"),
        data: Array.from({ length: 201 }, (_, i) => {
          const t = (end * i) / 200;
          return [t, response(t)];
        }),
      },
      {
        name: text(locale, "Saat ini", "Current state"),
        data: [[clock.t, value]],
        type: "scatter",
        color: orange,
      },
    ],
    [initial, final, tau, stepTime, end, clock.t, locale],
  );
  if (!(tau > 0))
    return (
      <p role="status">
        {text(
          locale,
          "Konstanta waktu harus positif.",
          "The time constant must be positive.",
        )}
      </p>
    );
  return (
    <div data-model="first-order" data-time={clock.t} data-output={value}>
      <Plot
        series={series}
        xLabel="t (s)" xMath={String.raw`t\;(\mathrm{s})`}
        yLabel={`${label}${unit ? ` (${unit})` : ""}`}
        yMath={String.raw`${spec.kind === "rtd" ? "R" : String.raw`\text{${label}}`}${unit ? String.raw`\;(${texUnit(unit)})` : ""}`}
        xMin={0}
        xMax={end}
        yMin={Math.min(initial, final) - span * 0.08}
        yMax={Math.max(initial, final) + span * 0.08}
        height={215}
        locale={locale}
      />
      <Playback clock={clock} locale={locale} />
      <div className="metrics">
        <Metric
          label={`${label}(t)`}
          value={num(value, locale, 6)}
          unit={unit}
        />
        <Metric
          label={text(locale, "Sisa perubahan", "Remaining change")}
          value={num(final - value, locale, 6)}
          unit={unit}
        />
      </div>

      <Formula>{String.raw`y(t)=y_0+(y_\infty-y_0)\left(1-e^{-(t-t_0)/\tau}\right),\quad t\ge t_0`}</Formula>
      <p className="visual-note">
        {text(
          locale,
          "Garis putus-putus menunjukkan nilai tunak yang dituju. Mengubah τ memulai ulang respons.",
          "The dashed line shows the target steady value. Changing τ restarts the response.",
        )}
      </p>
    </div>
  );
}

function SecondOrderVisual({ spec, locale }: Props) {
  const { spec: stageSpec } = useSimulation();
  const controlTitle = stageSpec?.title ?? text(locale, "Respons dinamis", "Dynamic response");
  const [storedView, setView] = useModelChoice("frequencyPlotView", "full");
  const view = storedView === "tolerance" ? "tolerance" : "full";
  const omegaN = pnum(spec, "omegaN", 2 * Math.PI * 20),
    sourceDamping = pnum(spec, "damping", 0.65),
    fn = omegaN / (2 * Math.PI),
    limit = pnum(spec, "limit", 0.05);
  const [frequency, setFrequency] = useParamState("frequency", 
      pnum(spec, "frequency", fn * 0.72),
    ),
    [damping, setDamping] = useParamState("damping", sourceDamping);
  const { magnitude: gain, phase } = frequencyResponse(2, frequency, 1, fn, damping);
  const error = Math.abs(gain - 1) * 100;
  const responsePlot = useMemo(
    () => secondOrderFrequencyPlot(fn, damping, limit, view),
    [fn, damping, limit, view],
  );
  const selectedOutside = Number.isFinite(gain) && (gain < responsePlot.yMin || gain > responsePlot.yMax);
  const series = useMemo<Series[]>(() => {
    return [
      {
        name: text(locale, "Rasio amplitudo", "Amplitude ratio"),
        data: responsePlot.points,
      },
      {
        name: `+${num(limit * 100, locale, 1)}%`,
        nameMath: String.raw`+${texNum(limit * 100, locale, 1)}\%`,
        data: [
          [0, 1 + limit],
          [2 * fn, 1 + limit],
        ],
        dashed: true,
        color: "var(--muted-foreground)",
      },
      {
        name: `−${num(limit * 100, locale, 1)}%`,
        nameMath: String.raw`-${texNum(limit * 100, locale, 1)}\%`,
        data: [
          [0, 1 - limit],
          [2 * fn, 1 - limit],
        ],
        dashed: true,
        color: "var(--warning)",
      },
      {
        name: text(locale, "Frekuensi pilihan", "Selected frequency"),
        data: Number.isFinite(gain) ? [[frequency, gain]] : [],
        type: "scatter",
        color: orange,
      },
      ...(Number.isFinite(responsePlot.peakGain) ? [{
        name: text(locale, "Penguatan maksimum", "Maximum gain"),
        data: [[responsePlot.peakFrequency, responsePlot.peakGain]],
        type: "scatter" as const,
        color: ink,
      }] : [{
        name: text(locale, "Resonansi tanpa redaman", "Undamped resonance"),
        data: [[fn, responsePlot.yMin], [fn, responsePlot.yMax]],
        dashed: true,
        color: ink,
      }]),
    ];
  }, [frequency, fn, limit, locale, gain, responsePlot]);
  return (
    <div
      data-model="second-order-frequency"
      data-gain={gain}
      data-response-view={view}
      data-response-y-min={responsePlot.yMin}
      data-response-y-max={responsePlot.yMax}
      data-response-cropped={responsePlot.cropped}
      data-peak-frequency={responsePlot.peakFrequency}
      data-peak-gain={responsePlot.peakGain}
    >
      <fieldset className="response-view-options">
        <legend>{text(locale, "Skala grafik", "Plot range")}</legend>
        <div>
          <AgentButton
            size="sm"
            variant="ghost"
            aria-label={`${controlTitle}: ${text(locale, "Tampilkan respons penuh", "Show full response")}`}
            aria-pressed={view === "full"}
            onClick={() => setView("full")}
          >
            {text(locale, "Respons penuh", "Full response")}
          </AgentButton>
          <AgentButton
            size="sm"
            variant="ghost"
            aria-label={`${controlTitle}: ${text(locale, "Tampilkan batas galat", "Show measurement tolerance")}`}
            aria-pressed={view === "tolerance"}
            onClick={() => setView("tolerance")}
          >
            {text(locale, "Batas galat", "Measurement tolerance")}
          </AgentButton>
        </div>
      </fieldset>
      <Plot
        series={series}
        xLabel="f (Hz)" xMath={String.raw`f\;(\mathrm{Hz})`}
        yLabel="|G|" yMath={String.raw`|G|`}
        xMin={0}
        xMax={2 * fn}
        yMin={responsePlot.yMin}
        yMax={responsePlot.yMax}
        height={210}
        locale={locale}
      />
      <p className="visual-note" data-response-range-note="">
        {Number.isFinite(responsePlot.peakGain)
          ? text(locale,
              `Penguatan maksimum ${num(responsePlot.peakGain, locale, 4)} pada ${num(responsePlot.peakFrequency, locale, 4)} Hz.`,
              `Maximum gain ${num(responsePlot.peakGain, locale, 4)} at ${num(responsePlot.peakFrequency, locale, 4)} Hz.`,
            )
          : text(locale,
              `Tanpa redaman, respons tak berbatas pada ${num(fn, locale, 4)} Hz. Garis putus-putus menandai frekuensi tersebut.`,
              `Without damping, the response is unbounded at ${num(fn, locale, 4)} Hz. The dashed line marks that frequency.`,
            )}
        {responsePlot.cropped && <> {text(locale,
          `Grafik hanya menampilkan penguatan ${num(responsePlot.yMin, locale, 3)} hingga ${num(responsePlot.yMax, locale, 3)}; sebagian kurva berada di luar skala.`,
          `The plot shows gains from ${num(responsePlot.yMin, locale, 3)} to ${num(responsePlot.yMax, locale, 3)}; part of the curve lies outside this range.`,
        )}</>}
        {selectedOutside && <> {text(locale,
          `Titik pilihan pada ${num(frequency, locale, 4)} Hz berada di luar skala.`,
          `The selected point at ${num(frequency, locale, 4)} Hz lies outside the plot range.`,
        )}</>}
      </p>
      <div className="metrics">
        <Metric
          label={text(locale, "Penguatan pada frekuensi pilihan", "Gain at selected frequency")}
          value={Number.isFinite(gain) ? num(gain, locale, 4) : "∞"}
        />
        <Metric
          label={text(locale, "Galat amplitudo", "Amplitude error")}
          value={Number.isFinite(error) ? num(error, locale, 3) : "∞"}
          unit="%"
        />
        <Metric
          label={text(locale, "Beda fase", "Phase difference")}
          value={
            Number.isFinite(gain)
              ? num(phase, locale, 2)
              : text(locale, "Tak terdefinisi", "Undefined")
          }
          unit={Number.isFinite(gain) ? "°" : undefined}
        />
      </div>
      {!Number.isFinite(gain) ? (
        <p className="visual-note" role="status">
          {text(
            locale,
            "Pada resonansi tanpa redaman, model tidak memberi amplitudo tunak hingga. Tambahkan redaman atau ubah frekuensi.",
            "At undamped resonance, this model has no finite steady amplitude. Add damping or change frequency.",
          )}
        </p>
      ) : (
        <p className="visual-note" role="status">
          {error < limit * 100
            ? text(
                locale,
                "Galat amplitudo berada di bawah batas.",
                "Amplitude error is below the limit.",
              )
            : text(
                locale,
                "Galat amplitudo mencapai atau melampaui batas.",
                "Amplitude error reaches or exceeds the limit.",
              )}
        </p>
      )}
      <Formula>{String.raw`|G(j\omega)|=\frac{1}{\sqrt{(1-r^2)^2+(2\zeta r)^2}},\quad r=\frac{f}{f_n}`}</Formula>
      <HarmonicPlayback
        frequency={frequency}
        gain={gain}
        phaseRadians={phase * Math.PI / 180}
        locale={locale}
      />
      <Svg
        label={text(
          locale,
          "Diagram gaya model orde dua ekuivalen",
          "Equivalent second-order force diagram",
        )}
        viewBox="0 0 440 200"
      >
        <rect
          x="210"
          y="62"
          width="70"
          height="58"
          rx="4"
          fill="var(--surface-subtle)"
          stroke={ink}
        />
        <SvgMath x="245" y="96" textAnchor="middle">{String.raw`m`}</SvgMath>
        <path
          d="M280 76H381"
          fill="none"
          stroke={green}
          strokeWidth="2"
          markerEnd="url(#arrow-green)"
        />
        <SvgMath x="330" y="60" textAnchor="middle">{String.raw`ku`}</SvgMath>
        <path
          d="M210 68H80"
          fill="none"
          stroke={green}
          strokeWidth="2"
          markerEnd="url(#arrow-green)"
        />
        <SvgMath x="130" y="56" textAnchor="middle">{String.raw`kx`}</SvgMath>
        <path
          d="M210 90H80"
          fill="none"
          stroke={green}
          strokeWidth="2"
          markerEnd="url(#arrow-green)"
        />
        <SvgMath x="130" y="83" textAnchor="middle">{String.raw`c\dot{x}`}</SvgMath>
        <path
          d="M210 113H80"
          fill="none"
          stroke={orange}
          strokeWidth="2"
          strokeDasharray="5 4"
          markerEnd="url(#arrow-orange)"
        />
        <SvgMath x="130" y="137" textAnchor="middle">{String.raw`m\ddot{x}`}</SvgMath>
        <path
          d="M245 62V22M245 120V159"
          stroke={green}
          strokeWidth="2"
          markerEnd="url(#arrow-green)"
        />
        <SvgMath x="260" y="30">{String.raw`N`}</SvgMath>
        <SvgMath x="260" y="154">{String.raw`mg`}</SvgMath>
        <path d="M310 150H380" stroke={ink} strokeWidth="1" markerEnd="url(#arrow-ink)" />
        <SvgMath x="347" y="169" textAnchor="middle" fontSize={13}>{String.raw`+x`}</SvgMath>
        <text x="220" y="185" textAnchor="middle">
          {text(
            locale,
            "Panah acuan; panjang skematis",
            "Reference arrows; schematic lengths",
          )}
        </text>
      </Svg>
      <Formula>{String.raw`ku-kx-c\dot x-m\ddot x=0,\qquad \frac{k}{m}=\omega_n^2,\quad\frac{c}{m}=2\zeta\omega_n`}</Formula>
      <p className="visual-note"><InlineMathText>{text(locale,
        String.raw`Arah positif $x$ ke kanan. Masukan setara $u=F/k$ memberi gaya $ku$. Panah pegas, redaman, dan inersia menunjukkan arah acuan untuk $x,\dot x,\ddot x>0$.`,
        String.raw`Positive $x$ points right. The equivalent input $u=F/k$ supplies force $ku$. Spring, damping, and inertia arrows show reference directions for $x,\dot x,\ddot x>0$.`,
      )}</InlineMathText></p>
      <p className="visual-note">
        {text(
          locale,
          "Model translasi ekuivalen untuk fungsi alih; geometri dan massa alat tidak tersedia. Panah inersia putus-putus bukan gaya kontak. Gaya berat dan reaksi penopang saling meniadakan.",
          "Equivalent translation model for the transfer function; instrument geometry and mass are unspecified. Dashed inertia is not a contact force. Weight and support reaction cancel.",
        )}
      </p>
    </div>
  );
}

export function AccelerometerVisual(props: Props) {
  return pstr(props.spec, "mode", "") === "bandwidth" ? (
    <BandwidthVisual {...props} />
  ) : (
    <SeismicVisual {...props} />
  );
}

function BandwidthVisual({ spec, locale }: Props) {
  const sensitivity = pnum(spec, "sensitivity", 100),
    cross = pnum(spec, "crossSensitivity", 5),
    fmin = pnum(spec, "fMin", 1),
    fmax = pnum(spec, "fMax", 10000);
  const [frequency, setFrequency] = useParamState("frequency", pnum(spec, "frequency", 25000));
  const low = frequency < fmin,
    high = frequency > fmax;
  const px = (f: number) => 45 + ((Math.log10(f) + 0.5) / 5.2) * 410;
  return (
    <>
      <Svg
        label={text(
          locale,
          "Pita frekuensi akselerometer dengan daerah di luar kalibrasi",
          "Accelerometer frequency band and uncalibrated regions",
        )}
        viewBox="0 0 500 225"
      >
        <rect
          x={px(fmin)}
          y="44"
          width={px(fmax) - px(fmin)}
          height="132"
          fill="var(--surface-subtle)"
        />
        <path d="M45 176H468M45 176V32" stroke={ink} strokeWidth="1.5" />
        <path
          d={`M45 155Q${px(fmin) - 10} 130 ${px(fmin)} 85H${px(fmax)}`}
          stroke={green}
          strokeWidth="3"
          fill="none"
        />
        <rect
          x={px(fmax) + 3}
          y="44"
          width={468 - px(fmax) - 3}
          height="132"
          fill="var(--surface-subtle)"
        />
        <text
          x={(px(fmax) + 468) / 2}
          y="108"
          textAnchor="middle"
          fill={orange}
          fontSize="28"
        >
          ?
        </text>
        <path
          d={`M${px(frequency)} 37V180`}
          stroke={orange}
          strokeWidth="1.4"
          strokeDasharray="3 4"
        />
        <text x="49" y="24">
          {text(locale, "Sensitivitas", "Sensitivity")}
        </text>
        <SvgMath x="250" y="70" textAnchor="middle">{String.raw`${sensitivity}\,\mathrm{mV}/g`}</SvgMath>
        <SvgMath x={px(fmin)} y="198" textAnchor="middle">{String.raw`${texNum(fmin, locale, 0)}`}</SvgMath>
        <SvgMath x={px(fmax)} y="198" textAnchor="middle">{String.raw`${texNum(fmax, locale, 0)}`}</SvgMath>
        <SvgMath x="457" y="219" textAnchor="end">{String.raw`f\;(\mathrm{Hz})`}</SvgMath>
        <text x="248" y="147" textAnchor="middle">
          {text(locale, "Rentang nominal", "Nominal range")}
        </text>
      </Svg>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <span>{text(locale, "Frekuensi", "Frequency")}</span>
        <TextSelect
          label={text(locale, "Pilih frekuensi", "Choose frequency")}
          value={String(frequency)}
          onChange={(v) => setFrequency(Number(v))}
          options={[0.5, 1, 10, 100, 1000, 10000, 25000].map((f) => ({
            value: String(f),
            label: `${num(f, locale, 1)} Hz`,
          }))}
        />
      </div>
      <p className="visual-note" role="status">
        {low
          ? text(
              locale,
              "Di bawah pita: sensitivitas turun; nilai tepat tidak tersedia.",
              "Below the band: sensitivity falls; its exact value is unavailable.",
            )
          : high
            ? text(
                locale,
                "Di atas pita: resonansi atau pelemahan dapat terjadi; sensitivitas tepat tidak dapat ditentukan dari data soal.",
                "Above the band: resonance or attenuation may occur; the problem does not give the exact sensitivity.",
              )
            : text(
                locale,
                "Di dalam pita: gunakan sensitivitas nominal yang soal berikan.",
                "Inside the band: use the nominal sensitivity given in the problem.",
              )}
      </p>
      <div className="metrics">
        <Metric
          label={text(locale, "Sensitivitas silang", "Cross sensitivity")}
          value={num(cross, locale, 2)}
          unit="mV/g"
        />
        <Metric
          label={text(locale, "Rasio silang / utama", "Cross / main ratio")}
          value={num((cross / sensitivity) * 100, locale, 2)}
          unit="%"
        />
      </div>
      <p className="visual-note">
        {text(
          locale,
          "Bentuk bawah pita bersifat kualitatif. Di atas pita, frekuensi resonansi dan sensitivitas tepat belum diketahui.",
          "The below-band curve is qualitative. Above the band, resonance frequency and exact sensitivity are unknown.",
        )}
      </p>
      <PiezoProofMassFbd locale={locale} />
    </>
  );
}


function Spring({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  const length = y2 - y1,
    pts = Array.from(
      { length: 11 },
      (_, i) =>
        `${x + (i === 0 || i === 10 ? 0 : i % 2 ? 7 : -7)},${y1 + (length * i) / 10}`,
    ).join(" ");
  return <polyline points={pts} fill="none" stroke={ink} strokeWidth="2" />;
}
function VerticalForce({
  x,
  value,
  label,
  scale,
  locale,
  inertia = false,
}: {
  x: number;
  value: number;
  label: string;
  scale: number;
  locale: Locale;
  inertia?: boolean;
}) {
  const raw = Math.abs(value) * scale,
    length = Math.min(77, raw),
    direction = value >= 0 ? -1 : 1,
    start = value >= 0 ? 100 : 132,
    end = start + direction * length,
    head = Math.min(5, length * 0.4),
    color = inertia ? orange : green;
  return (
    <g>
      {length > 0.05 && (
        <>
          <path
            d={`M${x} ${start}V${end}`}
            stroke={color}
            strokeWidth={Math.min(2, length * 0.35)}
            strokeDasharray={inertia ? "4 3" : undefined}
          />
          <path
            d={`M${x} ${end}L${x - head / 2} ${end - direction * head}L${x + head / 2} ${end - direction * head}Z`}
            fill={color}
          />
        </>
      )}
      <SvgMath x={x} y="229" textAnchor="middle" fill={color}>{label}</SvgMath>
      <SvgMath x={x} y="250" textAnchor="middle" fontSize="13">{String.raw`${texNum(value, locale, 3)}`}</SvgMath>
      {raw > 77 && (
        <text x={x + 7} y={end} fontSize="12">
          …
        </text>
      )}
    </g>
  );
}
function SeismicVisual({ spec, locale }: Props) {
  const m = pnum(spec, "m", 0.05),
    k = pnum(spec, "k", 240),
    c = pnum(spec, "c", 3.46),
    S = pnum(spec, "sensitivity", 0.31),
    travel = pnum(spec, "maxTravel", 0.01);
  const sourceF = pnum(spec, "frequency", 2),
    sourceA = pnum(spec, "acceleration", 9.81),
    fn = Math.sqrt(k / m) / (2 * Math.PI);
  const [frequency, setFrequency] = useParamState("frequency", sourceF),
    [amplitude, setAmplitude] = useParamState("acceleration", sourceA);
  const clockFrequency = Number.isFinite(frequency) && frequency > 0 ? frequency : 1;
  const clock = useClock(4 / clockFrequency, 1 / (2 * clockFrequency));
  const state = seismicState(m, k, c, amplitude, frequency, clock.t),
    voltage = S * state.z;
  const fg = -m * 9.81,
    fs = m * 9.81 - k * state.z,
    fc = -c * state.dz,
    fi = -m * state.absoluteAcceleration,
    residual = fg + fs + fc + fi;
  const outOfRange = state.amplitude > travel,
    scale = 32 / travel,
    massY = 110 - clamp(state.z, -1.5 * travel, 1.5 * travel) * scale,
    forceScale = 55 / (m * 9.81 + k * travel);
  const forceClipped = [fg, fs, fc, fi].some(
      (v) => Math.abs(v) * forceScale > 77,
    ),
    maxA = Math.max(sourceA, (k / m) * travel * 1.2);
  if (!(m > 0 && k > 0 && c >= 0 && travel > 0 && frequency > 0 && Number.isFinite(frequency)))
    return (
      <p role="status">
        {text(
          locale,
          "Massa, kekakuan, batas gerak, dan frekuensi harus positif; redaman tidak boleh negatif.",
          "Mass, stiffness, travel limit, and frequency must be positive; damping cannot be negative.",
        )}
      </p>
    );
  return (
    <div
      data-model="seismic-accelerometer"
      data-time={clock.t}
      data-z={state.z}
      data-voltage={voltage}
      data-force-residual={residual}
    >
      <div style={gridStyle}>
        <Svg
          label={text(
            locale,
            "Massa seismik relatif terhadap rumah sensor",
            "Seismic mass relative to sensor housing",
          )}
          viewBox="0 0 260 265"
        >
          <path
            d="M55 25H200V195H55Z"
            fill="var(--surface-subtle)"
            stroke={ink}
            strokeWidth="2"
          />
          <path d="M40 198H215" stroke={ink} strokeWidth="3" />
          <path d="M65 110H190" stroke="var(--border)" strokeDasharray="3 3" />
          <SvgMath x="205" y="115">{String.raw`z=0`}</SvgMath>
          <rect
            x="94"
            y="33"
            width="27"
            height="34"
            fill="none"
            stroke="var(--muted-foreground)"
          />
          <rect
            x="135"
            y="33"
            width="27"
            height="34"
            fill="none"
            stroke="var(--muted-foreground)"
          />
          <path
            d={`M128 ${massY}V${massY - 42}`}
            stroke={ink}
            strokeWidth="6"
          />
          <Spring x={108} y1={massY + 27} y2={188} />
          <path
            d={`M151 ${massY + 27}V${massY + 47}M141 ${massY + 47}H161M141 ${massY + 44}V170H161V${massY + 44}M151 170V188`}
            fill="none"
            stroke={ink}
            strokeWidth="2"
          />
          <rect
            x="82"
            y={massY - 14}
            width="92"
            height="41"
            rx="3"
            fill="var(--border)"
            stroke={green}
            strokeWidth="2"
          />
          <SvgMath x="128" y={massY + 12} textAnchor="middle">{String.raw`m_1+m_2`}</SvgMath>
          <SvgMath x="94" y="182">{String.raw`k`}</SvgMath>
          <SvgMath x="174" y="172">{String.raw`c`}</SvgMath>
          <path d="M29 160V95" stroke={ink} markerEnd="url(#arrow-ink)" />
          <SvgMath x="28" y="85" textAnchor="middle">{String.raw`+z`}</SvgMath>
          <SvgMath x="130" y="225" textAnchor="middle" fontSize={14}>{String.raw`\text{${text(locale, "Percepatan rumah", "Base acceleration")}}\;a(t)`}</SvgMath>
          <SvgMath x="130" y="249" textAnchor="middle">{String.raw`${texNum(state.a, locale, 3)}\,\mathrm{m\,s^{-2}}`}</SvgMath>
        </Svg>
        <Svg
          label={text(
            locale,
            "Diagram benda bebas massa dengan gaya inersia D’Alembert",
            "Mass free-body diagram including D’Alembert inertia",
          )}
          viewBox="0 0 260 265"
        >
          <text x="130" y="16" textAnchor="middle">
            {text(locale, "Gaya bertanda (N)", "Signed forces (N)")}
          </text>
          <rect
            x="20"
            y="100"
            width="220"
            height="32"
            rx="3"
            fill="var(--surface-subtle)"
            stroke={ink}
          />
          <SvgMath x="130" y="122" textAnchor="middle">{String.raw`m`}</SvgMath>
          <path d="M249 92V52" stroke={ink} strokeWidth="1" markerEnd="url(#arrow-ink)" />
          <SvgMath x="249" y="43" textAnchor="middle" fontSize={12}>{String.raw`+`}</SvgMath>
          <VerticalForce
            x={43}
            value={fs}
            label="F_s"
            scale={forceScale}
            locale={locale}
          />
          <VerticalForce
            x={101}
            value={fg}
            label="-mg"
            scale={forceScale}
            locale={locale}
          />
          <VerticalForce
            x={159}
            value={fc}
            label="F_c"
            scale={forceScale}
            locale={locale}
          />
          <VerticalForce
            x={217}
            value={fi}
            label={String.raw`-m\ddot{x}`}
            scale={forceScale}
            locale={locale}
            inertia
          />
        </Svg>
      </div>
      <Playback clock={clock} locale={locale} />
      <div className="metrics">
        <Metric
          label={text(locale, "Simpangan relatif $z$", "Relative displacement $z$")}
          value={num(state.z * 1000, locale, 4)}
          unit="mm"
        />
        <Metric label="$E(t)$" value={num(voltage * 1000, locale, 4)} unit="mV" />
      </div>
      
      <p className="visual-note"><InlineMathText>{text(locale,
        String.raw`Arah positif ke atas. Posisi massa $x$ dan rumah $y$ memberi simpangan relatif $z=x-y$; percepatan rumah $a=\ddot y$. Maka $F_s=mg-kz$, $F_c=-c\dot z$, dan inersia $-m\ddot x=-m(\ddot z+a)$. Panah mengikuti tanda gaya saat ini.`,
        String.raw`Positive motion points upward. Mass position $x$ and housing position $y$ give relative displacement $z=x-y$; base acceleration is $a=\ddot y$. Thus $F_s=mg-kz$, $F_c=-c\dot z$, and inertia is $-m\ddot x=-m(\ddot z+a)$. Arrows follow each force's current sign.`,
      )}</InlineMathText></p>
      <Formula>{String.raw`\underbrace{(mg-kz)-mg-c\dot z-m(\ddot z+a)}_{\sum F_{\mathrm{real}}-m\ddot x}=0,\quad E=Sz`}</Formula>
      {outOfRange && (
        <p role="status" className="visual-note">
          {text(
            locale,
            `Amplitudo simpangan ${num(state.amplitude * 1000, locale, 3)} mm melampaui batas ${num(travel * 1000, locale, 2)} mm. Respons linear ini berada di luar rentang ukur.`,
            `Displacement amplitude ${num(state.amplitude * 1000, locale, 3)} mm exceeds the ${num(travel * 1000, locale, 2)} mm limit. This linear response is outside the measurement range.`,
          )}
        </p>
      )}
      <p className="visual-note">
        {text(
          locale,
          "Respons sinus tunak; tampilan mengikuti rumah sensor. Eksitasi contoh bukan data tambahan soal. Garis putus-putus menunjukkan inersia.",
          "Steady sinusoidal response, viewed from the housing. The example excitation is not extra exam data. Dashed arrows show inertia.",
        )}{" "}
        {forceClipped
          ? text(
              locale,
              "Panah bertanda … melebihi skala gambar; nilainya tetap ditampilkan.",
              "Arrows marked … exceed the drawing scale; their values remain visible.",
            )
          : ""}
      </p>
    </div>
  );
}

export function VibrometerVisual({ spec, locale }: Props) {
  const sourceF = pnum(spec, "frequency", 10),
    A = pnum(spec, "acceleration", 9.81),
    K = pnum(spec, "sensitivity", 4),
    fmin = pnum(spec, "minFrequency", 10),
    fmax = pnum(spec, "maxFrequency", 2000);
  const [frequency, setFrequency] = useParamState("frequency", sourceF);
  const clockFrequency = Number.isFinite(frequency) && frequency > 0 ? frequency : 1;
  const clock = useClock(4 / clockFrequency, 1 / (2 * clockFrequency));
  const w = 2 * Math.PI * frequency,
    xAmp = A / (w * w),
    vAmp = A / w,
    eAmp = K * vAmp,
    phase = w * clock.t,
    x = xAmp * Math.sin(phase),
    v = vAmp * Math.cos(phase),
    e = K * v;
  const xScale = 48 / (A / (2 * Math.PI * fmin) ** 2 || 1),
    y = 86 - x * xScale,
    timeScale = frequency > 100 ? 1000 : 1,
    timeUnit = frequency > 100 ? "ms" : "s";
  const series = useMemo<Series[]>(
    () => [
      {
        name: text(locale, "Tegangan", "Voltage"),
        data: Array.from({ length: 201 }, (_, i) => {
          const t = ((4 / frequency) * i) / 200;
          return [t * timeScale, eAmp * Math.cos(w * t) * 1000];
        }),
      },
      {
        name: text(locale, "Saat ini", "Current state"),
        data: [[clock.t * timeScale, e * 1000]],
        type: "scatter",
        color: orange,
      },
    ],
    [frequency, K, A, clock.t, locale],
  );
  if (!(frequency > 0 && Number.isFinite(frequency))) {
    return <p role="status">{text(locale,
      "Frekuensi harus positif untuk gerak sinus dengan percepatan puncak tetap.",
      "Frequency must be positive for sinusoidal motion with fixed peak acceleration.",
    )}</p>;
  }
  return (
    <div
      data-model="vibrometer"
      data-time={clock.t}
      data-displacement={x}
      data-displacement-amplitude={xAmp}
      data-velocity={v}
      data-voltage={e}
      data-voltage-amplitude={eAmp}
    >
      <Svg
        label={text(
          locale,
          "Kumparan bergerak terhadap magnet tetap",
          "Coil moving relative to fixed magnets",
        )}
        viewBox="0 0 500 200"
      >
        <rect
          x="93"
          y="15"
          width="46"
          height="155"
          rx="3"
          fill="var(--surface-subtle)"
          stroke={ink}
        />
        <rect
          x="221"
          y="15"
          width="46"
          height="155"
          rx="3"
          fill="var(--surface-subtle)"
          stroke={ink}
        />
        <SvgMath x="116" y="105" textAnchor="middle">{String.raw`\mathrm{S}`}</SvgMath>
        <SvgMath x="244" y="105" textAnchor="middle">{String.raw`\mathrm{N}`}</SvgMath>
        <path
          d={`M154 ${y - 16}H206V${y + 30}H154Z`}
          fill="none"
          stroke={green}
          strokeWidth="5"
        />
        <path
          d={`M155 ${y - 16}V${y - 23}H183M205 ${y - 16}V${y - 30}H195`}
          fill="none"
          stroke={ink}
          strokeWidth="2"
        />
        <path d="M82 174H276" stroke={ink} />
        <text x="180" y="195" textAnchor="middle">
          {text(locale, "Magnet tetap", "Fixed magnets")}
        </text>
        <path d="M321 119V47" stroke={ink} markerEnd="url(#arrow-ink)" />
        <SvgMath x="322" y="34" textAnchor="middle">{String.raw`+x`}</SvgMath>
        <text x="398" y="73" textAnchor="middle">
          {text(locale, "Kumparan", "Coil")}
        </text>
        <SvgMath x="398" y="102" textAnchor="middle">{String.raw`x=${texNum(x * 1000, locale, 6)}\,\mathrm{mm}`}</SvgMath>
      </Svg>
      <Playback
        clock={clock}
        locale={locale}
        digits={frequency > 100 ? 5 : 3}
      />
      <div className="metrics">
        <Metric label="$E(t)$" value={num(e * 1000, locale, 4)} unit="mV" />
        <Metric
          label={text(locale, "Amplitudo tegangan", "Voltage amplitude")}
          value={num(eAmp * 1000, locale, 4)}
          unit="mV"
        />
      </div>

      <Plot
        series={series}
        xLabel={`t (${timeUnit})`} xMath={String.raw`t\;(\mathrm{${timeUnit}})`}
        yLabel="E (mV)" yMath={String.raw`E\;(\mathrm{mV})`}
        height={175}
        xMin={0}
        xMax={(4 / frequency) * timeScale}
        yMin={-eAmp * 1100}
        yMax={eAmp * 1100}
        locale={locale}
      />
      <Formula>{String.raw`\hat v=\frac{\hat a}{2\pi f},\qquad\hat E=K\hat v`}</Formula>
      <p className="visual-note">
        {text(
          locale,
          "Gerak kinematik dengan percepatan puncak tetap. Skala simpangan tetap; pada frekuensi tinggi, geraknya sangat kecil.",
          "Prescribed motion with fixed peak acceleration. Displacement scale stays fixed; high-frequency motion is very small.",
        )}
      </p>
    </div>
  );
}
