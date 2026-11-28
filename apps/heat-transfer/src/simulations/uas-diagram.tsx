import * as React from 'react';
import { MathExpression, SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';
import { normalizedDiffusionProfile } from './diagram-models';

const SECOND_RADIATION_CONSTANT = 6.62607015e-34 * 299792458 / 1.380649e-23;
const WIEN_DISPLACEMENT = SECOND_RADIATION_CONSTANT / 4.965114231744276;

/** Planck's wavelength spectrum, with the common factor 2*h*c^2 omitted. */
export function planckSpectralShape(wavelengthMetres: number, temperatureKelvin: number) {
  if (!(wavelengthMetres > 0) || !(temperatureKelvin > 0)) return 0;
  const exponent = SECOND_RADIATION_CONSTANT / (wavelengthMetres * temperatureKelvin);
  return exponent > 700 ? 0 : 1 / (wavelengthMetres ** 5 * Math.expm1(exponent));
}

/** A common ordinate scale preserves relative emission when two source temperatures are supplied. */
export function normalizedPlanckCurves(temperatures: number[]) {
  const valid = temperatures.filter((temperature) => Number.isFinite(temperature) && temperature > 0);
  const values = valid.length ? valid : [1];
  const maximumWavelength = 3.5 * WIEN_DISPLACEMENT / Math.min(...values);
  const maximumEmission = Math.max(...values.map((temperature) => planckSpectralShape(WIEN_DISPLACEMENT / temperature, temperature)));
  return values.map((temperature) => ({
    temperature,
    peakFraction: WIEN_DISPLACEMENT / temperature / maximumWavelength,
    points: Array.from({ length: 181 }, (_, index) => {
      const fraction = index / 180;
      return { fraction, emission: planckSpectralShape(maximumWavelength * fraction, temperature) / maximumEmission };
    }),
  }));
}

/** Static schematics for the UAS choice bank; no question values are invented by this renderer. */
export default function UasDiagram({ spec }: SimulationRendererProps) {
  const { t } = useLanguage();
  const data = spec?.data ?? {};
  const kind = String(data.kind ?? 'surface');
  const variant = String(data.variant ?? '');
  const geometry = String(data.geometry ?? 'enclosure');
  const frame = React.useRef<HTMLDivElement>(null);
  const [width, setWidth] = React.useState(600);
  const id = React.useId().replace(/:/g, '');
  React.useEffect(() => {
    if (!frame.current || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);
  const font = Math.min(30, Math.max(16, 14 * 600 / Math.max(width, 280)));
  const text = (key: string, fallback: string) => typeof data[key] === 'string' && data[key] ? String(data[key]) : fallback;
  const label = (latex: string, x: number, y: number, w = 150, scale = 1) =>
    <SvgMathLabel key={`${latex}:${x}:${y}`} latex={latex} x={x} y={y} anchor="middle" fontSize={font * scale} width={w} height={64} />;
  const arrow = (x1: number, y1: number, x2: number, y2: number) =>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--primary)" strokeWidth="2.5" markerEnd={`url(#${id}-arrow)`} />;
  const line = (x1: number, y1: number, x2: number, y2: number, dashed = false) =>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--muted-foreground)" strokeWidth="1.5" strokeDasharray={dashed ? '6 5' : undefined} />;
  const solid = { fill: 'var(--surface-subtle, var(--muted))', stroke: 'var(--foreground)', strokeWidth: 2 };
  const curve = { fill: 'none', stroke: 'var(--primary)', strokeWidth: 3 };
  let picture: React.ReactNode;
  let description: string;
  let relation: string | undefined;
  let height = 380;

  if (kind === 'surface' && variant === 'sensor') {
    picture = <>
      <circle cx="300" cy="190" r="28" {...solid} />
      <path d="M275 210L248 280M325 210L352 280" fill="none" stroke="var(--muted-foreground)" strokeWidth="3" />
      <rect x="505" y="100" width="22" height="180" {...solid} />
      {arrow(80,190,260,190)}{arrow(340,190,495,190)}
      {label(String.raw`T_g,\;h`,130,105,190)}{label('T_j',300,140,100)}{label('T_w',517,65,100)}
      {label('q_{conv}',170,235,170)}{label('q_{rad}',420,235,170)}
    </>;
    description = t('Sambungan sensor bertukar kalor dengan gas melalui konveksi dan dengan dinding melalui radiasi. Panah menetapkan arah acuan; arah kalor nyata mengikuti suhu.', 'The sensor junction exchanges heat with the gas by convection and with the wall by radiation. Arrows set reference directions; actual heat flow follows the temperatures.');
  } else if (kind === 'surface' && variant === 'patch') {
    picture = <>
      <path d="M120 190L440 190L495 250L175 250Z" {...solid} />
      <path d="M285 190L315 190L340 220L310 220Z" fill="var(--primary)" fillOpacity="0.12" stroke="var(--primary)" strokeWidth="2" />
      {arrow(305,186,305,85)}{label('J(x)',305,55,190)}{label('dA',370,285,100)}
      {line(328,218,365,260)}{label('A',167,280,90)}{arrow(140,325,455,325)}{label('x',495,325,80)}
    </>;
    description = t('Radiositas dapat berbeda antarposisi pada permukaan. Patch kecil dA menandai lokasi yang menyumbang pada integral seluruh luas.', 'Radiosity may vary across the surface. The small patch dA marks a local contribution to the area integral.');
  } else if (kind === 'surface') {
    const transmissive = data.transmissive === 1;
    picture = <>
      <rect x="155" y="180" width="290" height="80" {...solid} fillOpacity={transmissive ? 0.45 : 1} />
      {arrow(80,85,250,176)}{arrow(250,176,375,65)}{arrow(360,176,515,90)}
      {arrow(250,189,250,246)}
      {label('G',140,105,90)}{label(String.raw`\rho G`,310,83,145)}{label('E',468,146,90)}
      {label(String.raw`\alpha G`,350,225,170)}
      {transmissive && <>{arrow(250,267,250,335)}{label(String.raw`\tau G`,335,314,150)}</>}
    </>;
    description = transmissive
      ? t('Radiasi datang terbagi menjadi serapan, pantulan, dan transmisi. Permukaan juga memancarkan energi. Panjang panah tidak menyatakan besar energi.', 'Incident radiation divides into absorption, reflection, and transmission. The surface also emits energy. Arrow lengths do not indicate energy magnitudes.')
      : t('Permukaan opak menerima radiasi G, menyerap sebagian, dan memantulkan sebagian. Pancaran E berasal dari permukaan; tidak ada transmisi.', 'The opaque surface receives G, absorbs part, and reflects part. Emission E leaves the surface; there is no transmission.');
  } else if (kind === 'spectrum') {
    const selective = data.curve === 'selective';
    if (selective) {
      picture = <>
        {arrow(125,290,125,65)}{arrow(125,290,545,290)}
        {line(310,85,310,298,true)}
        <path d="M140 110H310M310 230H525" {...curve}/>
        {label(String.raw`\varepsilon_\lambda`,110,35,180)}{label(String.raw`\varepsilon_{<}`,70,110,130)}{label(String.raw`\varepsilon_{>}`,70,230,130)}
        {label(String.raw`\lambda_c`,310,330,140)}{label(String.raw`\lambda`,550,330,80)}
      </>;
      description = t('Permukaan selektif memiliki emisivitas lebih tinggi di bawah panjang gelombang batas dan lebih rendah di atasnya. Tinggi tiap tingkat memakai label simbolik.', 'The selective surface has higher emissivity below the cutoff wavelength and lower emissivity above it. Each level is labeled symbolically.');
    } else {
      const ratio = typeof data.temperatureRatio === 'number' && Number.isFinite(data.temperatureRatio) && data.temperatureRatio > 0 ? data.temperatureRatio : undefined;
      const temperatures = ratio ? [1, ratio] : [data.T1, data.T2].filter((value): value is number => typeof value === 'number' && value > 0 && Number.isFinite(value));
      const plots = normalizedPlanckCurves(temperatures);
      const relativeAxis = Boolean(ratio) || !temperatures.length;
      picture = <>
        {arrow(90,290,90,60)}{arrow(90,290,550,290)}
        {label(String.raw`E_{\lambda,b}`,110,30,190)}
        {plots.map((plot,index) => <g key={index} data-planck-curve={index + 1}>
          <path d={plot.points.map((point,i) => `${i ? 'L' : 'M'}${90 + 440 * point.fraction} ${290 - 205 * point.emission}`).join(' ')} {...curve} stroke={index ? 'var(--muted-foreground)' : 'var(--primary)'} strokeDasharray={index ? '7 4' : undefined}/>
          {temperatures.length > 0 && <><line x1="350" y1={45+index*40} x2="390" y2={45+index*40} stroke={index ? 'var(--muted-foreground)' : 'var(--primary)'} strokeWidth="3" strokeDasharray={index ? '7 4' : undefined}/>{label(text(`temperatureLabel${index+1}`, ratio && index === 1 ? `T_2=${ratio}T_1` : `T_${index+1}`),480,45+index*40,200)}</>}
        </g>)}
        {relativeAxis ? <>{line(90+440*plots[0].peakFraction,290,90+440*plots[0].peakFraction,300)}{label('1',90+440*plots[0].peakFraction,326,70)}{label(ratio ? String.raw`\lambda/\lambda_{max,1}` : String.raw`\lambda/\lambda_{max}`,430,333,300)}</> : label(String.raw`\lambda`,520,332,100)}
      </>;
      description = ratio
        ? t('Kurva Planck memakai rasio suhu pada soal. Sumbu panjang gelombang memakai puncak T₁ sebagai acuan; satu skala ordinat mempertahankan perbandingan pancaran kedua suhu.', 'The Planck curves use the stated temperature ratio. Wavelength uses the T₁ peak as its reference; one common ordinate scale preserves the relative emission at both temperatures.')
        : relativeAxis
        ? t('Bentuk spektrum mengikuti hukum Planck. Panjang gelombang dibagi nilai puncaknya dan ordinat dinormalkan; gambar tidak menambah suhu atau angka soal.', 'The spectrum follows Planck’s law. Wavelength is divided by its peak value and the ordinate is normalized; no question temperature or numeric data are added.')
        : t('Kurva memakai suhu pada soal dan hukum Planck, dengan satu skala ordinat bersama. Garis penuh adalah T₁; garis putus adalah T₂ bila kedua suhu diberikan.', 'The curves use the supplied temperatures and Planck’s law on one common ordinate scale. The solid line is T₁; the dashed line is T₂ when both temperatures are supplied.');
    }
  } else if (kind === 'view-factor' && geometry === 'cylinders') {
    picture = <>
      <circle cx="300" cy="190" r="125" {...solid} />
      <circle cx="300" cy="190" r="61" fill="var(--background)" stroke="var(--foreground)" strokeWidth="2" />
      {arrow(366,190,420,190)}{arrow(300,124,300,70)}{arrow(235,190,180,190)}
      {label('A_1',300,190,120)}{label('A_2',455,80,120)}{line(432,95,392,111)}
      {label('1',300,270,70)}{label('2',300,337,70)}
    </>;
    description = t('Penampang dua silinder panjang sepusat. Permukaan 1 adalah sisi luar silinder dalam; permukaan 2 adalah sisi dalam selubung. Pengaruh ujung diabaikan.', 'Cross-section of two long concentric cylinders. Surface 1 is the outer face of the inner cylinder; surface 2 is the inner face of the enclosure. End effects are neglected.');
  } else if (kind === 'view-factor' && geometry === 'convex') {
    picture = <>
      <circle cx="260" cy="190" r="86" {...solid}/>{label('A_i',260,190,130)}
      {arrow(350,190,500,90)}{arrow(350,190,510,190)}{arrow(350,190,500,290)}
    </>;
    description = t('Contoh permukaan cembung. Sinar yang meninggalkan permukaan ke luar tidak langsung kembali mengenai bagian lain dari permukaan yang sama.', 'An example of a convex surface. An outward ray cannot directly strike another part of the same surface.');
  } else if (kind === 'view-factor' && geometry === 'concave') {
    picture = <>
      <path d="M430 85H175V285H430" fill="none" stroke="var(--foreground)" strokeWidth="8"/>
      {arrow(340,91,240,279)}{label('A_i',300,45,130)}{label('i',130,190,60)}
    </>;
    description = t('Contoh permukaan gabungan yang cekung. Sinar dapat langsung menghubungkan dua bagiannya, sehingga perlu memperhitungkan pandangan ke permukaan sendiri.', 'An example of a concave composite surface. A direct ray can connect two of its parts, so self-viewing must be considered.');
  } else if (kind === 'view-factor') {
    const gas = variant === 'participating-gas';
    const reradiating = data.wallMode === 'reradiating';
    picture = <>
      <rect x="150" y="95" width="300" height="200" fill={gas ? 'var(--primary)' : 'none'} fillOpacity={gas ? 0.06 : 1} stroke="var(--muted-foreground)" strokeWidth="4"/>
      <line x1="150" y1="95" x2="150" y2="295" stroke="var(--foreground)" strokeWidth="7"/><line x1="450" y1="95" x2="450" y2="295" stroke="var(--foreground)" strokeWidth="7"/>
      {label('A_1',85,190,125)}{label('A_2',515,190,125)}{label('A_3',300,52,130)}
      {gas ? <>
        {arrow(160,160,270,160)}{line(275,160,440,160,true)}{arrow(310,220,440,220)}
        {label(String.raw`\kappa_\lambda`,290,125,170)}{label(String.raw`E_{g,\lambda}`,300,255,220)}
      </> : <>{arrow(160,190,440,190)}{arrow(170,145,280,102)}{arrow(300,104,360,287)}{label('F_{12}',300,225,150)}</>}
      {reradiating && label('q_3=0',300,335,190)}
    </>;
    description = gas
      ? t('Gas di dalam rongga menyerap dan memancarkan radiasi. Pertukaran energi perlu menyertakan medium, bukan hanya faktor pandang antarpermukaan.', 'The gas inside the enclosure absorbs and emits radiation. Energy exchange must include the medium as well as surface view factors.')
      : reradiating
        ? t('Permukaan 1 dan 2 datar; permukaan 3 menggabungkan dinding yang saling melihat. Dinding meradiasi ulang dengan kalor bersih nol.', 'Surfaces 1 and 2 are planar; surface 3 groups the mutually visible walls. The wall reradiates with zero net heat transfer.')
        : t('Selubung tertutup terdiri dari dua permukaan datar dan dinding gabungan yang cekung. Panah menunjukkan jalur langsung antarpermukaan, termasuk antarbagiannya pada dinding.', 'The closed enclosure has two planar surfaces and a concave composite wall. Arrows show direct paths between surfaces, including between parts of the wall.');
  } else if (kind === 'plates' || kind === 'shield') {
    const shield = kind === 'shield';
    picture = <>
      <rect x="145" y="100" width="16" height="175" {...solid}/><rect x="439" y="100" width="16" height="175" {...solid}/>
      {label(text('leftLabel','T_1'),153,63,120)}{label(text('rightLabel','T_2'),447,63,120)}
      {label(String.raw`\varepsilon_1`,153,302,130)}{label(String.raw`\varepsilon_2`,447,302,130)}
      {shield ? <>
        <rect x="294" y="100" width="12" height="175" {...solid}/>{label('T_s',300,63,120)}{label(String.raw`\varepsilon_s`,300,302,130)}
        {arrow(170,185,285,185)}{arrow(315,185,430,185)}
        {label('q_{1s}',225,150,125)}{label('q_{s2}',375,150,125)}
      </> : <>{arrow(175,185,425,185)}{label(String.raw`q_{1\to2}`,300,145,200)}{label('A',300,240,80)}</>}
    </>;
    description = shield
      ? t('Perisai opak memisahkan dua celah radiasi. Panah memakai arah acuan dari 1 ke perisai, lalu ke 2; sinar tidak menembus perisai.', 'The opaque shield separates two radiation gaps. Arrows use the reference direction from 1 to the shield and then to 2; rays do not pass through the shield.')
      : t('Dua pelat abu-abu saling bertukar radiasi. Panah menetapkan arah positif dari 1 ke 2; tanda kalor ditentukan oleh suhu pada soal.', 'Two gray plates exchange radiation. The arrow defines the positive direction from 1 to 2; the temperatures determine the heat-flow sign.');
  } else if (kind === 'diffusion' && variant === 'flux-frame') {
    picture = <>
      {arrow(150,100,450,100)}{arrow(150,195,450,195)}{arrow(150,290,450,290)}
      {label(String.raw`N_A^{\prime\prime}`,300,65,230)}
      {label('J_A^*',300,160,200)}
      {label(String.raw`x_A N_{\mathrm{tot}}^{\prime\prime}`,300,255,330)}
    </>;
    relation = String.raw`N_A^{\prime\prime}=J_A^*+x_A N_{\mathrm{tot}}^{\prime\prime}`;
    description = t('Fluks dalam kerangka tetap memuat difusi relatif terhadap kecepatan molar rata-rata dan gerak campuran. Panjang panah tidak memberi besar tiap komponen.', 'The fixed-frame flux includes diffusion relative to the molar-average velocity and mixture motion. Arrow lengths do not specify component magnitudes.');
  } else if (kind === 'diffusion' && variant === 'interface') {
    const flux = text('fluxLabel',String.raw`N_A^{\prime\prime}`);
    const left = text('leftLabel','C_{A,1}');
    const right = text('rightLabel','C_{A,2}');
    picture = <>
      <rect x="130" y="100" width="170" height="170" {...solid}/><rect x="300" y="100" width="170" height="170" {...solid} fill="var(--background)"/>
      <path d="M140 135L295 165M305 205L460 235" {...curve}/>{line(300,155,300,215,true)}
      {label(left,210,65,200)}{label(right,390,65,200)}
      {arrow(160,290,270,290)}{arrow(330,290,440,290)}{label(String.raw`K\ne1`,300,337,160)}
    </>;
    relation = String.raw`\begin{gathered}${right}=K ${left}\\\left.${flux}\right|_1=\left.${flux}\right|_2\end{gathered}`;
    description = t('Dua fase dapat memiliki konsentrasi antarmuka berbeda. Loncatan pada gambar bersifat skematis; fluks tetap kontinu saat tidak ada penumpukan atau reaksi di antarmuka.', 'Two phases can have different interfacial concentrations. The jump is schematic; flux remains continuous when the interface has no accumulation or reaction.');
  } else if (kind === 'diffusion' && variant === 'impermeable') {
    picture = <>
      <rect x="145" y="100" width="300" height="160" {...solid}/><rect x="445" y="100" width="25" height="160" fill={`url(#${id}-hatch)`} stroke="var(--foreground)" strokeWidth="2"/>
      {label(text('fieldLabel','C_A(x,t)'),295,177,300)}
      {label(text('fluxLabel','J_A^*(L,t)=0'),455,302,280)}{arrow(145,340,350,340)}{label('x',385,340,70)}
    </>;
    description = t('Batas kanan kedap terhadap spesies A. Kondisi ini membatasi fluks di batas; konsentrasi di dalam bahan tidak harus nol.', 'The right boundary is impermeable to species A. This constrains boundary flux; concentration inside the material need not be zero.');
  } else if (kind === 'diffusion') {
    const counter = data.mode === 'counterdiffusion';
    const stagnant = data.mode === 'stagnant';
    const mass = data.basis === 'mass';
    const linear = data.profile !== 'none' && !stagnant;
    const increasing = data.gradient === 'increasing';
    height = counter ? 420 : 400;
    picture = <>
      <rect x="150" y="100" width="300" height="145" {...solid}/>
      {linear && <path d={increasing ? 'M150 215L450 130' : 'M150 130L450 215'} {...curve}/>}
      {label(text('leftLabel',counter ? 'x_{A,1}' : mass ? String.raw`\rho_{A,1}` : 'C_{A,1}'),135,60,190)}{label(text('rightLabel',counter ? 'x_{A,2}' : mass ? String.raw`\rho_{A,2}` : 'C_{A,2}'),465,60,190)}
      {label(text('diffusivityLabel','D_{AB}'),300,220,160)}
      {arrow(190,292,410,292)}{label(text('fluxLabel',stagnant || counter ? String.raw`N_A^{\prime\prime}` : mass ? String.raw`j_A^{\prime\prime}` : 'J_A^*'),300,265,220)}
      {counter && <>{arrow(410,335,190,335)}{label(text('counterFluxLabel',String.raw`N_B^{\prime\prime}`),300,370,220)}</>}
      {stagnant && label(String.raw`N_B^{\prime\prime}=0`,300,335,250)}
      {!counter && !stagnant && <>{arrow(150,335,450,335)}{label('x',490,335,70)}{label(text('lengthLabel','L'),300,366,100)}</>}
    </>;
    description = counter
      ? t('A dan B berdifusi berlawanan arah. Besar fluks dan kerangka acuan mengikuti model pada soal; gambar tidak menunjukkan reaksi.', 'A and B diffuse in opposite directions. Flux magnitudes and the reference frame follow the stated model; no reaction is shown.')
      : stagnant
        ? t('Spesies B memiliki fluks total nol dalam kerangka tetap. Bentuk profil A mengikuti model campuran yang dipakai, sehingga tidak dipaksakan linear.', 'Species B has zero total flux in the fixed frame. The profile of A depends on the mixture model and is not forced to be linear.')
        : t('Daerah satu dimensi menghubungkan dua batas konsentrasi. Panah menetapkan arah positif; tanda fluks mengikuti gradien. Tidak ada reaksi permukaan pada skema ini.', 'A one-dimensional region connects two concentration boundaries. Arrows define the positive direction; the gradient determines the flux sign. No surface reaction is shown.');
  } else if (kind === 'transient') {
    const concentration = data.quantity === 'C';
    const release = data.trend === 'release';
    const initialY = release ? 105 : 245;
    const surfaceY = release ? 245 : 105;
    const profile = normalizedDiffusionProfile().map(({eta,fraction},i) => `${i ? 'L' : 'M'}${160 + 320*eta/3} ${initialY+(surfaceY-initialY)*fraction}`).join(' ');
    picture = <>
      <rect x="160" y="80" width="330" height="190" {...solid}/><line x1="160" y1="80" x2="160" y2="270" stroke="var(--primary)" strokeWidth="5"/>
      {line(160,initialY,490,initialY,true)}<path d={profile} {...curve} data-transient-profile />
      {label(text('surfaceLabel',concentration ? 'C_{A,s}' : 'w_s'),90,surfaceY,160)}
      {label(text('initialLabel',concentration ? 'C_{A,i}' : 'w_i'),535,initialY,125)}
      {label(text('fieldLabel',concentration ? 'C_A(x,t)' : 'w(x,t)'),325,release ? 205 : 135,270)}
      {label(text('diffusivityLabel','D_{AB}'),330,43,170)}{arrow(160,325,460,325)}{label('x',505,325,80)}
    </>;
    description = variant === 'large-biot'
      ? t('Contoh profil kadar pada satu saat. Kadar muka dapat mendekati kadar fluida, sementara bagian dalam masih memiliki gradien. Kurva hanya menunjukkan bentuk profil, bukan solusi tepat untuk lapisan berhingga.', 'An illustrative concentration profile at one instant. Surface concentration can approach the fluid value while the interior retains a gradient. The curve shows the profile shape, not an exact solution for a finite layer.')
      : t('Batas kiri memiliki kadar tetap. Profil erfc memenuhi nilai permukaan dan mendekati kadar awal di bagian dalam; bentuk kurva dinormalkan tanpa menambah data soal.', 'The left boundary has fixed content. The erfc profile meets the surface value and approaches the initial interior value; its shape is normalized without adding question data.');
  } else if (kind === 'reaction' && variant === 'volume') {
    const closed = data.rightBoundary === 'impermeable';
    picture = <>
      <rect x="130" y="105" width="420" height="170" {...solid}/>
      <rect x="225" y="115" width="150" height="145" fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray="6 5"/>
      {closed && <rect x="550" y="105" width="23" height="170" fill={`url(#${id}-hatch)`} stroke="var(--foreground)" strokeWidth="2"/>}
      {arrow(145,180,215,180)}{arrow(385,180,535,180)}
      {label('J_A^*(x)',170,145,210)}{label('J_A^*(x+dx)',460,145,270)}
      {label('C_A',130,65,140)}{label('D_{AB}',485,65,170)}{label('k_1 C_A',300,225,165)}
      {line(225,300,375,300)}{label('dx',300,334,100)}
      {closed && label('J_A^*(L)=0',490,334,220)}
    </>;
    description = closed
      ? t('A dikonsumsi di seluruh volume. Irisan dx membandingkan fluks masuk, fluks keluar, dan konsumsi di dalam irisan. Muka kanan kedap; panjang panah tidak memberi besar fluks.', 'A is consumed throughout the volume. The slice dx compares inflow, outflow, and consumption inside the slice. The right face is impermeable; arrow lengths do not specify flux magnitudes.')
      : t('A berdifusi dan dikonsumsi di seluruh volume. Irisan dx membandingkan fluks masuk, fluks keluar, dan konsumsi di dalam irisan; tidak ada reaksi yang hanya terjadi di permukaan.', 'A diffuses and is consumed throughout the volume. The slice dx compares inflow, outflow, and consumption within the slice; reaction is not confined to a surface.');
  } else if (kind === 'reaction') {
    height = 400;
    picture = <>
      <rect x="155" y="105" width="280" height="150" {...solid}/><rect x="435" y="105" width="28" height="150" fill={`url(#${id}-hatch)`} stroke="var(--foreground)" strokeWidth="2"/>
      <path d="M155 125L435 215" {...curve}/>
      {label(text('leftLabel','C_{A,b}'),130,65,190)}{label(text('rightLabel','C_{A,s}'),470,65,190)}
      {label('D_{AB}',290,225,170)}{label('k_s',505,240,100)}{arrow(205,300,400,300)}{label(String.raw`N_A^{\prime\prime}`,300,274,220)}
      {line(155,342,435,342)}{label(String.raw`\delta`,295,365,110)}
    </>;
    description = t('A melewati film gas lalu bereaksi di dinding. Pada keadaan tunak, kedatangan melalui difusi sama dengan konsumsi permukaan; konsentrasi permukaan belum harus nol.', 'A crosses the gas film and then reacts at the wall. At steady state, diffusion supply equals surface consumption; the surface concentration need not be zero.');
  } else {
    picture = <>
      <rect x="135" y="90" width="330" height="220" {...solid}/>
      {label('A+B',300,145,200)}{label(String.raw`x_A,\;w_A`,300,205,260)}{label(String.raw`M_A,\;M_B`,300,265,280)}
    </>;
    description = t('Campuran homogen terdiri dari A dan B. Label membedakan fraksi mol, fraksi massa, dan massa molar; gambar tidak menyatakan jumlah molekul.', 'The homogeneous mixture contains A and B. Labels distinguish mole fraction, mass fraction, and molar mass; no molecule counts are represented.');
  }

  return <div ref={frame} className="min-w-0 space-y-3">
    <svg data-uas-diagram={kind} role="img" aria-label={description} viewBox={`0 0 600 ${height}`} className="block w-full overflow-visible" style={{minHeight:180}}>
      <title>{description}</title>
      <defs>
        <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="var(--primary)"/></marker>
        <pattern id={`${id}-hatch`} width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="var(--surface-subtle, var(--muted))"/><path d="M-2 9L9-2M7 11L11 7" stroke="var(--muted-foreground)" strokeWidth="1.2"/></pattern>
      </defs>
      {picture}
    </svg>
    {relation && <div className="min-w-0 text-center text-sm"><MathExpression latex={relation} display/></div>}
    <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
  </div>;
}
