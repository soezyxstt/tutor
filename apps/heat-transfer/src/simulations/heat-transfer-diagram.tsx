import * as React from 'react';
import { MathMarkdown, SvgMathLabel, useLanguage } from '@tutor/core';
import type { SimulationRendererProps } from '@tutor/core';
import { normalizedDiffusionProfile } from './diagram-models';

/** Source schematics stay visible without playback. Symbols match the accompanying balances. */
export default function HeatTransferDiagram({ spec }: SimulationRendererProps) {
  const { t } = useLanguage();
  const data = spec?.data ?? {};
  const model = String(data.model ?? 'conduction');
  const variant = String(data.variant ?? '');
  const initial = Number(data.Ti ?? data.initialC ?? NaN);
  const ambient = Number(data.Tinf ?? data.ambientC ?? NaN);
  const cooling = Number.isFinite(initial) && Number.isFinite(ambient) ? initial > ambient : data.mode === 'cooling';
  const equilibrium = Number.isFinite(initial) && initial === ambient;
  const sphere = model === 'solid3d' && data.shape === 'sphere';
  const frame = React.useRef<HTMLDivElement>(null);
  const [width, setWidth] = React.useState(600);
  const marker = React.useId().replace(/:/g, '');
  React.useEffect(() => {
    if (!frame.current) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);
  const font = Math.min(26, Math.max(15, 14 * 600 / Math.max(width, 290)));
  const label = (latex: string, x: number, y: number, w = 170) => <SvgMathLabel key={`${latex}-${x}-${y}`} latex={latex} x={x} y={y} anchor="middle" fontSize={font} width={w} height={48} />;
  const arrow = (x1: number, y1: number, x2: number, y2: number, color = 'var(--primary)') =>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="2.5" markerEnd={`url(#${marker})`} />;
  const line = (x1: number, y1: number, x2: number, y2: number) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--foreground)" strokeWidth="1.8" />;
  const surface = { fill: 'var(--surface-subtle, var(--muted))', stroke: 'var(--foreground)', strokeWidth: 2 };
  const is = (...names: string[]) => names.includes(model);
  let picture: React.ReactNode;
  let description: string;

  if (is('wire3d', 'radiation-network', 'radiation-shield')) {
    const radiation = model !== 'wire3d';
    picture = <>
      <circle cx="270" cy="140" r="95" {...surface} /><circle cx="270" cy="140" r="52" fill="var(--background)" stroke="var(--foreground)" strokeWidth="2" />
      {line(270, 140, 320, 140)}{label(radiation ? 'D_1/2' : 'r_i', 285, 111, 130)}
      {arrow(325, 140, radiation ? 361 : 430, 140)}{label(radiation ? "q'_{rad}" : 'q', 407, 105)}
      {label(radiation ? String.raw`T_1,\;\varepsilon_1` : String.raw`\dot q_v,\;k_w`, 265, 174, 200)}
      {label(radiation ? String.raw`T_2,\;\varepsilon_2` : 'k_p', 269, radiation ? 24 : 53, 220)}
      {label(radiation ? 'D_2' : 'r_o', 370, 220)}
      {label(radiation ? 'F_{12}=1' : String.raw`h,\;T_\infty`, 470, 183, 210)}
    </>;
    description = radiation ? t('Dua silinder panjang sepusat. Kalor radiasi mengalir dari permukaan 1 yang lebih panas ke permukaan 2.', 'Two long concentric cylinders. Radiation flows from hotter surface 1 to surface 2.') : t('Penampang kawat dan insulasi. Kalor terbentuk di logam lalu mengalir melalui plastik menuju udara.', 'Wire and insulation cross-section. Heat generated in the metal crosses the plastic into the air.');
  } else if (model === 'lumped' && data.shape === 'wall') {
    picture = <>
      <rect x="225" y="70" width="150" height="160" {...surface}/>
      {label('T(t)',300,150)}{label(String.raw`h,\;T_\infty`,470,78,220)}
      {!equilibrium && <>{arrow(cooling ? 215 : 135,150,cooling ? 135 : 215,150)}{arrow(cooling ? 385 : 465,150,cooling ? 465 : 385,150)}</>}
      {label('L_c=V/A_s',300,275,230)}
    </>;
    description = t('Dinding bertukar kalor melalui permukaannya. Model lumped memakai suhu dinding seragam setelah syarat Biot terpenuhi.', 'A wall exchanges heat through its surfaces. The lumped model uses a uniform wall temperature after the Biot condition is met.');
  } else if (is('sphere3d', 'lumped') || sphere) {
    const lumped = model === 'lumped' || sphere;
    picture = <>
      <circle cx="290" cy="145" r="80" {...surface} /><circle cx="290" cy="145" r="44" fill="none" stroke="var(--muted-foreground)" strokeDasharray="6 6" />
      {line(290,145,370,145)}{label('R',335,119,90)}
      {label(lumped ? 'T(t)' : String.raw`\dot q_v,\;k`,285,175,190)}
      {lumped ? <>{!equilibrium && <>{arrow(cooling ? 205 : 150,145,cooling ? 150 : 205,145)}{arrow(cooling ? 375 : 425,145,cooling ? 425 : 375,145)}</>}{label(String.raw`h,\;T_\infty`,470,90,210)}</> : <>{arrow(380,145,460,145)}{label('T_s',393,210)}{label('q(r)',460,104)}</>}
      {label(lumped ? 'L_c=R/3' : 'r=0',290,255,220)}
    </>;
    description = lumped ? t('Bola bertukar kalor dengan udara. Model lumped memakai satu suhu setelah syarat Biot terpenuhi.', 'A sphere exchanges heat with air. The lumped model uses one temperature after the Biot condition is met.') : t('Bola membangkitkan kalor seragam. Radius berawal di pusat dan kalor mengalir ke luar.', 'A sphere generates heat uniformly. Radius starts at the center and heat flows outward.');
  } else if (is('casing3d', 'buried-pipe')) {
    const buried = model === 'buried-pipe';
    picture = <>
      <rect x="130" y="52" width="340" height="195" {...surface} />
      <circle cx="300" cy="150" r="48" fill="var(--background)" stroke="var(--foreground)" strokeWidth="2" />
      {arrow(300,94,300,60)}{arrow(354,150,460,150)}
      {label(String.raw`T_i,\;D`,300,164,180)}{label('k',195,175)}
      {label(buried ? 'T_g' : String.raw`h,\;T_\infty`,300,26,220)}
      {line(130,266,470,266)}{label(buried ? 'z' : 'w',300,286)}
      {buried && <path d="M135 52L145 42M165 52L175 42M195 52L205 42M225 52L235 42M255 52L265 42M285 52L295 42M315 52L325 42M345 52L355 42M375 52L385 42M405 52L415 42M435 52L445 42" stroke="var(--muted-foreground)" />}
    </>;
    description = buried ? t('Pipa berada di bawah permukaan tanah. Kedalaman z pada soal mengacu ke pusat pipa; faktor bentuk menghubungkan pipa dengan permukaan.', 'The pipe lies below the ground surface. Source depth z refers to the pipe center; the shape factor links the pipe and the ground surface.') : t('Pipa bulat berada di selubung persegi. Konduksi menyebar dua arah sebelum kalor keluar melalui permukaan selubung.', 'A round pipe sits inside a square casing. Conduction spreads in two directions before heat leaves the casing.');
    if (buried) picture = <>
      <rect x="130" y="65" width="340" height="190" {...surface} />{line(110,65,490,65)}
      <circle cx="300" cy="170" r="42" fill="var(--background)" stroke="var(--foreground)" strokeWidth="2" />
      {line(170,65,170,170)}{line(163,65,177,65)}{line(163,170,177,170)}{label('z',142,120,70)}
      {arrow(300,121,300,72)}{label('T_g',415,38)}{label(String.raw`T_p,\;D`,300,184,210)}{label('k_{soil}',430,192)}
    </>;
  } else if (is('solid3d', 'transient')) {
    picture = <>
      <path d="M185 110L370 110L430 65L245 65Z" {...surface}/><path d="M370 110L430 65L430 207L370 252Z" {...surface}/><rect x="185" y="110" width="185" height="142" {...surface}/>
      {label('T_i',280,180)}{label(String.raw`h,\;T_\infty`,465,35,220)}
      {!equilibrium && <>{arrow(275,cooling ? 61 : 35,275,cooling ? 35 : 61)}{arrow(cooling ? 180 : 100,180,cooling ? 100 : 180,180)}{arrow(cooling ? 437 : 505,160,cooling ? 505 : 437,160)}</>}
      {label('2L_x',277,280,150)}{label('2L_y',135,230,150)}{label('2L_z',433,251,150)}
    </>;
    description = t('Balok bertukar kalor melalui permukaannya. Analisis memakai setengah ukuran pada tiap arah untuk solusi dinding simetris.', 'A block exchanges heat through its surfaces. The symmetric wall solutions use half the dimension in each direction.');
  } else if (is('internal-flow', 'annulus3d')) {
    const annulus = model === 'annulus3d';
    picture = <>
      <rect x="135" y="78" width="335" height="135" {...surface}/>
      {annulus && <rect x="135" y="126" width="335" height="38" fill="var(--background)" stroke="var(--foreground)" strokeWidth="2"/>}
      {arrow(80,annulus?102:145,225,annulus?102:145)}{arrow(360,annulus?189:145,520,annulus?189:145)}
      {label('T_{m,i}',93,240,150)}{label('T_{m,o}',500,240,160)}{label('T_s',300,48)}
      {arrow(300,65,300,110)}{label('q',340,96,70)}{line(135,275,470,275)}{label('L',300,296)}
      {annulus && label(String.raw`D_i,\;D_o`,300,145,230)}
    </>;
    description = annulus ? t('Fluida mengalir di celah anulus. Kalor berasal dari pipa dalam; perimeter panas berbeda dari perimeter basah.', 'Fluid flows through the annular gap. Heat comes from the inner tube; heated and wetted perimeters differ.') : t('Aliran di pipa menerima kalor dari dinding. Suhu curah berubah dari masuk ke keluar.', 'Pipe flow receives heat from the wall. Bulk temperature changes between inlet and outlet.');
    if (annulus) picture = <>
      <rect x="135" y="78" width="335" height="135" {...surface}/><rect x="135" y="126" width="335" height="38" fill="var(--background)" stroke="var(--foreground)" strokeWidth="2"/>
      {arrow(80,102,230,102)}{arrow(365,189,520,189)}{arrow(300,126,300,91)}{arrow(300,164,300,201)}
      {label('T_s',300,146)}{label('T_{m,i}',90,245,160)}{label('T_{m,o}',505,245,170)}{label(String.raw`D_i,\;D_o`,300,48,220)}{line(135,275,470,275)}{label('L',300,296)}
    </>;
  } else if (is('natural', 'natural-convection', 'convection')) {
    const horizontal = variant === 'horizontal' || model === 'convection';
    picture = horizontal ? <>
      <rect x="160" y="168" width="285" height="12" {...surface}/>{label('T_s',300,202)}{label(String.raw`T_\infty`,470,61,170)}
      {model === 'convection' ? <>{arrow(70,90,155,90)}{label(String.raw`u_\infty`,95,57)}<path d="M160 168Q290 85 445 70" fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray="6 4"/>{label('x',465,206)}</> : <>{arrow(210,155,210,80)}{arrow(300,155,300,80)}{arrow(390,155,390,80)}{arrow(210,190,210,240)}{arrow(390,190,390,240)}{label('A/P',300,268)}</>}
    </> : <>
      <rect x="245" y="55" width="15" height="195" {...surface}/>{label('T_s',200,150,100)}{label(String.raw`T_\infty`,460,150,180)}
      <path d="M267 245Q335 180 340 55" fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray="6 4"/>{arrow(295,215,295,80)}{arrow(265,175,370,175)}{label('q',366,201,80)}
      {line(150,55,150,250)}{label('L',112,150,80)}
    </>;
    description = model === 'convection' ? t('Aliran paksa melewati pelat. Lapisan termal tumbuh sepanjang x pada bagian yang memiliki beda suhu.', 'Forced flow passes over a plate. The thermal layer grows along x over the heated portion.') : horizontal ? t('Pelat horizontal panas memiliki sisi atas dan bawah dengan arah aliran apung berbeda. Gunakan luas dan perimeter sesuai korelasi.', 'A hot horizontal plate has different buoyancy behavior on its upper and lower faces. Use the correlation’s area and perimeter.') : t('Pelat vertikal panas menghangatkan fluida di dekatnya. Fluida naik, dan kalor bergerak dari pelat menuju fluida.', 'A hot vertical plate warms nearby fluid. Fluid rises while heat moves from the plate into the fluid.');
  } else if (is('boiling', 'boiling-property')) {
    picture = <>
      <path d="M130 65L130 225L470 225L470 65" fill="var(--surface-subtle, var(--muted))" stroke="var(--foreground)" strokeWidth="2"/>
      <path d="M130 95Q165 85 200 95T270 95T340 95T410 95T470 95" fill="none" stroke="var(--primary)" strokeWidth="2"/>
      <rect x="205" y="202" width="190" height="12" {...surface}/>
      {[235,275,320,365].map((x,i)=><circle key={x} cx={x} cy={165-i%2*30} r={8+i%2*3} fill="var(--background)" stroke="var(--primary)" strokeWidth="2"/>)}
      {arrow(300,275,300,220)}{label('q',360,266)}{label('T_{sat}',385,60,170)}{label('T_s',300,190)}{label('A',165,230,80)}
    </>;
    description = t('Kalor masuk melalui permukaan pemanas. Superheat memakai suhu permukaan dikurangi suhu jenuh pada tekanan kerja.', 'Heat enters through the heater surface. Superheat is surface temperature minus saturation temperature at operating pressure.');
  } else if (is('condensation')) {
    const tubes = variant === 'tube-bank';
    picture = tubes ? <>
      {[0,1,2,3,4,5].map(i=><circle key={i} cx="290" cy={45+i*41} r="15" {...surface}/>)}
      {arrow(340,45,340,263)}{label('T_{sat}',445,80,190)}{label('T_s',208,170,110)}{label(String.raw`N,\;D,\;L`,435,220,220)}
    </> : <>
      <rect x="245" y="55" width="15" height="200" {...surface}/><path d="M260 55Q280 140 302 255L260 255Z" fill="var(--muted)" stroke="var(--primary)"/>
      {arrow(284,90,284,235)}{arrow(410,150,312,150)}{label('T_{sat}',430,102,180)}{label('T_s',197,170,100)}{label('L',180,74)}{label(String.raw`\delta_L`,322,275,160)}
    </>;
    description = tubes ? t('Kondensat dari pipa atas turun ke pipa bawah dalam kolom. Koreksi jumlah pipa mengikuti susunan pada soal.', 'Condensate from upper tubes drains onto lower tubes in a column. The tube-count correction follows the stated arrangement.') : t('Uap mengembun pada pelat dingin. Film cair mengalir ke bawah dan menebal sepanjang pelat.', 'Vapor condenses on a cold plate. The liquid film drains downward and thickens along the plate.');
  } else if (is('exchanger', 'heat-exchanger', 'condenser')) {
    const condenser = model === 'condenser';
    picture = <>
      <rect x="150" y="83" width="300" height="126" rx="12" {...surface}/>{line(160,146,440,146)}
      {arrow(80,113,240,113)}{arrow(360,113,520,113)}{arrow(520,179,360,179)}{arrow(240,179,80,179)}
      {label(condenser ? 'T_{sat}' : 'T_{h,i}',93,62,170)}{label(condenser ? 'T_{sat}' : 'T_{h,o}',505,62,170)}
      {label('T_{c,o}',93,242,170)}{label('T_{c,i}',505,242,170)}{arrow(300,119,300,171)}{label('q',345,144,70)}
      {label(String.raw`U,\;A`,300,269,180)}
    </>;
    description = condenser ? t('Satu aliran mengembun pada suhu jenuh. Aliran pendingin naik suhunya; neraca memakai kalor laten pada sisi kondensasi.', 'One stream condenses at saturation temperature. The coolant warms; the condensing-side balance uses latent heat.') : t('Penukar kalor berlawanan arah. Suhu masuk dingin berada di ujung yang sama dengan suhu keluar panas.', 'A counterflow heat exchanger. The cold inlet is at the same end as the hot outlet.');
  } else if (is('enclosure3d', 'radiation-enclosure')) {
    const original = model === 'enclosure3d';
    picture = <>
      <path d="M160 70L460 70M160 230L460 230" stroke="var(--foreground)" strokeWidth="7"/>
      <line x1="160" y1="70" x2="160" y2="230" stroke="var(--primary)" strokeWidth="8"/><line x1="460" y1="70" x2="460" y2="230" stroke="var(--muted-foreground)" strokeWidth="2" strokeDasharray="7 6"/>
      {arrow(180,150,445,150)}{arrow(190,128,300,80)}{arrow(310,83,438,129)}
      {label(String.raw`A_1,\;T_1`,91,151,170)}{label(original ? 'A_3' : String.raw`A_2,\;T_2`,516,200,160)}
      {label(original ? String.raw`A_2,\;J_2` : String.raw`A_w,\;J_w`,310,38,220)}{label(original ? 'F_{13}' : 'F_{12}',313,175,160)}
      {label(String.raw`\varepsilon_1`,160,270,160)}
    </>;
    description = t('Sumber berada di kiri dan bukaan di kanan. Dinding menerima, memantulkan, serta memancarkan radiasi sesuai neraca yang ditetapkan.', 'The source is on the left and the opening on the right. Walls receive, reflect, and emit radiation according to their specified balance.');
  } else if (is('mass-film', 'diffusion-reaction')) {
    picture = <>
      <rect x="190" y="70" width="240" height="170" fill="var(--surface-subtle, var(--muted))" stroke="var(--border)"/><rect x="430" y="70" width="35" height="170" {...surface}/>
      <path d="M190 85L430 185" stroke="var(--primary)" strokeWidth="3" fill="none"/>
      {arrow(230,216,390,216)}{label(String.raw`N_A^{\prime\prime}`,300,246,220)}
      {label('C_{A,b}',139,81,160)}{label('C_{A,s}',490,170,160)}{label('k_s',500,230,110)}
      {line(190,45,430,45)}{label(String.raw`\delta,\;D_{AB}`,310,22,260)}
    </>;
    description = t('Zat berdifusi dari gas curah di kiri menuju permukaan reaktif di kanan. Fluks difusi sama dengan konsumsi permukaan saat tunak.', 'Species diffuse from the bulk gas on the left to the reacting surface on the right. At steady state, diffusion flux equals surface consumption.');
  } else if (is('mass-diffusion', 'diffusion-transient')) {
    const profile = normalizedDiffusionProfile().map(({ eta, fraction }, index) => `${index ? 'L' : 'M'}${190 + 310 * eta / 3} ${210 - 125 * fraction}`).join(' ');
    picture = <>
      <rect x="190" y="70" width="320" height="170" {...surface}/><line x1="190" y1="65" x2="190" y2="245" stroke="var(--primary)" strokeWidth="5"/>
      <line x1="190" y1="210" x2="510" y2="210" stroke="var(--muted-foreground)" strokeDasharray="5 5"/>
      <path data-diffusion-profile d={profile} fill="none" stroke="var(--primary)" strokeWidth="3"/>
      {label('w_s',139,80,100)}{label('w_i',554,210,85)}{label('w(x,t)',352,130,210)}
      {arrow(195,280,420,280)}{label('x',448,279,80)}{label('D_{AB}',315,38,170)}
    </>;
    description = t('Permukaan kiri memiliki kadar tetap. Profil kadar mendekati nilai awal di dalam benda; x mengukur kedalaman dari permukaan.', 'The left surface has fixed content. The content profile approaches its initial value deeper in the body; x measures depth from the surface.');
  } else if (is('radiation')) {
    picture = <>
      <rect x="160" y="70" width="25" height="160" {...surface}/>{arrow(200,100,400,65)}{arrow(200,150,440,150)}{arrow(200,200,400,235)}
      {label(String.raw`T_s,\;\varepsilon`,130,270,230)}{label(String.raw`E=\varepsilon\sigma T_s^4`,370,105,310)}{label('G',450,208,90)}{arrow(475,235,215,215)}
    </>;
    description = t('Permukaan memancarkan energi dan menerima iradiasi lingkungan. Kalor bersih harus menghitung kedua arah.', 'The surface emits energy and receives irradiation from its surroundings. Net heat accounts for both directions.');
  } else {
    picture = <>
      <rect x="235" y="65" width="130" height="165" {...surface}/>{arrow(90,147,220,147)}{arrow(380,147,510,147)}
      {label('T_1',140,101)}{label('T_2',460,101)}{label('q',460,183)}{label(String.raw`k,\;A`,300,145,180)}
      {line(235,258,365,258)}{label('L',300,282)}
    </>;
    description = t('Dinding menghubungkan dua sisi bersuhu berbeda. Pada keadaan tunak tanpa pembangkitan, laju kalor masuk sama dengan laju kalor keluar.', 'A wall connects two sides at different temperatures. At steady state without generation, incoming and outgoing heat rates are equal.');
  }
  return <div ref={frame} className="min-w-0 space-y-2">
    <svg role="img" aria-label={description} viewBox="0 0 600 315" className="block w-full overflow-visible" style={{ minHeight: 180 }}>
      <title>{description}</title><defs><marker id={marker} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="var(--primary)"/></marker></defs>
      {picture}
    </svg>
    {is('radiation-network', 'radiation-shield', 'wire3d') && <div className="border-t border-border pt-2">
      <svg role="img" aria-label={t('Rangkaian tahanan seri', 'Series resistance network')} viewBox="0 0 600 135" className="block w-full">
        {line(50,65,550,65)}
        {(model === 'wire3d' ? [225,400] : [150,300,450]).map((x,index) => <g key={x}>
          <rect x={x-32} y="54" width="64" height="22" fill="var(--background)" stroke="var(--foreground)" strokeWidth="2"/>
          {label(model === 'wire3d' ? (index === 0 ? 'R_p' : 'R_h') : (index === 0 ? 'R_{s1}' : index === 1 ? 'R_{12}' : 'R_{s2}'),x,30,130)}
        </g>)}
        {model === 'wire3d' ? <>{label('T_i',70,106,120)}{label('T_o',312,106,120)}{label(String.raw`T_\infty`,535,106,130)}</> : <>
          {label('E_{b1}',53,106,110)}{label('J_1',225,106,110)}{label('J_2',375,106,110)}{label('E_{b2}',548,106,110)}
        </>}
      </svg>
      <MathMarkdown className="text-sm" content={model === 'wire3d'
        ? String.raw`$$R_p=\frac{\ln(r_o/r_i)}{2\pi k_pL},\qquad R_h=\frac{1}{h\,2\pi r_oL}$$`
        : String.raw`$$R_{si}=\frac{1-\varepsilon_i}{A_i\varepsilon_i},\qquad R_{12}=\frac{1}{A_1F_{12}}$$`} />
    </div>}
    <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
  </div>;
}
