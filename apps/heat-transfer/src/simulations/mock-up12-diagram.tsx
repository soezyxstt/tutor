import * as React from 'react';
import { MathExpression, SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';
import { complementaryErrorFunction } from './diagram-models';

export const UP12_DIAGRAM_KINDS = [
  'wall', 'surface-balance', 'energy-balance', 'variable-area', 'generation-wall',
  'composite-wall', 'convective-wall', 'contact', 'cylinder', 'fin', 'fin-array',
  'node', 'domain', 'corner', 'isotherms', 'parallel-wall', 'lumped-curve',
  'semi-infinite', 'boundary-layers', 'local-average', 'crossflow-cylinder',
  'crossflow-sphere', 'tube-bank', 'pipe-profile', 'flow-balance', 'generating-sphere',
] as const;

/** Dimensionless model shapes, not temperatures or coefficients from an exam. */
export const lumpedDecay = (timeRatio: number) => Math.exp(-timeRatio);
export const generatedWallShape = (position: number, slope = 0) => position * (1 - position) + slope * position;
export const generatedWallMaximum = (slope: number) => Math.max(0, Math.min(1, (1 + slope) / 2));
export const localCoefficientShape = (position: number) => position > 0 ? 1 / Math.sqrt(position) : Number.POSITIVE_INFINITY;

const sampledPath = (start: number, end: number, x: (s: number) => number, y: (s: number) => number, count = 81) =>
  Array.from({ length: count }, (_, index) => {
    const s = start + (end - start) * index / (count - 1);
    return `${index ? 'L' : 'M'}${x(s)} ${y(s)}`;
  }).join(' ');

/** Static model diagrams; shared SimulationStage owns controls and fullscreen. */
export default function MockUp12Diagram({ spec }: SimulationRendererProps) {
  const { t } = useLanguage();
  const data = spec?.data ?? {};
  const kind = String(data.kind ?? '');
  const container = React.useRef<HTMLDivElement>(null);
  const [width, setWidth] = React.useState(600);
  const id = React.useId().replace(/:/g, '');
  React.useEffect(() => {
    if (!container.current || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  const fontSize = Math.min(29, Math.max(18, 14 * 600 / Math.max(width, 280)));
  const label = (latex: string, x: number, y: number, boxWidth = 160, scale = 1) =>
    <SvgMathLabel key={`${latex}:${x}:${y}`} latex={latex} x={x} y={y} width={boxWidth} height={64} fontSize={fontSize * scale} anchor="middle" />;
  const line = (x1: number, y1: number, x2: number, y2: number, dashed = false) =>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--muted-foreground)" strokeWidth="1.5" strokeDasharray={dashed ? '6 5' : undefined} />;
  const arrow = (x1: number, y1: number, x2: number, y2: number, role = 'heat') =>
    <line data-flow={role} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--primary)" strokeWidth="2.5" markerEnd={`url(#${id}-arrow)`} />;
  const solid = { fill: 'var(--surface-subtle, var(--muted))', stroke: 'var(--foreground)', strokeWidth: 2 };
  const curve = { fill: 'none', stroke: 'var(--primary)', strokeWidth: 3 };
  const source = (x: number, y: number) => <g key={`${x}:${y}`} data-heat-source><circle cx={x} cy={y} r="7" fill="var(--primary)" fillOpacity="0.16" stroke="var(--primary)" /><path d={`M${x - 3} ${y}h6M${x} ${y - 3}v6`} stroke="var(--primary)" /></g>;
  let picture: React.ReactNode;
  let description: string;
  let relation: string | undefined;
  let height = 400;

  switch (kind) {
    case 'wall':
      picture = <>
        <rect x="175" y="105" width="250" height="180" {...solid} />
        {label('T_1',145,70,120)}{label('T_2',455,70,120)}{label('k',300,145,100)}
        {arrow(230,215,370,215)}{label('q_x',300,250,120)}
        {line(175,315,425,315)}{label('L',300,340,90)}
        {arrow(120,365,490,365,'axis')}{label('x',535,365,65)}
      </>;
      description = t('Pelat memiliki dua muka dan tebal L. Panah menetapkan arah +x untuk laju kalor; tanda gradien menentukan arah kalor yang sebenarnya. Skema tidak mengasumsikan profil suhu linear atau keadaan tunak.', 'The plate has two faces and thickness L. The arrow sets the +x reference for heat rate; the gradient fixes the actual direction. The sketch assumes neither a linear temperature profile nor steady state.');
      relation = String.raw`q_x''=-k\frac{\partial T}{\partial x}`;
      break;
    case 'surface-balance': {
      const radiation = data.radiation !== 0;
      picture = <>
        <rect x="205" y="100" width="80" height="210" {...solid} />
        <line x1="285" y1="100" x2="285" y2="310" stroke="var(--primary)" strokeWidth="4" />
        {arrow(65,205,270,205)}{label(String.raw`q_{\mathrm{cond,in}}`,140,155,260)}{label('T_s',285,65,130)}
        {arrow(295,180,495,180)}{label(String.raw`q_{\mathrm{conv,out}}`,420,130,310)}
        {label(String.raw`h,\;T_\infty`,445,218,240)}
        {radiation && <g data-radiation-path>{arrow(295,265,495,315)}{label(String.raw`q_{\mathrm{rad,out}}`,420,350,310)}{label(String.raw`T_{\mathrm{sur}}`,500,285,180)}</g>}
      </>;
      description = radiation
        ? t('Kalor konduksi tiba di permukaan, lalu keluar melalui konveksi dan radiasi. Permukaan tidak menyimpan energi. Panah mengikuti arah positif yang dipakai pada neraca.', 'Conduction brings heat to the surface; convection and radiation carry it away. The surface stores no energy. Arrows follow the balance’s positive directions.')
        : t('Seluruh daya pemanas keluar dari satu muka melalui konveksi. Skema ini mengabaikan radiasi dan penyimpanan energi, sesuai soal.', 'All heater power leaves one face by convection. This model omits radiation and energy storage, as stated in the question.');
      relation = radiation ? String.raw`q_{\mathrm{cond,in}}=q_{\mathrm{conv,out}}+q_{\mathrm{rad,out}}` : String.raw`q=hA(T_s-T_\infty)`;
      break;
    }
    case 'energy-balance':
      picture = <>
        <rect x="185" y="95" width="230" height="210" {...solid} strokeDasharray="7 5" />
        {arrow(55,200,170,200)}{label('P',110,155,90)}{arrow(430,200,545,200)}{label(String.raw`q_{\rm out}`,485,155,175)}
        {label('E(t)',300,160,180)}{label(String.raw`\dfrac{dE}{dt}>0`,300,230,240)}
      </>;
      description = t('Volume kendali memuat seluruh benda. Daya masuk melebihi kalor keluar, sehingga energi yang tersimpan bertambah. Tidak ada aliran massa atau kerja pada soal ini.', 'The control volume contains the whole body. Input power exceeds outgoing heat, so stored energy increases. This question has no mass flow or work.');
      relation = String.raw`\frac{dE}{dt}=P-q_{\rm out}`;
      break;
    case 'variable-area':
      picture = <>
        <path d="M170 160L430 120V280L170 240Z" {...solid} />
        {line(170,145,170,255)}{line(430,105,430,295)}
        {label('A_1',170,90,130)}{label('A_2=2A_1',430,65,240)}
        {arrow(60,200,155,200)}{arrow(445,200,540,200)}{label('q',100,245,80)}{label('q',500,245,80)}
        {label(String.raw`q_1^{\prime\prime}`,200,330,180)}{label(String.raw`q_2^{\prime\prime}`,415,330,180)}
      </>;
      description = t('Laju kalor q yang sama melewati dua penampang. Dengan kedalaman gambar yang sama, penampang kanan memiliki luas dua kali penampang kiri. Fluks rata-rata membagi laju kalor dengan luas setempat.', 'The same heat rate q crosses both sections. At equal drawing depth, the right section has twice the left section’s area. Mean heat flux divides the rate by the local area.');
      relation = String.raw`q=q_1''A_1=q_2''A_2`;
      break;
    case 'generation-wall': {
      const asymmetric = data.asymmetric === 1;
      const symmetric = data.symmetric === 1;
      const showProfile = asymmetric || symmetric;
      const slope = asymmetric ? 0.4 : 0;
      const maximum = generatedWallMaximum(slope);
      picture = <>
        <rect x="155" y="85" width="290" height="210" {...solid} />
        {[210,300,390].map(x => source(x,255))}{label(String.raw`\dot q_v,\;k`,300,55,220)}
        {showProfile ? <>
          <path data-generation-profile d={sampledPath(0,1,s=>155+290*s,s=>260-270*generatedWallShape(s,slope))} {...curve} />
          <line data-maximum x1={155+290*maximum} x2={155+290*maximum} y1={260-270*generatedWallShape(maximum,slope)} y2="315" stroke="var(--primary)" strokeDasharray="5 4" />
          {label('T(x)',300,118,140)}
          {symmetric ? <>{label('-L',155,345,80)}{label('0',300,345,80)}{label('L',445,345,80)}</> : <>{label('0',155,345,80)}{label(String.raw`x_{\max}`,155+290*maximum,345,150)}{label('L',470,345,80)}</>}
        </> : <>{label('T(x)',300,165,180)}{arrow(155,180,75,180)}{arrow(445,180,525,180)}{label('q_1',85,220,100)}{label('q_2',515,220,100)}{label('L',300,335,100)}</>}
        {asymmetric && <>{label('T_1',115,270,100)}{label('T_2',485,165,100)}</>}
      </>;
      description = asymmetric
        ? t('Contoh profil cekung ke bawah dengan muka kanan lebih panas. Puncak bergeser ke kanan. Jika beda suhu muka cukup besar, titik stasioner berada di luar dinding dan maksimum terjadi pada muka kanan. Gambar tidak menentukan lokasi puncak soal.', 'This concave-down example has a hotter right face and a maximum shifted right. A sufficiently large face-temperature difference puts the stationary point outside the wall, so the maximum occurs at the right face. The sketch does not calculate the question’s peak location.')
        : symmetric
          ? t('Kondisi simetris memberi profil suhu genap dan gradien nol pada bidang tengah x = 0. Kedua muka berada pada x = −L dan x = L. Parabola ini hanya contoh untuk k tetap dan pembangkitan merata; sifat simetri berlaku lebih umum dan tidak menentukan nilai suhu soal.', 'Symmetric conditions give an even temperature profile and zero gradient at the midplane x = 0. The faces lie at x = −L and x = L. This parabola is only an example with constant k and uniform generation; symmetry applies more generally and does not determine the question’s temperatures.')
          : t('Tanda sumber menunjukkan pembangkitan kalor di seluruh volume. Pada keadaan tunak, kalor dari kedua muka menjumlahkan seluruh pembangkitan. Suhu muka menentukan posisi puncak; tanpa data batas, skema tidak menetapkan profil simetris.', 'Source marks show heat generation throughout the volume. At steady state, heat leaving both faces equals total generation. Face conditions determine the maximum; without boundary data, this sketch does not impose symmetry.');
      relation = symmetric ? String.raw`T(-x)=T(x),\qquad \left.\frac{dT}{dx}\right|_{x=0}=0` : String.raw`\frac{d^2T}{dx^2}=-\frac{\dot q_v}{k}`;
      break;
    }
    case 'composite-wall':
      picture = <>
        <rect x="140" y="105" width="160" height="180" {...solid} />
        <rect x="300" y="105" width="160" height="180" {...solid} fill={`url(#${id}-hatch)`} />
        {label('k_1',220,150,100)}{label('k_2',380,150,100)}{label('T_1',125,65,130)}{label('T_2',475,65,130)}
        {arrow(170,225,270,225)}{arrow(330,225,430,225)}{label('q',300,265,80)}
        {line(140,320,300,320)}{line(300,320,460,320)}{label('L_1',220,350,120)}{label('L_2',380,350,120)}
      </>;
      description = t('Dua lapisan memiliki luas yang sama dan kontak sempurna. Kalor melewati lapisan secara seri. Tidak ada loncatan suhu pada sambungan, tetapi gradien dapat berbeda karena konduktivitasnya berbeda.', 'Two equal-area layers meet in perfect contact. Heat passes through them in series. Temperature has no jump at the interface, but its gradients may differ because the conductivities differ.');
      relation = String.raw`R_{\rm total}=\frac{L_1}{k_1A}+\frac{L_2}{k_2A}`;
      break;
    case 'convective-wall':
      picture = <>
        <rect x="135" y="95" width="220" height="200" {...solid}/>
        {label('k',240,135,100)}{label('T(L)',355,65,150)}
        {arrow(265,205,345,205)}{arrow(365,205,515,205)}{label(String.raw`h,\;T_\infty`,470,135,235)}
        {arrow(135,340,510,340,'axis')}{label('0',135,370,60)}{label('L',355,370,60)}{label('x',545,340,60)}
      </>;
      description = t('Muka kanan berada pada x = L. Arah +x menunjuk keluar dari dinding. Kalor konduksi yang tiba di muka sama dengan kalor konveksi ke fluida yang lebih dingin.', 'The right face is at x = L, with +x pointing out of the wall. Conduction arriving at that face equals convection to the colder fluid.');
      relation = String.raw`-k\left.\frac{dT}{dx}\right|_{L}=h[T(L)-T_\infty]`;
      break;
    case 'contact':
      picture = <>
        <rect x="130" y="100" width="165" height="190" {...solid}/><rect x="305" y="100" width="165" height="190" {...solid}/>
        <rect x="295" y="100" width="10" height="190" fill={`url(#${id}-hatch)`} stroke="var(--primary)" />
        {label('T_{s,1}',230,65,160)}{label('T_{s,2}',370,65,160)}{label(String.raw`R_c^{\prime\prime}`,300,335,210)}
        {arrow(170,205,430,205)}{label(String.raw`q^{\prime\prime}`,300,250,160)}
      </>;
      description = t('Dua permukaan bersentuhan dengan tahanan kontak. Garis sempit menandai sambungan, bukan lapisan baru dengan tebal tertentu. Beda suhu kontak mengikuti fluks dan tahanan per luas.', 'Two surfaces meet with contact resistance. The narrow mark denotes their interface, not a new layer of specified thickness. The contact temperature jump follows flux and resistance per area.');
      relation = String.raw`T_{s,1}-T_{s,2}=q''R_c'',\qquad L_{\rm eq}=kR_c''`;
      break;
    case 'cylinder':
      picture = <>
        <circle cx="290" cy="200" r="125" {...solid}/><circle cx="290" cy="200" r="65" fill="var(--background)" stroke="var(--foreground)" strokeWidth="2"/>
        <circle cx="290" cy="200" r="3" fill="var(--foreground)"/>
        {arrow(290,200,330,150,'axis')}{label('r_i',305,135,120)}{arrow(290,200,415,200,'axis')}{label('r_o',350,235,120)}
        {arrow(230,135,190,95)}{arrow(365,275,420,325)}{label('q_r',455,330,130)}
        {label('k',215,250,90)}{label('L',470,105,90)}
      </>;
      description = t('Penampang tegak lurus sumbu silinder menunjukkan jari-jari dalam dan luar. Panjang L mengikuti sumbu yang keluar dari bidang gambar. Panah kalor memakai arah radial keluar sebagai acuan. Soal menentukan apakah muka luar memiliki suhu tetap atau batas konveksi.', 'The cross-section normal to the cylinder axis shows inner and outer radii. Length L follows the axis out of the drawing. Heat arrows use the outward radial reference. The question specifies a fixed face temperature or an outer convection boundary.');
      relation = String.raw`A_r=2\pi rL`;
      break;
    case 'fin':
    case 'fin-array': {
      const array = kind === 'fin-array';
      picture = <>
        <rect x="130" y="75" width="45" height="250" {...solid} fill={`url(#${id}-hatch)`}/>
        {(array ? [110,200,290] : [200]).map(y => <g key={y}><rect x="175" y={y-14} width="280" height="28" {...solid}/>{arrow(310,y-18,310,y-65)}{array ? null : arrow(355,y+18,355,y+75)}</g>)}
        {label('T_b',95,200,120)}{label(String.raw`h,\;T_\infty`,420,50,250)}
        {array ? <>{label('NA_f',480,200,160)}{label('A_b',145,355,110)}</> : <>{label(String.raw`A_c,\;P`,450,260,210)}{line(175,330,455,330)}{label('L',315,360,90)}</>}
      </>;
      description = array
        ? t('Tiga sirip mewakili susunan N sirip, bukan jumlah pada soal. Luas total mencakup permukaan sirip dan bagian alas yang tetap terbuka. Jangan menghitung tapak sirip sebagai alas yang ikut berkonveksi.', 'Three drawn fins represent an N-fin array, not a count supplied by the question. Total area includes fin surfaces and exposed base area. Fin footprints are not exposed convecting base area.')
        : t('Kalor masuk dari alas hangat dan keluar melalui permukaan sirip. Luas penampang Ac berbeda dari luas permukaan sirip Af. Syarat ujung mengikuti soal; gambar tidak menetapkan suhu ujung sama dengan suhu udara.', 'Heat enters from the warm base and leaves through the fin surface. Cross-sectional area Ac differs from fin surface area Af. Use the question’s tip condition; the drawing does not set tip temperature equal to air temperature.');
      relation = array ? String.raw`A_t=NA_f+A_b` : String.raw`m^2=\frac{hP}{kA_c}`;
      break;
    }
    case 'node': {
      const dx = data.rectangular === 1 ? 170 : 135;
      const dy = data.rectangular === 1 ? 100 : 135;
      picture = <>
        <rect data-control-volume x={300-dx/2} y={210-dy/2} width={dx} height={dy} {...solid} strokeDasharray="6 5"/>
        {line(300-dx,210,300+dx,210)}{line(300,210-dy,300,210+dy)}
        {[[300,210,'P'],[300-dx,210,'W'],[300+dx,210,'E'],[300,210-dy,'N'],[300,210+dy,'S']].map(([x,y,name]) => <g key={name}><circle cx={x} cy={y} r="5" fill="var(--primary)"/>{label(`T_${name}`,Number(x),Number(y)-29,115)}</g>)}
        {line(300,370,300+dx,370)}{label(data.rectangular === 1 ? String.raw`\Delta x` : String.raw`\Delta`,300+dx/2,393,140)}
        {line(85,210-dy,85,210)}{label(data.rectangular === 1 ? String.raw`\Delta y` : String.raw`\Delta`,65,210-dy/2,120)}
      </>;
      height=430;
      description = t('Pusat P terhubung ke empat tetangga. Garis putus-putus membatasi volume kendali pada setengah jarak ke tiap tetangga. Panjang muka konduksi dan jarak antarsimpul menjadi faktor yang berbeda saat jarak x dan y tidak sama.', 'Center node P connects to four neighbors. Dashed edges bound its control volume halfway to each neighbor. Conducting face length and node spacing give different factors when x and y spacing differ.');
      relation = data.rectangular === 1 ? String.raw`G'_{E,W}=k\frac{\Delta y}{\Delta x},\qquad G'_{N,S}=k\frac{\Delta x}{\Delta y}` : String.raw`T_P=\frac{T_W+T_E+T_N+T_S}{4}`;
      break;
    }
    case 'domain':
      picture = <>
        <rect x="150" y="100" width="300" height="200" fill="var(--surface-subtle)"/>
        {line(150,100,150,300)}{line(450,100,450,300)}{line(150,100,450,100,true)}{line(150,300,450,300,true)}
        {label(String.raw`T_{\rm left}`,80,200,150)}{label(String.raw`T_{\rm right}`,520,200,160)}
        {label('?',300,70,80)}{label('?',300,330,80)}{label('T(x,y)',300,200,230)}
        {arrow(160,370,260,370,'axis')}{label('x',300,370,70)}{arrow(105,330,105,270,'axis')}{label('y',80,275,60)}
      </>;
      description = t('Suhu muka kiri dan kanan sudah diketahui. Tanda tanya menunjukkan kondisi atas dan bawah yang masih perlu ditentukan. Garis putus-putus tidak berarti permukaan adiabatik.', 'Left and right face temperatures are known. Question marks identify the top and bottom boundary conditions still needed. Dashed lines do not mean those faces are adiabatic.');
      relation = String.raw`\frac{\partial^2T}{\partial x^2}+\frac{\partial^2T}{\partial y^2}=0`;
      break;
    case 'corner':
      picture = <>
        <path d="M130 80H450V340H130" fill="var(--surface-subtle)" stroke="var(--foreground)" strokeWidth="2"/>
        <rect data-quarter-cell x="370" y="80" width="80" height="80" fill="var(--primary)" fillOpacity="0.08" stroke="var(--primary)" strokeDasharray="6 4"/>
        {line(290,80,450,80)}{line(450,80,450,240)}
        {[[290,80,'W'],[450,80,'P'],[450,240,'S']].map(([x,y,name]) => <g key={name}><circle cx={x} cy={y} r="5" fill="var(--primary)"/></g>)}
        {label('W',290,45,70)}{label('P',480,55,70)}{label('S',495,250,70)}
        {source(410,125)}{label(String.raw`\dot q_v`,295,170,160)}
        {arrow(410,75,410,25,'convection')}{arrow(455,120,535,120,'convection')}{label(String.raw`h,\;T_\infty`,510,190,180)}
        {line(290,280,450,280)}{label(String.raw`\Delta`,370,315,110)}{label('b',200,290,80)}
      </>;
      description = t('P berada di sudut luar kanan atas. Volume kendalinya hanya seperempat sel, dengan kedalaman b. Dua sisi luar berkonveksi; sisi kiri dan bawah volume kendali menerima konduksi dari bagian benda lainnya.', 'P sits at the upper-right outer corner. Its control volume is only a quarter cell of depth b. Two outer faces convect; the control volume’s left and lower faces exchange conduction with the rest of the body.');
      relation = String.raw`V_P=\frac{b\Delta^2}{4},\qquad A_{\rm conv,each}=\frac{b\Delta}{2}`;
      break;
    case 'isotherms':
      picture = <>
        {[180,300,420].map((x,index) => <g key={x}>{line(x,105,x,300)}{label(`T_${index+1}`,x,70,110)}</g>)}
        {arrow(205,175,400,175)}{label(String.raw`\vec q\,{}^{\prime\prime}`,300,135,230)}
        {arrow(400,260,205,260,'gradient')}{label(String.raw`\nabla T`,300,300,170)}
        {label('T_1>T_2>T_3',300,355,350)}
      </>;
      description = t('Garis vertikal mewakili isoterm. Gradien suhu menunjuk ke suhu yang lebih tinggi, sedangkan kalor pada bahan isotropik mengarah sebaliknya. Kedua arah normal terhadap isoterm.', 'Vertical lines represent isotherms. The temperature gradient points toward higher temperature; heat in an isotropic material points the other way. Both directions are normal to the isotherms.');
      relation = String.raw`\vec q\,{}''=-k\nabla T`;
      break;
    case 'parallel-wall':
      picture = <>
        <rect x="170" y="95" width="260" height="105" {...solid}/><rect x="170" y="200" width="260" height="105" {...solid} fill={`url(#${id}-hatch)`}/>
        {label('T_h',95,200,100)}{label('T_c',505,200,100)}
        {arrow(200,145,400,145)}{arrow(200,255,400,255)}{label(String.raw`q_1,\;A_1`,300,110,230)}{label(String.raw`q_2,\;A_2`,300,290,230)}
        {line(170,340,430,340)}{label('L',300,370,70)}
      </>;
      description = t('Dua bagian dinding berdampingan dan menghubungkan suhu muka yang sama. Kalor melewati kedua jalur secara paralel. Model mengabaikan kalor lateral pada sambungan antara kedua bagian.', 'Two side-by-side wall sections connect the same face temperatures. Heat travels through the paths in parallel. The model neglects lateral transfer between the sections.');
      relation = String.raw`q=q_1+q_2=(T_h-T_c)\left(\frac{1}{R_1}+\frac{1}{R_2}\right)`;
      break;
    case 'lumped-curve':
      picture = <>
        {arrow(120,310,525,310,'axis')}{arrow(120,310,120,65,'axis')}
        <path data-lumped-profile d={sampledPath(0,4,s=>120+95*s,s=>310-210*lumpedDecay(s))} {...curve}/>
        {line(215,310,215,310-210/Math.E,true)}{line(120,310-210/Math.E,215,310-210/Math.E,true)}
        {label('1',85,100,65)}{label('e^{-1}',65,310-210/Math.E,110)}{label('1',215,340,60)}
        {label(String.raw`t/\tau`,475,350,180)}{label(String.raw`\theta/\theta_i`,160,40,260)}
      </>;
      description = t('Kurva memakai solusi tepat model lumped dalam bentuk tanpa satuan. Setelah satu konstanta waktu, beda suhu terhadap fluida tinggal e pangkat minus satu dari beda awal. Sumbu tidak memakai suhu Celsius mentah.', 'The curve is the exact dimensionless lumped solution. After one time constant, the temperature difference from the fluid is e to the power minus one of its initial value. The axis does not use raw Celsius temperature.');
      relation = String.raw`\theta=T-T_\infty,\qquad\frac{\theta}{\theta_i}=e^{-t/\tau}`;
      break;
    case 'semi-infinite':
      picture = <>
        <rect x="160" y="85" width="340" height="200" {...solid}/><line x1="160" y1="85" x2="160" y2="285" stroke="var(--primary)" strokeWidth="4"/>
        <path data-semi-infinite-profile d={sampledPath(0,3,s=>160+330*s/3,s=>260-145*complementaryErrorFunction(s))} {...curve}/>
        {label('T_s',100,115,100)}{label('T_i',545,260,90)}{label('T(x,t)',335,165,230)}
        {arrow(65,205,150,205)}{label(String.raw`q_s^{\prime\prime}`,85,245,160)}
        {arrow(160,330,500,330,'axis')}{label('x',540,330,60)}{label('H',485,365,70)}
      </>;
      description = t('Contoh pemanasan mendadak pada muka kiri. Profil erfc mendekati suhu awal jauh dari muka, tanpa memaksakan suhu seragam. Jarak ke muka jauh H harus cukup besar dibanding kedalaman pengaruh panas pada waktu yang ditinjau.', 'This example heats the left face suddenly. The erfc profile approaches the initial temperature away from the face without imposing a uniform body temperature. The distance H to the far face must be large relative to thermal penetration at the time studied.');
      relation = String.raw`\frac{T-T_i}{T_s-T_i}=\operatorname{erfc}\!\left(\frac{x}{2\sqrt{\alpha t}}\right)`;
      break;
    case 'boundary-layers': {
      const gradient = data.gradientOnly === 1;
      const unheated = data.unheated === 1;
      if (gradient) {
        picture = <>
          <rect x="100" y="300" width="400" height="20" {...solid}/>
          {arrow(135,300,135,65,'axis')}{label('y',105,65,70)}{arrow(135,300,510,300,'axis')}{label('T',545,300,60)}
          <path data-wall-temperature-profile d={sampledPath(0,1,s=>240+220*Math.exp(-3*s),s=>300-220*s)} {...curve}/>
          {label('T_s',460,350,100)}{label(String.raw`T_\infty`,245,45,160)}
          {arrow(385,290,385,205)}{label(String.raw`q_w^{\prime\prime}`,440,220,180)}
        </>;
        description = t('Suhu turun saat y menjauh dari dinding panas. Kurva menunjukkan bentuk profil, bukan nilai hasil hitung. Panah kalor keluar normal terhadap dinding; kemiringan suhu pada dinding menentukan fluks.', 'Temperature falls as y increases away from the hot wall. The curve shows the profile shape, not calculated values. Heat leaves normal to the wall; its wall temperature gradient determines flux.');
      } else {
        const start = unheated ? 270 : 115;
        picture = <>
          <line x1="115" y1="300" x2="520" y2="300" stroke="var(--muted-foreground)" strokeWidth="5"/>
          <line data-heated-plate x1={start} y1="300" x2="520" y2="300" stroke="var(--primary)" strokeWidth="5"/>
          <path data-velocity-layer d={sampledPath(0,1,s=>115+405*s,s=>300-145*Math.sqrt(s))} {...curve}/>
          <path data-thermal-layer d={sampledPath(0,1,s=>start+(520-start)*s,s=>300-85*Math.sqrt(s))} {...curve} strokeDasharray="7 5"/>
          {arrow(50,110,180,110,'flow')}{label(String.raw`u_\infty`,115,70,180)}{label(String.raw`T_\infty`,390,70,220)}
          {label(String.raw`\delta`,535,135,100)}{label(String.raw`\delta_T`,530,235,130)}{label('T_s',400,330,130)}
          {label('0',115,350,60)}{arrow(115,375,515,375,'axis')}{label('x',550,375,60)}
          {unheated && <>{line(start,300,start,345,true)}{label(String.raw`\xi`,start,350,80)}</>}
        </>;
        description = unheated
          ? t('Lapisan kecepatan mulai di ujung depan x = 0. Lapisan suhu baru mulai pada x = ξ, tempat pemanasan dimulai. Tinggi kedua kurva hanya menunjukkan pertumbuhannya; urutan ketebalan setempat tetap bergantung pada sifat fluida.', 'The velocity layer starts at the leading edge x = 0. The thermal layer begins only at x = ξ, where heating starts. Curve heights illustrate growth; the local thickness ordering still depends on fluid properties.')
          : t('Contoh pelat laminar dengan Pr jauh lebih besar dari satu. Pada kasus ini, lapisan suhu lebih tipis daripada lapisan kecepatan. Garis penuh menandai lapisan kecepatan dan garis putus-putus menandai lapisan suhu; gambar bukan solusi numerik lapisan batas.', 'This example shows a laminar plate with Pr much greater than one. In that case the thermal layer is thinner than the velocity layer. The solid line marks velocity-layer thickness and the dashed line marks thermal-layer thickness; this is not a numerical boundary-layer solution.');
      }
      relation = gradient ? String.raw`q_w''=-k_f\left.\frac{\partial T}{\partial y}\right|_w=h(T_s-T_\infty)` : undefined;
      break;
    }
    case 'local-average': {
      const segment = data.segment === 1;
      const end = segment ? 4 : 1;
      const x = (s: number) => 120+390*s/end;
      const y = (s: number) => 300-60*localCoefficientShape(s);
      const path = sampledPath(0.1,end,x,y);
      picture = <>
        {arrow(120,300,530,300,'axis')}{arrow(120,300,120,55,'axis')}{label('h_x',95,50,120)}{label('x',555,300,60)}
        {segment && <path data-segment-integral d={`${sampledPath(1,4,x,y)} L${x(4)} 300 L${x(1)} 300Z`} fill="var(--primary)" fillOpacity="0.12"/>}
        <path data-local-coefficient d={path} {...curve}/>
        {label('0',120,335,60)}{label('L',x(1),335,60)}
        {segment ? <>{label('4L',x(4),335,100)}{line(x(1),355,x(4),355)}{label('3L',350,385,100)}</> : <>{line(120,180,510,180,true)}{label(String.raw`\bar h_{0,L}`,420,150,180)}</>}
      </>;
      description = segment
        ? t('Kurva mengikuti hukum lokal yang sama sepanjang pelat. Daerah berwarna hanya mencakup L sampai 4L, sehingga panjang pembagi rata-rata adalah 3L. Kurva ideal naik tanpa batas saat mendekati x = 0; bagian itu tidak digambar sebagai nilai hingga.', 'The curve follows the same local law along the plate. The shaded region covers only L to 4L, so its averaging length is 3L. The ideal curve diverges near x = 0; that part is not drawn as a finite value.')
        : t('Koefisien lokal menurun menurut x pangkat minus setengah. Garis putus-putus menunjukkan rata-rata dari ujung depan sampai L. Kurva dekat x = 0 bersifat singular pada model ideal dan tidak digambar sebagai nilai hingga.', 'The local coefficient falls with x to the power minus one-half. The dashed line shows its average from the leading edge to L. The ideal model is singular near x = 0; that region is not drawn as a finite value.');
      relation = segment ? String.raw`\bar h_{L,4L}=\frac{1}{3L}\int_L^{4L}Cx^{-1/2}\,dx` : String.raw`\bar h_{0,L}=\frac{1}{L}\int_0^L Cx^{-1/2}\,dx=2h_L`;
      break;
    }
    case 'crossflow-cylinder':
    case 'crossflow-sphere': {
      const sphere = kind === 'crossflow-sphere';
      picture = <>
        <circle cx="320" cy="205" r="95" {...solid}/>
        {sphere && <ellipse cx="320" cy="205" rx="35" ry="95" fill="none" stroke="var(--muted-foreground)" strokeDasharray="5 4"/>}
        {arrow(55,205,210,205,'flow')}{label(String.raw`u_\infty`,120,160,190)}
        <path d="M95 110C205 110 205 70 320 70S430 110 540 110M95 300C205 300 205 340 320 340S430 300 540 300" fill="none" stroke="var(--muted-foreground)" strokeWidth="1.5"/>
        {line(225,205,415,205,true)}{label('D',320,230,80)}
        {sphere ? <>{label(String.raw`T_\infty,\;\mu_\infty`,180,45,300)}{label(String.raw`T_s,\;\mu_s`,435,355,260)}</> : <>{label('T_s',320,155,110)}{label(String.raw`\theta`,215,140,90)}{line(320,205,255,140,true)}</>}
      </>;
      description = sphere
        ? t('Aliran luar melewati bola. Suhu fluida jauh dari bola menjadi acuan sifat aliran, sedangkan koreksi viskositas permukaan memakai suhu muka. Ikuti aturan suhu sifat pada korelasi yang dipilih.', 'External flow passes a sphere. Free-stream temperature supplies the stated bulk-fluid properties, while the surface viscosity correction uses surface temperature. Follow the selected correlation’s property-temperature rules.')
        : t('Penampang silinder panjang menunjukkan aliran melintang. Titik depan menghadap aliran datang; kondisi lapisan batas berubah sepanjang sudut. Garis aliran hanya skema dan tidak menetapkan sudut pisah atau koefisien konveksi.', 'A long cylinder’s cross-section shows crossflow. Its front faces the incoming flow; boundary-layer conditions vary around the angle. Streamlines are schematic and specify neither a separation angle nor a convection coefficient.');
      break;
    }
    case 'tube-bank':
      picture = <>
        {[230,350,470].flatMap((x,index) => [135,265].map(y => <circle key={`${x}:${y}`} cx={x} cy={y+(index===1?65:0)} r="31" {...solid}/>))}
        {arrow(45,200,160,200,'flow')}{label(String.raw`u_\infty`,100,155,170)}
        {arrow(200,200,275,200,'flow')}{label(String.raw`u_{\max}`,240,225,150)}
        {line(540,135,540,265)}{label('S_T',545,310,100)}
        {line(230,365,350,365)}{label('S_L',290,395,130)}{label('D',230,90,90)}
      </>;
      height=430;
      description = t('Contoh susunan selang-seling memperlihatkan celah antara tabung. Aliran mempercepat saat luas lintasan berkurang. Kecepatan maksimum mengikuti celah terkecil dan susunan yang sebenarnya, bukan otomatis sama dengan kecepatan datang.', 'This staggered example shows gaps between tubes. Flow accelerates where its passage area decreases. Maximum velocity follows the actual minimum gap and arrangement; it is not automatically the approach velocity.');
      break;
    case 'pipe-profile':
      picture = <>
        <circle cx="260" cy="205" r="125" {...solid}/>
        <circle data-flow-annulus cx="260" cy="205" r="67" fill="none" stroke="var(--primary)" strokeWidth="18" strokeOpacity="0.18"/>
        {arrow(260,205,380,205,'axis')}{label('r',325,235,90)}
        {line(305,155,400,120)}{label(String.raw`u(r),\;T(r)`,455,95,270)}
        {line(310,260,420,285)}{label('dA',475,285,100)}{label('A',260,355,90)}
      </>;
      description = t('Penampang pipa memuat elemen luas dA. Suhu dan kecepatan setempat ikut menentukan energi yang dibawa elemen tersebut. Skema tidak mengasumsikan profil kecepatan parabola atau profil suhu tertentu.', 'The pipe cross-section contains an area element dA. Its local temperature and velocity determine the energy it carries. The sketch assumes neither a parabolic velocity profile nor a particular temperature profile.');
      relation = String.raw`T_m=\frac{\int_A uT\,dA}{\int_A u\,dA}\quad(\rho,c_p\ \mathrm{constant})`;
      break;
    case 'flow-balance':
      picture = <>
        <rect x="190" y="100" width="220" height="210" {...solid} strokeDasharray="7 5"/>
        {arrow(55,215,180,215,'mass')}{arrow(420,215,545,215,'mass')}
        {label(String.raw`\dot m_i,\;h_i`,110,160,210)}{label(String.raw`\dot m_o,\;h_o`,490,160,210)}
        {arrow(300,30,300,90)}{label(String.raw`\dot Q`,365,55,110)}
        {label('m_{CV}',300,175,170)}{label('E_{CV}',300,250,170)}
      </>;
      description = t('Massa dan energi dapat melewati batas volume kendali. Pada keadaan transien, massa yang tersimpan dapat berubah. Pada keadaan tunak, laju penyimpanan nol, tetapi aliran massa dan kalor tetap dapat berlangsung.', 'Mass and energy can cross the control-volume boundary. Stored mass may change during a transient. At steady state, storage rates vanish, while mass flow and heat transfer can continue.');
      relation = String.raw`\frac{dm_{CV}}{dt}=\sum\dot m_i-\sum\dot m_o`;
      break;
    case 'generating-sphere':
      picture = <>
        <circle cx="285" cy="205" r="115" {...solid}/>
        <ellipse cx="285" cy="205" rx="40" ry="115" fill="none" stroke="var(--muted-foreground)" strokeDasharray="5 4"/>
        {source(245,160)}{source(315,160)}{source(245,245)}{source(315,245)}
        {label(String.raw`\dot q_v,\;k`,285,55,230)}{label('T_s',390,110,130)}
        {arrow(285,205,395,205,'axis')}{label('r',340,230,70)}{label('R',385,270,70)}
        {arrow(165,205,80,205)}{arrow(405,205,505,205)}{arrow(285,325,285,375)}
        {label(String.raw`h,\;T_\infty`,480,325,230)}
      </>;
      description = t('Bola membangkitkan kalor di seluruh volume. Koordinat r berawal di pusat dan muka berada pada r = R. Kalor mengalir radial keluar menuju fluida melalui konveksi dengan h dan suhu jauh T∞.', 'The sphere generates heat throughout its volume. Coordinate r starts at the center and the surface is at r = R. Heat travels radially outward and leaves by convection to a fluid with coefficient h and far-field temperature T∞.');
      relation = String.raw`q(R)=\dot q_v\frac{4\pi R^3}{3}=h(4\pi R^2)(T_s-T_\infty)`;
      break;
    default:
      return <p role="status" className="text-sm text-muted-foreground">{t('Skema untuk model ini belum tersedia.', 'A schematic for this model is not available yet.')}</p>;
  }

  return <div ref={container} className="min-w-0 space-y-3">
    <svg data-up12-diagram={kind} role="img" aria-label={description} viewBox={`0 0 600 ${height}`} className="block w-full overflow-visible" style={{ minHeight: 180 }}>
      <title>{description}</title>
      <defs>
        <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="var(--primary)"/></marker>
        <pattern id={`${id}-hatch`} width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="var(--surface-subtle)"/><path d="M-2 9L9-2M7 11L11 7" stroke="var(--muted-foreground)" strokeWidth="1.2"/></pattern>
      </defs>
      {picture}
    </svg>
    {relation && <div className="min-w-0 overflow-x-auto text-center text-sm"><MathExpression latex={relation} display/></div>}
    <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
  </div>;
}
