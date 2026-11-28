import { useId } from 'react';
import { SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';

type Stroke = [x1: number,y1: number,x2: number,y2: number];
type Point = [x:number,y:number,label?:string,labelX?:number,labelY?:number];
type Arrow = [fromX:number,fromY:number,toX:number,toY:number,label:string,labelX:number,labelY:number];
type Panel = {
  name: [id:string, en:string];
  links?: Stroke[];
  guides?: Stroke[];
  dots?: Point[];
  circles?: [cx:number,cy:number,r:number][];
  solids?: [cx:number,cy:number,w:number,h:number,angle?:number][];
  paths?: string[];
  arrows?: Arrow[];
  forces?: boolean;
};

const scenes: Record<string,Panel[]> = {
  '2024-1': [
    {name:['Vektor pengukuran','Measured vectors'],guides:[[20,58,210,58],[112,20,112,140]],dots:[[112,58,'C']],arrows:[[110,61,86,134,'\\mathbf v_{C/A}',47,112],[114,61,169,109,'\\mathbf v_{C/B}',182,128]]},
    {name:['Pesawat A dan B · tampak samping','Aircraft A and B · side view'],dots:[[108,83]],solids:[[108,83,33,11]],arrows:[[108,77,108,32,'L',137,36],[108,89,108,133,'W',135,131],[89,83,53,83,'D',46,58],[125,83,157,83,'T',174,63]],forces:true},
  ],
  '2024-2': [
    {name:['Dua ruas kabel mengikuti balok','Two cable reaches move with the block'],guides:[[22,141,122,28]],circles:[[71,91,9],[127,38,9]],solids:[[48,114,32,18,-50]],paths:['M115 27L65 85Q59 96 76 98L121 44Q136 47 136 34L136 83','M136 82l-7 4 14 5-14 5 14 5-14 5 14 5-7 5v12'],dots:[[136,128]],arrows:[[49,117,29,139,'s',48,143],[155,99,155,72,'2s',175,71]]},
    {name:['Rakitan balok dan katrol bergerak','Block and moving pulley assembly'],guides:[[53,143,162,18]],solids:[[98,97,45,25,-50]],arrows:[[102,92,128,59,'2T',139,77],[96,102,115,78,'f_k',74,73],[96,98,66,75,'N',54,68],[104,99,104,139,'mg',139,134]],forces:true},
  ],
  '2024-3': [
    {name:['Konfigurasi pompa','Pump configuration'],links:[[58,116,82,116],[58,116,82,42],[82,42,189,42]],guides:[[189,42,189,138],[127,123,143,42],[161,123,143,42]],dots:[[58,116,'A'],[82,116,'O'],[82,42,'B'],[143,42,'C'],[189,42,'E'],[189,99,'D']],arrows:[[53,112,53,83,'v_A',31,75],[80,36,80,16,'v_B',103,15],[199,95,199,126,'v_D',214,125]]},
    {name:['Engkol OA terisolasi','Isolated crank OA'],links:[[66,76,174,76]],dots:[[66,76,'A'],[174,76,'O']],arrows:[[66,72,66,37,'A_y',48,29],[66,78,35,78,'A_x',36,97],[174,72,174,38,'O_y',191,29],[174,78,208,78,'O_x',198,101],[123,81,123,129,'W_{OA}',151,127]],forces:true},
    {name:['Batang AB terisolasi','Isolated link AB'],links:[[86,119,128,43]],dots:[[86,119,'A'],[128,43,'B']],arrows:[[86,122,86,143,'-A_y',62,137],[82,118,47,118,'-A_x',43,93],[129,43,160,43,'B_x',165,62],[128,43,128,18,'B_y',153,22],[111,80,111,130,'W_{AB}',141,125]],forces:true},
    {name:['Balok BCE terisolasi','Isolated beam BCE'],links:[[37,68,183,68]],dots:[[37,68,'B'],[105,68,'C'],[183,68,'E']],arrows:[[37,72,37,117,'-B_y',35,132],[37,63,14,63,'-B_x',41,38],[107,63,107,19,'C_y',130,22],[110,70,145,70,'C_x',149,87],[129,75,129,123,'W_{BCE}',125,139],[183,72,183,126,'T',204,126]],forces:true},
  ],
  '2024-4': [
    {name:['Geometri kaki dan slider','Leg and slider geometry'],links:[[35,93,116,44],[116,44,171,130]],guides:[[18,93,86,93],[171,130,202,130],[194,93,194,130]],dots:[[35,93,'H'],[116,44,'K'],[171,130,'A']],arrows:[[32,98,13,98,'v_H',35,122]]},
    {name:['Betis AK terisolasi','Isolated shank AK'],links:[[76,39,151,112]],dots:[[76,39,'K'],[151,112,'A']],arrows:[[76,41,76,70,'K_y',55,70],[75,39,39,39,'K_x',39,23],[151,110,151,79,'A_y',173,81],[151,113,190,113,'A_x',192,96],[115,76,115,130,'W_{AK}',114,145]],forces:true},
    {name:['Paha HK terisolasi','Isolated thigh HK'],links:[[51,111,160,42]],dots:[[51,111,'H'],[160,42,'K']],arrows:[[51,108,51,66,'H_y',28,63],[51,112,90,112,'H_x',86,134],[160,40,160,13,'-K_y',187,17],[165,42,204,42,'-K_x',194,62],[104,81,104,119,'W_{HK}',133,135]],forces:true},
  ],
  '2025-1': [
    {name:['(a) Resultan pada partikel lurus','(a) Rectilinear particle resultant'],guides:[[30,84,199,84]],dots:[[105,84]],arrows:[[106,84,174,84,'m a_x',165,56]],forces:true},
    {name:['(b) Resultan pada partikel melingkar','(b) Circular particle resultant'],circles:[[112,76,48]],dots:[[64,76],[112,76,'O']],arrows:[[64,76,104,76,'m a_n',92,51],[64,76,64,122,'m a_t',38,125]],forces:true},
    {name:['(c) Reaksi dan beban pada batang','(c) Rod reactions and load'],links:[[45,80,175,80]],dots:[[45,80,'A'],[175,80,'B']],arrows:[[45,79,45,32,'A_y',69,31],[45,80,15,80,'A_x',30,101],[110,81,110,131,'W',134,131]],forces:true},
  ],
  '2025-2': [
    {name:['A · jalan lurus','A · straight road'],guides:[[18,84,203,84]],solids:[[87,84,34,15]],arrows:[[87,83,156,83,'\\mathbf v_A',155,56]]},
    {name:['B · lintasan melengkung','B · curved ramp'],paths:['M40 125Q79 119 104 75Q123 39 166 24'],dots:[[104,75,'B']],arrows:[[105,74,128,32,'\\mathbf e_t',130,19],[105,75,160,105,'\\mathbf e_n',181,115]]},
    {name:['Resultan mendatar pada A','Horizontal resultant on A'],solids:[[87,83,32,12]],arrows:[[88,83,162,83,'\\sum F_{A,x}',166,59]],forces:true},
    {name:['Resultan mendatar pada B','Horizontal resultant on B'],solids:[[86,72,32,12,-60]],arrows:[[86,72,48,127,'m_B\\dot v_B\\mathbf e_t',73,143],[86,72,152,107,'m_Bv_B^2/\\rho_B',158,128]],forces:true},
  ],
  '2025-3': [
    {name:['Cakram dan batang pada cuplikan soal','Disk and link at the exam instant'],guides:[[12,122,212,122]],links:[[23,122,151,89]],circles:[[177.4,89,33]],dots:[[23,122,'A'],[151,89,'B',147,73],[177.4,89,'G',179,76],[177.4,122,'P',178,137]]},
    {name:['Cakram terisolasi','Isolated disk'],circles:[[114,66,42]],dots:[[80,66,'B',91,55],[114,66,'G',121,52],[114,108]],arrows:[[80,66,34,66,'-B_x',38,53],[80,66,80,98,'-B_y',59,90],[114,66,114,83,'W_D',141,79],[114,108,114,93,'N',100,100],[114,108,169,108,'F_s',171,123]],forces:true},
    {name:['Batang AB terisolasi','Isolated link AB'],links:[[42,107,167,55]],dots:[[42,107,'A'],[167,55,'B']],arrows:[[42,105,42,66,'N_A',20,64],[106,80,106,126,'W_{AB}',134,126],[168,51,168,17,'B_y',147,13],[168,55,204,55,'B_x',191,74]],forces:true},
  ],
  '2025-4': [
    {name:['Diagram kinematik satu sisi','One-side kinematic diagram'],guides:[[165,20,165,133]],links:[[136,43,76,108],[136,43,165,66],[165,66,105,115],[76,108,165,133]],solids:[[165,66,20,23]],dots:[[136,43,'P_1'],[76,108,'P_2'],[105,115,'P_3'],[165,66,'P_4'],[165,133,'P_5']]},
    {name:['Penopang jendela terisolasi','Isolated sash support'],links:[[51,118,154,39]],dots:[[75,99,'P_2'],[139,49,'P_1']],arrows:[[75,99,41,99,'P_{2x}',35,116],[75,102,75,136,'P_{2y}',57,143],[139,49,174,49,'P_{1x}',180,66],[139,47,139,15,'P_{1y}',116,15],[106,75,106,125,'W_S',133,125]],forces:true},
    {name:['Lengan pendek terisolasi','Isolated short coupler'],links:[[67,46,145,96]],dots:[[67,46,'P_1'],[145,96,'P_4']],arrows:[[67,46,28,46,'-P_{1x}',31,75],[67,46,67,87,'-P_{1y}',68,107],[145,96,185,96,'X_C',187,115],[145,96,145,58,'Y_C',164,54],[105,70,105,129,'W_C',113,144]],forces:true},
    {name:['Penyangga tengah terisolasi','Isolated middle brace'],links:[[52,118,159,43]],dots:[[52,118,'P_3'],[159,43,'P_4']],arrows:[[52,118,19,118,'P_{3x}',29,142],[52,117,52,76,'P_{3y}',41,64],[159,43,198,43,'X_B',198,65],[159,43,159,15,'Y_B',181,16],[103,85,103,127,'W_B',131,138]],forces:true},
    {name:['Rocker bawah terisolasi','Isolated lower rocker'],links:[[37,63,172,110]],dots:[[37,63,'P_2'],[84,79,'P_3'],[172,110,'P_5']],arrows:[[37,63,13,63,'-P_{2x}',37,31],[37,63,37,110,'-P_{2y}',32,127],[84,79,57,79,'-P_{3x}',75,48],[84,79,84,121,'-P_{3y}',103,139],[172,110,205,110,'P_{5x}',197,131],[172,110,172,67,'P_{5y}',190,54],[109,85,109,113,'W_R',133,123]],forces:true},
    {name:['Slider terisolasi','Isolated guide slider'],solids:[[112,76,35,45]],dots:[[112,76,'P_4']],arrows:[[105,70,64,70,'-X_C',63,51],[114,76,114,29,'-Y_C',92,26],[107,83,55,92,'-X_B',53,116],[122,80,122,116,'-Y_B',120,135],[129,75,190,75,'N',185,57],[105,96,105,135,'W_P',80,142]],forces:true},
  ],
};

export default function Uts1Fbd({ spec }: SimulationRendererProps) {
  const { t } = useLanguage();
  const mark = useId().replace(/[^a-zA-Z0-9]/g,'');
  const panels = scenes[String(spec?.data?.scene ?? '')] ?? [];
  return <div className="kindin-fbd-grid">
    {panels.map((panel,i) => <figure className="kindin-fbd-panel" key={panel.name[0]}>
      <figcaption className="text-sm font-medium text-muted-foreground">{t(...panel.name)}</figcaption>
      <svg className="kindin-fbd-svg" viewBox="-8 -6 240 167" role="img" aria-label={t(...panel.name)}>
        <defs><marker id={mark+i} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4.3" markerHeight="4.3" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--foreground)" /></marker></defs>
        {panel.guides?.map(([x1,y1,x2,y2],j) => <line key={j} {...{x1,y1,x2,y2}} stroke="var(--muted-foreground)" strokeWidth="1.6" strokeDasharray="4 4"/>)}
        {panel.paths?.map((d,j) => <path key={j} d={d} stroke="var(--muted-foreground)" fill="none" strokeWidth="2"/>)}
        {panel.circles?.map(([cx,cy,r],j) => <circle key={j} {...{cx,cy,r}} stroke="var(--muted-foreground)" fill="var(--muted)" strokeWidth="1.7"/>)}
        {panel.solids?.map(([cx,cy,w,h,a],j) => <rect key={j} x={cx-w/2} y={cy-h/2} width={w} height={h} rx="3" transform={a ? `rotate(${a} ${cx} ${cy})`:undefined} fill="var(--muted)" stroke="var(--muted-foreground)" strokeWidth="1.7"/>)}
        {panel.links?.map(([x1,y1,x2,y2],j) => <line key={j} {...{x1,y1,x2,y2}} stroke="var(--primary)" strokeOpacity=".7" strokeWidth="6" strokeLinecap="round"/>)}
        {panel.dots?.map(([cx,cy,label,labelX,labelY],j) => <g key={j}><circle {...{cx,cy}} r="3.4" fill="var(--background)" stroke="var(--foreground)" strokeWidth="1.6"/>{label && <SvgMathLabel x={labelX ?? cx-8} y={labelY ?? cy-10} latex={label} width={36} height={20} anchor="middle" fontSize={12} />}</g>)}
        {panel.arrows?.map(([x1,y1,x2,y2,label,x,y],j) => <g key={j}>
          <line {...{x1,y1,x2,y2}} markerEnd={`url(#${mark+i})`} stroke={panel.forces?'var(--foreground)':'var(--primary)'} strokeWidth="2"/>
          <SvgMathLabel {...{x,y}} latex={label} width={Math.min(96,2*Math.min(x,224-x))} height={22} anchor="middle" fontSize={12}/>
        </g>)}
      </svg>
    </figure>)}
  </div>;
}
