import { useParamState } from "./context";
import { lazy, Suspense } from "react";
import type { Locale, VisualSpec } from "./types";
import { flowModel } from "../lib/models";
import { text, num } from "../lib/i18n";
import { Svg, Metric, Playback, pnum, pstr, useClock } from "./common";
import { Formula, InlineMathText, SvgMath } from "./math";
import { flowAreaIntegral, flowParticles, flowProfile, positiveModulo, type FlowNode } from './motion-models';

const Spatial = lazy(() => import("./spatial"));
const labelStyle = { fontSize: 16, fill: "var(--primary)" };
const smallStyle = { fontSize: 14, fill: "var(--primary)" };
const noteStyle = { fontSize: 12, lineHeight: 1.6, color: "var(--muted-foreground)" };

function GlassTube({ d }: { d: string }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="var(--muted-foreground)" strokeWidth="11" />
      <path d={d} stroke="var(--surface-subtle)" strokeWidth="7" />
    </g>
  );
}

/** Positive pressure at the left port depresses its mercury surface. */
function ManometerGraphic({
  left,
  right,
  top,
  bottom,
  meanY,
  h,
  hMax,
}: {
  left: number;
  right: number;
  top: number;
  bottom: number;
  meanY: number;
  h: number;
  hMax: number;
}) {
  const halfDifference = 35 * Math.max(0, Math.min(1, h / hMax));
  const leftY = meanY + halfDifference;
  const rightY = meanY - halfDifference;
  const mid = (left + right) / 2;
  const bendY = bottom - 20;
  const lowerPath =
    " V" +
    bendY +
    " Q" +
    left +
    " " +
    bottom +
    " " +
    (left + 20) +
    " " +
    bottom +
    " H" +
    (right - 20) +
    " Q" +
    right +
    " " +
    bottom +
    " " +
    right +
    " " +
    bendY;
  return (
    <g
      data-manometer-height={h}
      data-left-mercury-y={leftY}
      data-right-mercury-y={rightY}
    >
      <GlassTube d={"M" + left + " " + top + lowerPath + " V" + top} />
      <path
        d={"M" + left + " " + leftY + lowerPath + " V" + rightY}
        fill="none"
        stroke="var(--muted-foreground)"
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <path
        d={
          "M" +
          (left - 4) +
          " " +
          leftY +
          " H" +
          (left + 4) +
          " M" +
          (right - 4) +
          " " +
          rightY +
          " H" +
          (right + 4)
        }
        stroke="var(--primary)"
        strokeWidth="2"
      />
      <path
        d={
          "M" +
          (left + 8) +
          " " +
          leftY +
          " H" +
          (mid + 5) +
          " M" +
          (mid - 5) +
          " " +
          rightY +
          " H" +
          (right - 8)
        }
        stroke="var(--muted-foreground)"
        strokeDasharray="4 4"
        fill="none"
      />
      {h > 0 && (
        <path
          d={"M" + mid + " " + rightY + " V" + leftY}
          stroke="var(--warning)"
          strokeWidth="1.5"
          markerStart="url(#arrow-orange)"
          markerEnd="url(#arrow-orange)"
        />
      )}
      <SvgMath x={mid + 13} y={meanY + 6} style={labelStyle}>{String.raw`h`}</SvgMath>
      <SvgMath x={mid} y={bottom - 12} textAnchor="middle" style={labelStyle}>{String.raw`\mathrm{Hg}`}</SvgMath>
    </g>
  );
}

function FlowSection({
  locale,
  beta,
  Cc,
  vena,
  venturi,
  manometer,
  h,
  hMax,
  nodes,
  particles,
}: {
  locale: Locale;
  beta: number;
  Cc: number;
  vena: boolean;
  venturi: boolean;
  manometer: boolean;
  h: number;
  hMax: number;
  nodes: FlowNode[];
  particles: FlowNode[];
}) {
  const center = 90,
    halfPipe = 45;
  const holeHalf = halfPipe * beta;
  const jetHalf = holeHalf * Math.sqrt(vena ? Cc : 1);
  const positionX = (x: number) => 20 + 296 * x;
  const plateX = positionX(nodes[2].x),
    plateEnd = positionX(nodes[3].x),
    jetX = venturi ? (plateX + plateEnd) / 2 : positionX(nodes[4].x);
  const pipe = venturi
    ? `M12 45 ${nodes.map(node => `L${positionX(node.x)} ${center - halfPipe * node.radius}`).join(' ')} H328 V135 ${[...nodes].reverse().map(node => `L${positionX(node.x)} ${center + halfPipe * node.radius}`).join(' ')} H12 Z`
    : "M12 45 H328 V135 H12 Z";
  const label = text(
    locale,
    "Penampang aliran dengan diameter pipa dan penampang ukur." +
      (manometer
        ? " Manometer menghubungkan tekanan hulu dan tekanan penampang ukur."
        : ""),
    "Flow section with pipe and measuring-section diameters." +
      (manometer
        ? " The manometer connects upstream and measuring-section pressures."
        : ""),
  );
  return (
    <Svg label={label} viewBox={manometer ? "0 0 340 284" : "0 0 340 180"}>
      <path d={pipe} fill="var(--surface-subtle)" stroke="var(--muted-foreground)" strokeWidth="2" />
      {!venturi && (
        <>
          <path
            d={
              "M" +
              plateX +
              " 36 H" +
              plateEnd +
              " V" +
              (center - holeHalf) +
              " H" +
              plateX +
              " Z M" +
              plateX +
              " " +
              (center + holeHalf) +
              " H" +
              plateEnd +
              " V144 H" +
              plateX +
              " Z"
            }
            fill="var(--muted-foreground)"
            data-hole-diameter-ratio={beta}
          />
          <path
            d={[-1, 1].map(side => nodes.slice(3).map((node, i) => `${i ? 'L' : 'M'}${positionX(node.x)} ${center + side * halfPipe * node.radius}`).join(' ')).join(' ')}
            fill="none"
            stroke="var(--muted-foreground)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            data-jet-diameter-ratio={beta * Math.sqrt(vena ? Cc : 1)}
          />
        </>
      )}
      {[-0.65, 0, 0.65].map(lane => <g key={lane}>
        <polyline points={nodes.map(node => `${positionX(node.x)},${center + lane * 40 * node.radius}`).join(' ')} fill="none" stroke="var(--primary)" strokeWidth="1" opacity=".55" markerEnd="url(#arrow-green)" />
        {particles.map((particle, i) => <circle key={i} data-flow-particle={`${lane}:${i}`} data-position={particle.x} cx={positionX(particle.x)} cy={center + lane * 40 * particle.radius} r="3" fill="var(--primary)" />)}
      </g>)}
      <path
        d="M35 49 V131"
        stroke="var(--muted-foreground)"
        strokeWidth="1.2"
        markerStart="url(#arrow-ink)"
        markerEnd="url(#arrow-ink)"
      />
      <SvgMath x="18" y="96" style={labelStyle}>{String.raw`D`}</SvgMath>
      {vena && !venturi && (
        <>
          <path
            d={
              "M151 " + (center - holeHalf + 2) + " V" + (center + holeHalf - 2)
            }
            stroke="var(--muted-foreground)"
            strokeWidth="1.2"
            markerStart="url(#arrow-ink)"
            markerEnd="url(#arrow-ink)"
          />
          <SvgMath x="127" y="96" style={labelStyle}>{String.raw`d_0`}</SvgMath>
        </>
      )}
      <path
        d={
          "M" +
          jetX +
          " " +
          (center - jetHalf + 2) +
          " V" +
          (center + jetHalf - 2)
        }
        stroke="var(--muted-foreground)"
        strokeWidth="1.2"
        markerStart="url(#arrow-ink)"
        markerEnd="url(#arrow-ink)"
      />
      <SvgMath x={jetX + 10} y="96" style={labelStyle}>{vena && !venturi ? "d_c" : "d"}</SvgMath>
      <text x="51" y="24" textAnchor="middle" style={labelStyle}>
        {text(locale, "Hulu", "Upstream")}
      </text>
      <text x="289" y="24" textAnchor="middle" style={labelStyle}>
        {text(locale, "Hilir", "Downstream")}
      </text>
      {!manometer && (
        <>
          {!venturi && (
            <>
              <path d="M163 144 L150 151" stroke="var(--muted-foreground)" />
              <text x="142" y="171" textAnchor="middle" style={smallStyle}>
                {text(locale, "Pelat", "Plate")}
              </text>
            </>
          )}
          <path
            d={"M" + jetX + " " + (center + jetHalf + 3) + " L249 150"}
            stroke="var(--muted-foreground)"
            fill="none"
          />
          <text x="258" y="171" textAnchor="middle" style={smallStyle}>
            {venturi
              ? text(locale, "Leher", "Throat")
              : vena
                ? "Vena contracta"
                : text(locale, "Penampang 2", "Section 2")}
          </text>
        </>
      )}
      {manometer && (
        <>
          <GlassTube d="M80 136 V165" />
          <GlassTube
            d={
              "M" + jetX + " " +
              (venturi ? center + holeHalf + 1 : 136) +
              " V151 H260 V165"
            }
          />
          {!venturi && (
            <text x="168" y="164" textAnchor="middle" style={smallStyle}>
              {text(locale, "Pelat", "Plate")}
            </text>
          )}
          <SvgMath x="55" y="177" textAnchor="middle" style={labelStyle}>{String.raw`p_1`}</SvgMath>
          <SvgMath x="288" y="177" textAnchor="middle" style={labelStyle}>{String.raw`p_2`}</SvgMath>
          <ManometerGraphic
            left={80}
            right={260}
            top={165}
            bottom={270}
            meanY={211}
            h={h}
            hMax={hMax}
          />
        </>
      )}
    </Svg>
  );
}

export function FlowVisual({
  spec,
  locale,
  dimension,
}: {
  spec: VisualSpec;
  locale: Locale;
  dimension: string;
}) {
  const D = pnum(spec, "D", 0.5),
    rho = pnum(spec, "rho", 1000);
  const rhoMan = pnum(spec, "rhoManometer", pnum(spec, "rhoMan", 13600));
  const g = pnum(spec, "g", 9.81),
    Cc = pnum(spec, "Cc", 1);
  const manometer =
    typeof spec.params?.h === "number" ||
    pstr(spec, "mode", "") === "manometer";
  const pressurePerHeight = (rhoMan - rho) * g;
  const initialDp = pnum(
    spec,
    "dp",
    manometer ? pressurePerHeight * pnum(spec, "h", 0.1) : 50000,
  );
  const hMax = Math.max((initialDp * 2) / pressurePerHeight, 0.002);
  const hasCd = typeof spec.params?.Cd === "number";
  const [dp, setDp] = useParamState("pressure", initialDp / 1000);
  const [beta, setBeta] = useParamState("diameterRatio", pnum(spec, "d", D * 0.6) / D);
  const [Cd, setCd] = useParamState("Cd", pnum(spec, "Cd", 1));
  const vena = pstr(spec, "convention", "") === "vena";
  const venturi = spec.kind === "venturi";
  const model = flowModel(D, D * beta, rho, dp * 1000, Cd, Cc, vena);
  const h = (dp * 1000) / pressurePerHeight;
  const mu = typeof spec.params?.mu === "number" ? pnum(spec, "mu", 0) : 0;
  const Re = mu > 0 ? (rho * model.v1 * D) / mu : null;
  const hStepMm = 10 ** Math.floor(Math.log10((hMax * 1000) / 200));
  const assumed = pnum(spec, "viscosityMissing", 0) === 1 || !hasCd;
  const jetBeta = vena ? beta * Math.sqrt(Cc) : beta;
  const nodes = flowProfile(beta, jetBeta, venturi);
  const sourceBeta = pnum(spec, 'd', D * .6) / D;
  const sourceFlow = flowModel(D, D * sourceBeta, rho, Math.max(initialDp, 1), Math.max(pnum(spec, 'Cd', 1), .01), Cc, vena);
  const sourceNodes = flowProfile(sourceBeta, vena ? sourceBeta * Math.sqrt(Cc) : sourceBeta, venturi);
  const transit = 4 * D * flowAreaIntegral(sourceNodes) / sourceFlow.v1;
  const clock = useClock(3 * transit, transit / 4);
  const particles = flowParticles(nodes, D, model.v1, clock.t);
  return (
    <div data-model="flow" data-time={clock.t} data-flow-discharge={model.Q} data-flow-speed={clock.speed}>
      {dimension === "3d" ? (
        <div className="visual-stage">
          <Suspense
            fallback={
              <div className="visual-loading">
                {text(locale, "Memuat model 3D…", "Loading 3D model…")}
              </div>
            }
          >
            <Spatial
              kind={venturi ? "venturi" : "orifice"}
              beta={beta}
              jetBeta={jetBeta}
              flowParticles={particles}
              locale={locale}
            />
          </Suspense>
        </div>
      ) : (
        <FlowSection
          locale={locale}
          beta={beta}
          Cc={Cc}
          vena={vena}
          venturi={venturi}
          manometer={manometer}
          h={h}
          hMax={hMax}
          nodes={nodes}
          particles={particles}
        />
      )}
      <Playback clock={clock} locale={locale} digits={4} />
      <div className="metrics">
        <Metric
          label={
            Cd === 1
              ? text(locale, "Debit ideal $Q$", "Ideal flow $Q$")
              : assumed
                ? text(locale, "Debit asumsi Q", "Assumed flow Q")
                : text(locale, "Debit aktual $Q$", "Actual flow $Q$")
          }
          value={num(model.Q, locale, 5)}
          unit="m³/s"
        />
        <Metric
          label={text(locale, "Laju massa", "Mass flow")}
          value={num(model.mass, locale, 3)}
          unit="kg/s"
        />
        {manometer && (
          <Metric
            label={text(locale, "Beda tekanan", "Pressure difference")}
            value={num(dp, locale, 3)}
            unit="kPa"
          />
        )}
        {Re !== null && <Metric label={String.raw`$\mathrm{Re}$`} value={num(Re, locale, 0)} />}
      </div>
      
      <Formula>
        {"Q=C_d A_2\\sqrt{\\frac{2\\Delta p}{\\rho[1-(A_2/A_1)^2]}}"}
      </Formula>
      {vena && <Formula>{"A_2=C_cA_0,\\qquad d_c=d_0\\sqrt{C_c}"}</Formula>}
      {manometer && <Formula>{"\\Delta p=(\\rho_{Hg}-\\rho)gh"}</Formula>}
      <p className="visual-note" style={noteStyle}>
        <InlineMathText>{text(locale, 'Titik mengikuti $Q=A(x)v(x)$ pada jalur aksial contoh sepanjang $4D$. Skala waktu tetap saat parameter berubah; aliran nol membuat titik diam. ', 'Markers follow $Q=A(x)v(x)$ along an illustrative axial length of $4D$. The time scale stays fixed when parameters change; zero flow stops the markers. ')}</InlineMathText>
        {text(
          locale,
          "Cd mengikuti nilai yang dipilih; perubahan Re tidak menghitung ulang Cd dari tabel.",
          "Cd follows the selected value; changing Re does not recalculate Cd from the table.",
        )}
        {Cd === 1 &&
          text(
            locale,
            " Cd = 1 menampilkan aliran ideal.",
            " Cd = 1 shows ideal flow.",
          )}
        {manometer
          ? text(
              locale,
              " Diagram skematis; tinggi manometer dan diameter pipa memakai skala berbeda. Tekanan mengacu pada elevasi yang sama.",
              " Schematic diagram; manometer height and pipe diameter use different scales. Pressures refer to equal elevation.",
            )
          : text(locale, " Penampang skematis.", " Schematic section.")}
      </p>
    </div>
  );
}

export function PitotVisual({
  spec,
  locale,
}: {
  spec: VisualSpec;
  locale: Locale;
}) {
  const rho = pnum(spec, "rho", 996);
  const rm = pnum(spec, "rhoMan", pnum(spec, "rhoManometer", 13600));
  const initialH = pnum(spec, "h", 0.1),
    hMax = Math.max(initialH * 2, 0.002);
  const [h, setH] = useParamState("height", initialH);
  const g = pnum(spec, "g", 9.81),
    profile = pnum(spec, "profileFactor", 1);
  const dp = (rm - rho) * g * h,
    v = Math.sqrt((2 * dp) / rho),
    vavg = v / profile;
  const D = pnum(spec, "D", 0.1),
    Q = (vavg * Math.PI * D * D) / 4;
  const mu = typeof spec.params?.mu === "number" ? pnum(spec, "mu", 0) : 0;
  const Re = mu > 0 ? (rho * vavg * D) / mu : null;
  const stepMm = 10 ** Math.floor(Math.log10((hMax * 1000) / 200));
  const referenceV = Math.sqrt(2 * (rm - rho) * g * Math.max(initialH, .0001) / rho);
  const transit = 4 * D / referenceV;
  const clock = useClock(3 * transit, transit / 4);
  return (
    <div data-model="pitot-flow" data-time={clock.t} data-local-velocity={v}>
      <Svg
        label={text(
          locale,
          "Tabung Pitot menghadap aliran. Kaki kiri membaca tekanan stagnasi; kaki kanan membaca tekanan statis.",
          "The Pitot opening faces the flow. The left leg reads stagnation pressure; the right leg reads static pressure.",
        )}
        viewBox="0 0 340 260"
      >
        <path d="M12 35 H328 M12 105 H328" stroke="var(--muted-foreground)" strokeWidth="2.5" />
        {[48, 94].map(y => Array.from({ length: 7 }, (_, i) => <circle key={`${y}:${i}`} data-flow-particle={`${y}:${i}`} cx={20 + 296 * positiveModulo((i + .25) / 7 + v * clock.t / (4 * D), 1)} cy={y} r="3" fill="var(--primary)" />))}
        <path
          d="M28 70 H88"
          stroke="var(--primary)"
          strokeWidth="2"
          markerEnd="url(#arrow-green)"
        />
        <SvgMath x="54" y="59" textAnchor="middle" style={labelStyle}>{String.raw`v`}</SvgMath>
        <GlassTube d="M105 70 H140 V145" />
        <GlassTube d="M260 106 V145" />
        <path d="M105 65 V75" stroke="var(--muted-foreground)" strokeWidth="1.5" />
        <SvgMath x="121" y="54" textAnchor="middle" style={labelStyle}>{String.raw`p_0`}</SvgMath>
        <SvgMath x="278" y="98" style={labelStyle}>{String.raw`p`}</SvgMath>
        <ManometerGraphic
          left={140}
          right={260}
          top={145}
          bottom={246}
          meanY={188}
          h={h}
          hMax={hMax}
        />
        <text x="39" y="162" style={labelStyle}>
          {text(locale, "Stagnasi", "Stagnation")}
        </text>
        <path d="M102 156 H127" stroke="var(--muted-foreground)" />
        <SvgMath x="38" y="187" style={smallStyle}>{h > 0 ? "p_0>p" : "p_0=p"}</SvgMath>
      </Svg>
      <Playback clock={clock} locale={locale} digits={4} />
      <div className="metrics">
        <Metric
          label={text(locale, "Beda tekanan", "Pressure difference")}
          value={num(dp, locale, 2)}
          unit="Pa"
        />
        <Metric
          label={text(locale, "Kecepatan lokal", "Local velocity")}
          value={num(v, locale, 3)}
          unit="m/s"
        />
        <Metric label="$Q$" value={num(Q, locale, 6)} unit="m³/s" />
        {Re !== null && <Metric label={String.raw`$\mathrm{Re}$`} value={num(Re, locale, 0)} />}
      </div>

      <Formula>{"v=\\sqrt{\\frac{2(\\rho_{Hg}-\\rho)gh}{\\rho}}"}</Formula>
      {profile !== 1 && (
        <Formula>
          {"v_{\\mathrm{avg}}=\\frac{v}{" +
            profile +
            "},\\qquad Q=\\frac{\\pi D^2}{4}v_{\\mathrm{avg}}"}
        </Formula>
      )}
      <p className="visual-note" style={noteStyle}>
        <InlineMathText>{text(locale, 'Titik menunjukkan kecepatan lokal $v$ pada jalur contoh sepanjang $4D$; ini bukan profil kecepatan seluruh pipa. ', 'Markers show local velocity $v$ over an illustrative path of $4D$; they do not represent the full pipe velocity profile. ')}</InlineMathText>
        {text(
          locale,
          "Tinggi manometer dan diameter pipa memakai skala berbeda. Tekanan stagnasi terhubung ke kaki kiri; tekanan statis ke kaki kanan.",
          "Manometer height and pipe diameter use different scales. The left leg reads stagnation pressure; the right leg reads static pressure.",
        )}
      </p>
    </div>
  );
}
