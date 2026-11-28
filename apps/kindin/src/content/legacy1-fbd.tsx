import { useId } from 'react';
import { SvgMathLabel, useLanguage } from '@tutor/core';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@tutor/ui';

type Point = readonly [number, number];
type Link = readonly [number, Point[], Point];
type Eq = readonly [string, number, number, number, number];
type Device = {
  links: Link[];
  pins: Point[];
  prismatic: { point: Point; angle: number };
  fixed: Point[];
  freeBodies: { id: number; forces: Eq[]; torque?: string }[];
};

const lift: Device = {
  links: [
    [2, [[82, 63], [158, 63]], [120, 44]],
    [3, [[82, 63], [113, 159]], [83, 110]],
    [4, [[158, 63], [192, 159], [146, 119], [158, 63]], [179, 107]],
    [5, [[146, 119], [219, 94]], [177, 84]],
    [6, [[215, 95], [277, 74]], [248, 61]],
  ],
  pins: [[82, 63], [158, 63], [113, 159], [192, 159], [146, 119], [277, 74]],
  fixed: [[113, 159], [192, 159], [277, 74]],
  prismatic: { point: [218, 94], angle: -19 },
  freeBodies: [
    { id: 2, forces: [['\u005c\u005cmathbf R_{32}', 40, 55, 22, 37], ['\u005c\u005cmathbf R_{42}', 121, 55, 144, 31], ['W_2', 80, 56, 80, 89]] },
    { id: 3, forces: [['-\u005c\u005cmathbf R_{32}', 40, 55, 58, 73], ['\u005c\u005cmathbf R_{13}', 121, 55, 144, 31], ['W_3', 80, 56, 80, 89]] },
    { id: 4, forces: [['-\u005c\u005cmathbf R_{42}', 118, 40, 95, 64], ['\u005c\u005cmathbf R_{14}', 43, 68, 21, 87], ['\u005c\u005cmathbf R_{54}', 68, 33, 38, 22], ['W_4', 81, 50, 81, 94]] },
    { id: 5, forces: [['-\u005c\u005cmathbf R_{54}', 40, 55, 70, 66], ['\u005c\u005cmathbf R_{65}', 121, 55, 144, 31], ['W_5', 80, 56, 80, 89]], torque: 'M_{65}' },
    { id: 6, forces: [['-\u005c\u005cmathbf R_{65}', 40, 55, 17, 79], ['\u005c\u005cmathbf R_{16}', 121, 55, 144, 31], ['W_6', 80, 56, 80, 89]], torque: '-M_{65}' },
  ],
};
const tester: Device = {
  links: [
    [2, [[174, 204], [124, 187]], [143, 211]],
    [3, [[124, 187], [137, 129]], [107, 151]],
    [4, [[137, 129], [137, 85]], [111, 101]],
    [5, [[137, 85], [103, 52], [171, 67], [137, 85]], [158, 90]],
    [6, [[103, 52], [142, 21]], [104, 30]],
  ],
  pins: [[174, 204], [124, 187], [137, 129], [137, 85], [103, 52], [142, 21]],
  fixed: [[174, 204], [142, 21]],
  prismatic: { point: [137, 107], angle: 90 },
  freeBodies: [
    { id: 2, forces: [['\u005c\u005cmathbf R_{12}', 40, 55, 17, 30], ['\u005c\u005cmathbf R_{32}', 121, 55, 145, 34], ['W_2', 80, 56, 80, 89]], torque: 'M_{\u005c\u005cmathrm{in}}' },
    { id: 3, forces: [['-\u005c\u005cmathbf R_{32}', 40, 55, 16, 76], ['\u005c\u005cmathbf R_{43}', 121, 55, 145, 33], ['W_3', 80, 56, 80, 89]] },
    { id: 4, forces: [['-\u005c\u005cmathbf R_{43}', 40, 55, 16, 77], ['\u005c\u005cmathbf R_{54}', 121, 55, 145, 33], ['N_{14}', 83, 52, 60, 35], ['W_4', 80, 56, 80, 88]], torque: 'M_{14}' },
    { id: 5, forces: [['-\u005c\u005cmathbf R_{54}', 43, 68, 19, 90], ['\u005c\u005cmathbf R_{65}', 68, 33, 37, 20], ['\u005c\u005cmathbf F_{c}', 118, 40, 93, 37], ['W_5', 81, 50, 81, 94]] },
    { id: 6, forces: [['-\u005c\u005cmathbf R_{65}', 40, 55, 71, 68], ['\u005c\u005cmathbf R_{16}', 121, 55, 145, 33], ['W_6', 80, 56, 80, 89]] },
  ],
};

function Layout({ device, isLift, label }: { device: Device; isLift: boolean; label: string }) {
  const { t } = useLanguage();
  const { point: [x, y], angle } = device.prismatic;
  return <svg viewBox={isLift ? '0 0 324 191' : '55 0 235 235'} className="mx-auto w-full max-w-md" role="img" aria-label={label}>
    <path d={isLift ? 'M51 174H291V74H277M113 159V174M192 159V174' : 'M142 21H224V204H174M137 107H224M179 59V77H224'} stroke="var(--muted-foreground)" strokeWidth="3" fill="none" strokeLinejoin="round"/>
    <SvgMathLabel latex="1" x={isLift ? 279 : 227} y={isLift ? 157 : 130} width={20} height={25} fontSize={15} anchor="middle"/>
    {!isLift && <text x="181" y="49" fontSize="10" fill="var(--muted-foreground)">{t('Spesimen', 'Specimen')}</text>}
    {device.links.map(([id, pts, pos],i) => <g key={id}>
      <polyline points={pts.map(p => p.join(',')).join(' ')} fill={pts.length > 2 ? 'var(--muted)' : 'none'}
        stroke={i % 2 ? 'var(--foreground)' : 'var(--primary)'} strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round"/>
      <SvgMathLabel latex={String(id)} x={pos[0]} y={pos[1]} width={22} height={25} fontSize={15} anchor="middle"/>
    </g>)}
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect x="-15" y="-9" width="30" height="18" rx="2" fill="var(--muted)" stroke="var(--foreground)" strokeWidth="1.8"/>
      <path d="M-20 0H20" stroke="var(--foreground)" strokeWidth="1.8"/>
    </g>
    {device.pins.map(([x1,y1]) => <circle key={x1+','+y1} cx={x1} cy={y1} r={device.fixed.some(([xf,yf])=>xf===x1&&yf===y1)?5:4} fill="var(--background)" stroke="var(--foreground)" strokeWidth="1.8"/>)}
    <SvgMathLabel latex="P" x={x+9} y={y+22} width={22} height={24} anchor="middle"/>
  </svg>;
}

function FreeBodies({ device, isLift }: { device: Device; isLift: boolean }) {
  const { t } = useLanguage();
  const mark = useId().replace(/[^a-zA-Z0-9]/g, '');
  return <Collapsible className="mt-2 border-t border-border pt-2">
    <CollapsibleTrigger className="cursor-pointer text-sm font-medium hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{t('Diagram benda bebas per batang', 'Free-body diagrams by link')}</CollapsibleTrigger>
    <CollapsibleContent>
    <p className="mt-2 text-sm text-muted-foreground">{t(
      'Reaksi pin dilukis sebagai satu vektor resultan per sambungan. Tanda minus menandai pasangan aksi–reaksi. Berat dan reaksi adalah simbolis.',
      'Each pin reaction is shown as a single resultant vector. A minus sign identifies the opposite reaction on the adjacent link. Weights and reactions are symbolic.',
    )}</p>
    {isLift && <p className="mt-2 text-sm text-muted-foreground">{t(
      'Pada piston dan silinder, resultan pasangan mencakup reaksi pemandu serta gaya aktuasi aksial.',
      'On the piston and cylinder, the pair resultant includes guide reaction and axial actuator force.',
    )}</p>}
    <div className="mt-2 grid grid-cols-1 gap-2 min-[480px]:grid-cols-2 sm:grid-cols-3">
      {device.freeBodies.map(({ id, forces, torque }) => <svg key={id} viewBox="0 0 172 121" className="mx-auto w-full max-w-60" role="img" aria-label={t(`Batang ${id}`, `Link ${id}`)}>
        <defs><marker id={mark+id} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--foreground)"/></marker></defs>
        {forces.length > 3 && id !== 4
          ? <path d="M43 68L68 33L118 40Z" fill="var(--muted)" stroke="var(--primary)" strokeWidth="4"/>
          : isLift && id === 4
            ? <path d="M43 68L68 33L118 40Z" fill="var(--muted)" stroke="var(--primary)" strokeWidth="4"/>
            : <path d="M40 55H121" fill="none" stroke="var(--primary)" strokeWidth="6" strokeLinecap="round"/>}
        {forces.map(([latex,x1,y1,x2,y2],j) => <g key={latex}>
          <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="var(--foreground)" strokeWidth="1.8" markerEnd={`url(#${mark+id})`}/>
          <SvgMathLabel latex={latex} x={Math.min(145,Math.max(28,x2))} y={y2+(j===0? (y2>55?12:-13):j===1?(y2>48?12:-12):j===2?(y2<54?-10:10):9)} width={55} height={20} fontSize={11} anchor="middle"/>
        </g>)}
        {torque && <g>
          <path d="M77 23a13 13 0 1 1 15 16" fill="none" stroke="var(--foreground)" strokeWidth="1.6" markerEnd={`url(#${mark+id})`}/>
          <SvgMathLabel latex={torque} x={110} y={11} width={56} height={20} fontSize={11} anchor="middle"/>
        </g>}
        <SvgMathLabel latex={String(id)} x={145} y={110} width={25} height={20} fontSize={12} anchor="middle"/>
      </svg>)}
    </div>
    </CollapsibleContent>
  </Collapsible>;
}

export default function Legacy1Fbd() {
  const { t } = useLanguage();
  return <div className="space-y-5">
    <p className="text-sm text-muted-foreground">{t('Lingkaran menandai pin putar. Kotak $P$ menandai sambungan geser.', 'Circles mark revolute pins. The P block marks a prismatic pair.').replace('$P$','P')}</p>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <figure className="min-w-0 border-t border-border pt-2">
        <figcaption className="text-sm font-medium">{t('(a) Platform angkat','(a) Lift platform')}</figcaption>
        <Layout device={lift} isLift label={t('Diagram kinematik platform angkat','Lift-platform kinematic diagram')}/>
      </figure>
      <figure className="min-w-0 border-t border-border pt-2">
        <figcaption className="text-sm font-medium">{t('(b) Alat uji aus','(b) Wear tester')}</figcaption>
        <Layout device={tester} isLift={false} label={t('Diagram kinematik alat uji aus','Wear tester kinematic diagram')}/>
      </figure>
    </div>
    <section aria-label={t('Platform angkat','Lift platform')}><FreeBodies device={lift} isLift /></section>
    <section aria-label={t('Alat uji aus','Wear tester')}><FreeBodies device={tester} isLift={false} /></section>
  </div>;
}
