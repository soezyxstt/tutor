import { useId, useRef, useState, useEffect, type ReactNode } from 'react';
import { SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';

/** System topology only. Values and process curves come from the lesson, never invented here. */
export default function ThermoSchematic({spec}:SimulationRendererProps){
 const {t,locale}=useLanguage();
 const data=spec?.data??{},kind=String(data.kind??'tank'),ref=useRef<HTMLDivElement>(null);
 const [width,setWidth]=useState(620),uid=useId().replace(/:/g,'');
 useEffect(()=>{if(!ref.current)return;const ro=new ResizeObserver(([v])=>setWidth(v.contentRect.width));ro.observe(ref.current);return()=>ro.disconnect()},[]);
 let labels:Record<string,string>={};
 try { const value:unknown=JSON.parse(String(data.labels??'{}')); if(value&&typeof value==='object'&&!Array.isArray(value)) labels=Object.fromEntries(Object.entries(value).filter((entry):entry is [string,string]=>typeof entry[1]==='string')); } catch {/* optional source labels */}
 let stateOrder:string[]=[];
 try { const value:unknown=JSON.parse(String(data.stateOrder??'[]')); if(Array.isArray(value)) stateOrder=value.filter((v):v is string=>typeof v==='string'); } catch {/* source numbering is optional */}
 const font=Math.min(27,Math.max(16,14*620/Math.max(width,280)));
 const label=(tex:string,x:number,y:number,w=140)=><SvgMathLabel latex={tex} x={x} y={y} width={w} height={60} anchor="middle" fontSize={font}/>;
 const line=(d:string,color='var(--foreground)',dash=false)=><path d={d} fill="none" stroke={color} strokeWidth="2" strokeDasharray={dash?'7 5':undefined}/>;
 const arrow=(x:number,y:number,a:number,b:number,color='var(--primary)')=><line x1={x} y1={y} x2={a} y2={b} stroke={color} strokeWidth="2.7" markerEnd={'url(#'+uid+')'}/>;
 const box=(x:number,y:number,w:number,h:number,tex:string)=><g><rect x={x} y={y} width={w} height={h} rx="10" fill="var(--surface-subtle)" stroke="var(--foreground)" strokeWidth="2"/>{label(tex,x+w/2,y+h/2,w-8)}</g>;
 const state=(i:number,fallback:string)=>stateOrder[i]??fallback;
 const numeric=(value:unknown)=>typeof value==='number'&&Number.isFinite(value)?value:undefined;
 let picture:ReactNode,description:string,height=340;
 if(kind==='manometer'){
  picture=<>{line('M150 65V235Q150 265 180 265H230Q260 265 260 235V65')}{line('M173 65V235Q173 242 190 242H220Q237 242 237 235V65')}
   <path d="M162 170V236Q162 253 188 253H223Q248 253 248 236V112" fill="none" stroke="var(--primary)" strokeWidth="18"/>
   {line('M280 112H355M280 170H355','var(--muted-foreground)',true)}{arrow(330,169,330,114)}{label(numeric(data.h)!==undefined?'h='+data.h+'\\,\\mathrm m':'h',410,142,180)}
   {label(labels.in??'p',162,40)}{label(labels.out??'p_{\\mathrm{atm}}',248,40)}
   {line('M395 220L555 128')}{line('M405 241L565 149')}{arrow(420,220,545,148)}{label(numeric(data.length)!==undefined?'L='+data.length+'\\,\\mathrm m':'L',505,230,190)}{label(numeric(data.theta)!==undefined?'\\theta='+data.theta+'^\\circ':'\\theta',420,275,190)}
   {line('M395 242H565','var(--muted-foreground)',true)}{label('h=L\\sin\\theta',310,310,320)}</>;
  description=t('Beda tekanan mengikuti beda tinggi vertikal h. Gambar kanan menunjukkan arah kolom miring; panjang L berbeda dari h.','Pressure difference follows vertical height h. The right-hand sketch shows the inclined column; length L differs from h.');
 }else if(kind==='piston'||kind==='diesel'){
  const compression=data.work==='in',heatOut=data.heat==='out';
  picture=<>{line('M190 60V270H420V60')}<rect x="192" y="145" width="226" height="122" fill="var(--primary)" fillOpacity=".1"/>
   <rect x="190" y="130" width="230" height="18" rx="3" fill="var(--muted)" stroke="var(--foreground)" strokeWidth="2"/>
   {line('M305 130V50')}{compression?arrow(350,45,350,105):arrow(350,105,350,45)}{label(labels.work??(compression?'W_{\\mathrm{in}}':'W_{\\mathrm{out}}'),470,80,260)}
   {heatOut?arrow(184,210,100,210):arrow(100,210,184,210)}{label(labels.heat??(heatOut?'Q_{\\mathrm{out}}':'Q_{\\mathrm{in}}'),100,170,180)}{label(labels.inside??'p,\\,T,\\,V',305,210,215)}
   {line('M175 113H437V285H175Z','var(--primary)',true)}</>;
  description=t('Batas sistem mengelilingi gas. Piston yang bergerak mengubah volume dan memungkinkan kerja batas. Panah menunjukkan acuan positif.','The system boundary encloses the gas. Piston motion changes volume and permits boundary work. Arrows show positive reference directions.');
 }else if(kind==='tank'||kind==='two-tanks'){
  const fraction=numeric(data.liquidFraction);
  const level=fraction===undefined?undefined:Math.max(0,Math.min(1,fraction));
  const reservoir=numeric(data.reservoirTemperature);
  const heatVisible=data.heat!=='none'&&(level===undefined||data.heat!==undefined);
  if(reservoir!==undefined)height=425;else if(level!==undefined)height=380;
  picture=<>{kind==='two-tanks'?<>{box(145,90,145,150,'A')}{box(330,90,145,150,'B')}{line('M290 165H330')}</>:<>
   {level===undefined?box(200,75,220,190,labels.inside??'m,\\,u,\\,T'):<>
    <rect x="200" y="75" width="220" height="190" rx="10" fill="var(--surface-subtle)" stroke="var(--foreground)" strokeWidth="2"/>
    <rect x="202" y={263-186*level} width="216" height={186*level} fill="var(--primary)" fillOpacity=".18"/>
    {line('M202 '+(263-186*level)+'H418','var(--primary)')}
    {level>.85?<>{label(t('\\text{uap}','\\text{vapor}'),510,90,170)}{line('M418 82L450 90','var(--muted-foreground)')}</>:label(t('\\text{uap}','\\text{vapor}'),310,77+93*(1-level),175)}
    {level<.15?<>{label(t('\\text{cair}','\\text{liquid}'),510,250,170)}{line('M418 263L450 250','var(--muted-foreground)')}</>:label(t('\\text{cair}','\\text{liquid}'),310,263-93*level,175)}
    {line('M435 75H455M435 265H455M445 75V265','var(--muted-foreground)')}
    {label('H',480,170,70)}
    {line('M170 '+(263-186*level)+'H190M170 263H190M180 '+(263-186*level)+'V263','var(--muted-foreground)')}
    {label('h_f',140,263-93*level,70)}{label('h_f/H=V_f/V='+level,310,345,570)}
   </>}
   {data.inlet===1&&<>{arrow(75,130,195,130)}{label(labels.in??'\\dot m_{\\mathrm{in}},\\,h_{\\mathrm{in}}',100,80,190)}</>}</>}
   {heatVisible&&<>{data.heat==='out'?arrow(310,272,310,reservoir===undefined?330:345):arrow(310,reservoir===undefined?330:345,310,272)}{label(labels.heat??'Q',410,305,120)}</>}
   {reservoir!==undefined&&box(190,350,240,55,'T_R='+reservoir+'\\,\\mathrm K')}{line('M130 55H490V'+(reservoir===undefined?285:340)+'H130Z','var(--primary)',true)}</>;
  description=level!==undefined?t('Tinggi lapisan menyatakan bagian volume untuk penampang tetap. Kualitas uap memakai massa, sehingga perlu massa jenis kedua fasa. Garis putus-putus menandai batas sistem.','Layer heights give volume fractions for a constant cross section. Vapor quality uses mass, so both phase densities are needed. The dashed line marks the system boundary.'):reservoir!==undefined?t('Batas mencakup gas dan kontak termal hingga reservoir. Dinding kaku meniadakan kerja batas. Suhu reservoir menjadi suhu batas pada suku transfer entropi.','The boundary includes the gas and thermal contact up to the reservoir. Rigid walls exclude boundary work. Reservoir temperature is the boundary temperature for entropy transfer.'):t('Dinding kaku memberi kerja batas nol. Kalor dan aliran massa hanya masuk bila model soal menyatakannya. Garis putus-putus menandai batas yang dipakai.','Rigid walls give zero boundary work. Include heat and mass flow only when stated in the model. The dashed line marks the chosen boundary.');
 }else if(kind==='humid-air'){
  height=375;
  const pressure=numeric(data.pressure),temperature=numeric(data.temperature),phi=numeric(data.phi);
  picture=<><rect x="165" y="85" width="290" height="135" rx="10" fill="var(--primary)" fillOpacity=".08" stroke="var(--foreground)" strokeWidth="2"/>
   {label(t('\\text{udara kering + uap air}','\\text{dry air + water vapor}'),310,125,470)}{label('p=p_a+p_v',310,180,300)}
   {label(temperature===undefined?'T':'T='+temperature+'^\\circ\\mathrm C',170,40,230)}
   {label(pressure===undefined?'p':'p='+pressure+'\\,\\mathrm{kPa}',440,40,250)}
   {label(phi===undefined?'p_v=\\phi p_{\\mathrm{sat}}(T)':'\\phi='+Number((100*phi).toPrecision(6))+'\\%,\\quad p_v=\\phi p_{\\mathrm{sat}}(T)',310,270,590)}
   {label('\\omega=0.622\\,\\frac{p_v}{p-p_v}',310,335,500)}
   {line('M150 70H470V235H150Z','var(--primary)',true)}</>;
  description=t('Udara kering dan uap air bercampur homogen dalam ruang yang sama. Tekanan total menjumlahkan tekanan parsial. Rasio kelembapan memakai massa uap per massa udara kering.','Dry air and water vapor form a homogeneous mixture in the same space. Total pressure is the sum of partial pressures. Humidity ratio uses vapor mass per dry-air mass.');
 }else if(kind==='heat-engines-series'){
  height=505;
  picture=<>{box(205,15,210,50,labels.in??'T_H')}{box(230,115,160,60,labels.first??'A')}{box(205,225,210,50,labels.middle??'T_M')}{box(230,325,160,60,labels.second??'B')}{box(205,435,210,50,labels.out??'T_C')}
   {arrow(310,70,310,108)}{arrow(310,180,310,218)}{arrow(310,280,310,318)}{arrow(310,390,310,428)}
   {arrow(397,145,540,145)}{arrow(397,355,540,355)}{label(labels.workA??'W_A',500,105,180)}{label(labels.workB??'W_B',500,315,180)}
   {label('Q_H',220,90,120)}{label('Q_M',220,199,120)}{label('Q_M',220,300,120)}{label('Q_C',220,410,120)}</>;
  description=t('Mesin A melepas kalor ke reservoir tengah. Mesin B menerima kalor dari reservoir itu. Pada operasi seimbang, kalor keluar A sama dengan kalor masuk B; kedua mesin memberi kerja.','Engine A rejects heat to the middle reservoir. Engine B takes heat from that reservoir. At balanced operation, A’s rejected heat equals B’s input heat; both engines produce work.');
 }else if(kind==='heat-engine'||kind==='heat-pump'){
  const reverse=kind==='heat-pump'||data.reverse===1;
  picture=<>{box(205,25,210,50,labels.in??'T_H')}{box(230,135,160,65,labels.inside??t('\\text{siklus}','\\text{cycle}'))}{box(205,265,210,50,labels.out??'T_C')}
   {reverse?arrow(310,128,310,80):arrow(310,80,310,128)}{reverse?arrow(310,258,310,205):arrow(310,205,310,258)}{reverse?arrow(545,166,397,166):arrow(397,166,545,166)}
   {label('Q_H',230,106)}{label('Q_C',230,232)}{label(labels.work??(reverse?'W_{\\mathrm{in}}':'W_{\\mathrm{out}}'),510,125,190)}</>;
  description=reverse?t('Kerja masuk memindahkan kalor dari reservoir dingin ke reservoir panas. Kalor yang diterima reservoir panas sama dengan kalor dari reservoir dingin ditambah kerja masuk.','Work input moves heat from the cold reservoir to the hot reservoir. Heat delivered to the hot reservoir equals heat from the cold reservoir plus work input.'):t('Mesin kalor menerima kalor dari reservoir panas, menghasilkan kerja, dan melepas kalor ke reservoir dingin.','A heat engine receives heat from the hot reservoir, produces work, and rejects heat to the cold reservoir.');
 }else if(kind==='rankine'||kind==='refrigeration'||kind==='brayton'){
  const rank=kind==='rankine',cold=kind==='refrigeration',reheat=rank&&data.reheat===1;
  const turbine=t('\\text{Turbin}','\\text{Turbine}'),pump=t('\\text{Pompa}','\\text{Pump}'),condenser=t('\\text{Kondensor}','\\text{Condenser}');
  if(reheat){
   height=450;
   picture=<>{box(25,85,160,60,'\\text{Boiler}')}{box(230,85,160,60,t('\\text{Turbin HP}','\\text{HP turbine}'))}{box(435,85,160,60,'\\text{Reheat}')}
    {box(25,285,160,60,pump)}{box(230,285,160,60,condenser)}{box(435,285,160,60,t('\\text{Turbin LP}','\\text{LP turbine}'))}
    {arrow(188,115,225,115)}{arrow(393,115,430,115)}{line('M595 115H610V315H600')}{arrow(610,250,610,302)}
    {arrow(430,315,395,315)}{arrow(225,315,190,315)}{line('M105 285V150')}{arrow(105,220,105,150)}
    {label(state(0,'1'),208,65,65)}{label(state(1,'2'),413,65,65)}{label(state(2,'3'),568,220,65)}
    {label(state(3,'4'),413,365,65)}{label(state(4,'5'),208,365,65)}{label(state(5,'6'),58,220,65)}
    {arrow(105,15,105,78)}{label('Q_B',175,28,120)}{arrow(515,15,515,78)}{label('Q_{RH}',580,28,100)}
    {arrow(310,150,310,205)}{label('W_{HP}',380,190,125)}{arrow(515,350,515,412)}{label('W_{LP}',575,402,90)}
    {arrow(310,350,310,412)}{label('Q_{\\mathrm{out}}',325,433,220)}{arrow(105,412,105,352)}{label('W_p',105,433,180)}</>;
   description=t('Pemanas ulang terletak di antara turbin tekanan tinggi dan rendah. Boiler serta pemanas ulang memasok kalor; pompa menerima kerja dan kedua turbin memberi kerja. Ikuti enam nomor keadaan pada analisis.','The reheater lies between the high- and low-pressure turbines. Boiler and reheater supply heat; the pump takes work and both turbines produce work. Follow all six state labels in the analysis.');
  }else{
   height=430;
   const names=rank?['\\text{Boiler}',turbine,condenser,pump]:cold?[condenser,t('\\text{Katup}','\\text{Valve}'),'\\text{Evaporator}',t('\\text{Kompresor}','\\text{Compressor}')]:[t('\\text{Pemanas}','\\text{Heater}'),turbine,t('\\text{Pendingin}','\\text{Cooler}'),t('\\text{Kompresor}','\\text{Compressor}')];
   picture=<>{box(220,65,180,55,names[0])}{box(410,185,190,60,names[1])}{box(220,315,180,55,names[2])}{box(15,185,190,60,names[3])}
    {line('M110 185V92H214')}{arrow(170,92,213,92)}{line('M400 92H505V178')}{arrow(505,140,505,178)}
    {line('M505 245V342H406')}{arrow(455,342,406,342)}{line('M220 342H110V252')}{arrow(110,300,110,252)}
    {label(state(0,rank?'1':'3'),455,65,70)}{label(state(1,rank?'2':'4'),556,286,70)}{label(state(2,rank?'3':'1'),165,385,70)}{label(state(3,rank?'4':'2'),65,145,70)}
    {cold?arrow(310,58,310,12):arrow(310,12,310,58)}{label(cold?'Q_H':'Q_{\\mathrm{in}}',430,28,190)}
    {cold?arrow(310,420,310,378):arrow(310,378,310,420)}{label(cold?'Q_L':'Q_{\\mathrm{out}}',430,405,190)}
    {arrow(170,147,170,178)}{label(rank?'W_p':'W_c',235,155,100)}
    {!cold&&<>{arrow(450,178,450,140)}{label('W_t',380,155,100)}</>}</>;
   description=rank?t('Ikuti boiler, turbin, kondensor, lalu pompa. Kalor masuk pada boiler dan keluar pada kondensor; pompa menerima kerja dan turbin memberi kerja.','Follow boiler, turbine, condenser, then pump. Heat enters at the boiler and leaves at the condenser; the pump takes work and the turbine produces work.'):cold?t('Ikuti kompresor, kondensor, katup, dan evaporator. Kerja masuk ke kompresor. Kalor pendinginan masuk pada evaporator dan keluar pada kondensor.','Follow compressor, condenser, valve, and evaporator. Work enters the compressor. Cooling heat enters at the evaporator and leaves at the condenser.'):t('Model udara standar mengembalikan fluida melalui pendingin. Pemanas menambah kalor, turbin memberi kerja, dan kompresor menerima kerja.','The air-standard model returns fluid through a cooler. The heater adds heat, the turbine produces work, and the compressor consumes work.');
  }
 }else if(kind==='gas-turbine'){
  height=410;
  picture=<>{box(55,160,145,75,t('\\text{Komp.}','\\text{Comp.}'))}{box(240,160,160,75,t('\\text{Ruang bakar}','\\text{Combustor}'))}{box(445,160,145,75,t('\\text{Turbin}','\\text{Turbine}'))}
   {arrow(5,198,48,198)}{arrow(205,198,233,198)}{arrow(407,198,438,198)}{arrow(595,198,617,198)}
   {arrow(320,50,320,153)}{label(labels.in??t('\\text{bahan bakar}','\\text{fuel}'),320,25,290)}
   {label(t('\\text{udara}','\\text{air}'),75,125,130)}{label(t('\\text{produk}','\\text{products}'),545,125,145)}
   {label(state(0,'1'),25,275,55)}{label(state(1,'2'),220,275,55)}{label(state(2,'3'),423,275,55)}{label(state(3,'4'),595,275,55)}
   {line('M125 238V320H515V240','var(--muted-foreground)',true)}{arrow(380,320,260,320)}{label('W_c',320,350,140)}
   {arrow(515,320,610,320)}{label('W_{\\mathrm{net,out}}',500,380,230)}
   {line('M40 145H605V340H40Z','var(--primary)',true)}{arrow(200,155,200,65)}{label('Q_{\\mathrm{out}}',110,45,200)}</>;
  description=t('Volume kendali mencakup kompresor, ruang bakar, dan turbin. Udara serta bahan bakar masuk, lalu produk keluar. Turbin memasok kompresor dan menyisakan kerja bersih; panah kalor keluar menjadi acuan rugi panas.','The control volume includes compressor, combustor, and turbine. Air and fuel enter; products leave. The turbine powers the compressor and supplies net work; outward heat is the reference direction for heat loss.');
 }else if(kind==='turbojet'){
  picture=<>{box(45,80,145,65,t('\\text{Difuser}','\\text{Diffuser}'))}{box(245,80,145,65,t('\\text{Komp.}','\\text{Comp.}'))}{box(445,80,145,65,t('\\text{Pemanas}','\\text{Heater}'))}
   {arrow(195,112,238,112)}{arrow(395,112,438,112)}{line('M518 145V225H397')}{arrow(440,225,397,225)}
   {box(245,195,145,65,t('\\text{Turbin}','\\text{Turbine}'))}{box(45,195,145,65,t('\\text{Nozel}','\\text{Nozzle}'))}{arrow(238,225,197,225)}
   {arrow(15,112,40,112)}{arrow(40,225,10,225)}
   {arrow(518,12,518,74)}{label('Q_{\\mathrm{in}}',415,30,180)}
   {label('a',20,60,40)}{label('1',220,70,60)}{label('2',420,70,60)}{label('3',560,190,60)}{label('4',220,285,60)}{label('5',30,285,60)}
   {line('M318 145V190','var(--muted-foreground)',true)}{label('W_c=W_t',480,305,230)}</>;
  description=t('Aliran terbuka bergerak dari diffuser ke kompresor, pemanas, turbin, lalu nozel. Turbin memasok kerja kompresor; nozel menghasilkan kecepatan semburan.','Open flow passes through diffuser, compressor, heater, turbine, then nozzle. The turbine powers the compressor; the nozzle creates exhaust velocity.');
 }else if(kind==='heater'||kind==='dehumidifier'){
  const dry=kind==='dehumidifier';
  picture=<>{box(225,95,180,130,dry?t('\\text{Koil}','\\text{Coil}'):t('\\text{Pemanas}','\\text{Heater}'))}{arrow(65,150,217,150)}{arrow(413,150,565,150)}
   {label(labels.in??'1:\\;\\dot m_1,\\,h_1',120,95,235)}{label(labels.out??'2:\\;\\dot m_2,\\,h_2',510,95,235)}
   {dry?<>{arrow(315,235,315,300)}{label('\\dot m_w,\\,h_w',425,290,225)}{arrow(315,85,315,25)}{label('Q_{\\mathrm{out}}',420,40,200)}</>:<>{arrow(315,300,315,233)}{label('W_{\\mathrm{elec,in}}',455,280,260)}</>}
   {line('M210 80H420V245H210Z','var(--primary)',true)}</>;
  description=dry?t('Koil mengambil kalor; udara dingin dan air kondensat keluar melalui aliran terpisah. Neraca air menentukan massa kondensat.','The coil removes heat; cooled air and liquid condensate leave in separate streams. The water balance determines condensate mass.'):t('Pemanas listrik menerima kerja melalui kabel. Pada pipa terisolasi, kenaikan entalpi aliran mengikuti kerja listrik masuk.','The electrical heater receives work through its wires. In an insulated duct, the flow enthalpy rise follows electrical work input.');
 }else if(['mixing','psychrometry','combustion'].includes(kind)){
  const fire=kind==='combustion';
  picture=<>{box(220,100,200,135,labels.inside??(fire?'\\mathrm{CV}':t('\\text{campur}','\\text{mix}')))}
   {arrow(55,120,213,140)}{arrow(55,235,213,200)}{arrow(427,168,570,168)}
   {label(labels.in??(fire?t('\\text{bahan bakar}','\\text{fuel}'):'\\dot m_1,\\,h_1'),110,80,205)}{label(labels.in2??(fire?t('\\text{udara}','\\text{air}'):'\\dot m_2,\\,h_2'),110,280,205)}
   {label(labels.out??(fire?t('\\text{produk}','\\text{products}'):'\\dot m_3,\\,h_3'),510,117,210)}
   {fire&&data.heat==='out'&&<>{arrow(320,93,320,25)}{label(labels.heat??'Q_{\\mathrm{out}}',445,35,220)}</>}
   {fire&&data.heat==='none'&&label(labels.heat??'Q=0',320,45,230)}
   {line('M205 85H435V250H205Z','var(--primary)',true)}</>;
  description=fire?t('Neraca atom menghubungkan bahan bakar, udara, dan produk. Neraca energi memakai entalpi pembentukan serta perubahan entalpi karena suhu.','Atomic balances link fuel, air, and products. The energy balance uses formation enthalpy and sensible enthalpy change.'):t('Neraca massa dan energi menjumlahkan aliran masuk. Untuk udara lembap, gunakan basis massa udara kering dan tulis neraca air secara terpisah.','Mass and energy balances combine inlet streams. For moist air, use dry-air mass as the basis and write a separate water balance.');
 }else{
  const valve=kind==='valve',nozzle=kind==='nozzle',input=['pump','compressor'].includes(kind)||data.work==='in';
  picture=<>{valve?line('M250 120L370 220V120L250 220Z'):nozzle?line('M230 95L400 145V205L230 255Z'):line(input?'M230 95L400 135V215L230 255Z':'M230 135L400 95V255L230 215Z')}
   {arrow(65,175,222,175)}{arrow(408,175,560,175)}
   {label(labels.in??'1:\\;h_1,\\,V_1',125,118,230)}{label(labels.out??'2:\\;h_2,\\,V_2',505,118,230)}
   {!valve&&!nozzle&&<>{input?arrow(315,300,315,250):arrow(315,248,315,300)}{label(labels.work??(input?'W_{\\mathrm{in}}':'W_{\\mathrm{out}}'),440,296,210)}</>}
   {(data.heat==='in'||data.heat==='out')&&<>{data.heat==='in'?arrow(315,15,315,88):arrow(315,88,315,15)}{label(labels.heat??(data.heat==='in'?'Q_{\\mathrm{in}}':'Q_{\\mathrm{out}}'),455,35,290)}</>}
   {data.heat==='none'&&label(labels.heat??'Q=0',315,35,230)}
   {line('M215 75H415V268H215Z','var(--primary)',true)}</>;
  description=valve?t('Katup menurunkan tekanan tanpa kerja poros. Dengan kalor dan beda energi gerak kecil, entalpi tetap.','A valve reduces pressure without shaft work. With negligible heat and kinetic-energy change, enthalpy stays fixed.'):nozzle?t('Nozel mengubah entalpi menjadi energi gerak. Jangan menghapus suku kecepatan ketika itulah besaran yang dicari.','A nozzle converts enthalpy into kinetic energy. Retain velocity terms when velocity is the target.'):input?t('Kompresor atau pompa menerima kerja untuk menaikkan tekanan. Batas volume kendali melintasi satu aliran masuk dan satu aliran keluar.','A compressor or pump receives work to raise pressure. The control-volume boundary crosses one inlet and one outlet.'):t('Turbin menerima aliran dan mengeluarkan kerja poros. Selisih entalpi juga dapat memasok perubahan energi gerak serta kalor keluar.','A turbine receives flow and delivers shaft work. Its enthalpy drop may also supply kinetic-energy change and heat loss.');
 }
 const context=locale==='en'?data.contextEn:data.context;
 return <div ref={ref} className="space-y-2"><svg viewBox={'0 0 620 '+height} className="mx-auto block w-full max-w-3xl" role="img" aria-label={spec?.title??t('Skema sistem','System schematic')}>
 <defs><marker id={uid} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="context-stroke"/></marker></defs>{picture}</svg>
 <p className="text-xs leading-relaxed text-muted-foreground">{typeof context==='string'&&context!=='learning'?context:description}</p></div>;
}
