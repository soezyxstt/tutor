import d from './mock-values.json';
import { ref, propertySource, nistSources } from './references';
import { airModel, airModelEn, f, plot, type MockSeed } from './mock-common';
const gas=ref('applications',[17,18,19,24],'Udara standar, Diesel, dan Brayton.');
const entropy=ref('entropy',[12,13,36,37,40,45],'Sifat bergantung suhu dan proses isentropik.');
const flow=ref('flow',[10,11,12,18],'Energi aliran tunak.');
const rank=ref('applications',[9,10,11],'Neraca komponen Rankine.');
const refr=ref('refrigeration',[5,6,7],'Siklus kompresi uap dan neraca komponennya.');
const moist=ref('mixtures',[21,22,37,38,39,45,46,47],'Kelembapan, pendinginan dengan kondensasi, neraca entalpi kondensat, dan pencampuran.');
const combustion=ref('combustion',[4,5,6,13,15,20,21,30,31],'Stoikiometri, entalpi pembentukan, dan suhu nyala.');
const up3=ref('up32025',[1],'Pola empat esai siklus; data mock baru.');
const uas=ref('uas2025',[1],'Pola dua esai psikrometri dan dua esai pembakaran; data mock baru.');
const diesel=d.up3q1,b=d.up3q2,r=d.up3q3,re=d.up3q4,mix=d.up4q1,cool=d.up4q2,burn=d.up4q3,flame=d.up4q4;
const sat8=d.tables.sat800kPa,sat01=d.tables.sat10kPa;
const flameProductSum=(row:{CO2:number;H2O:number;N2:number})=>2*row.CO2+3*row.H2O+13.16*row.N2;
const flameLower=flameProductSum(flame.table['2400']);
const flameUpper=flameProductSum(flame.table['2500']);
const flameInterpolated=2400+100*(flame.target-flameLower)/(flameUpper-flameLower);
const hfTable=`| Zat / Species | $\\bar h_f^\\circ$ (kJ/kmol), 298.15 K |
|---|---:|
| CH4(g) | -74873.1 |
| C2H6(g) | -84680.0 |
| CO2(g) | -393522.4 |
| H2O(g) | -241826.4 |
| O2, N2 | 0 |`;
const psy=String.raw`Gunakan $p=101.325\,\mathrm{kPa}$, $R_{da}=0.287055\,\mathrm{kJ/(kg\,K)}$:

$$
\omega=0.622\frac{\phi p_{\mathrm{sat}}}{p-\phi p_{\mathrm{sat}}},\quad
v_{da}=\frac{R_{da}(T+273.15)(1+1.6078\omega)}p.
$$

Untuk T dalam °C, $h=1.006T+\omega(2501+1.86T)$ dalam kJ/kg udara kering. Buat sketsa $T-\omega$ sendiri dari koordinat hasil hitung.`;
const psyEn=String.raw`Use $p=101.325\,\mathrm{kPa}$ and $R_{da}=0.287055\,\mathrm{kJ/(kg\,K)}$:

$$
\omega=0.622\frac{\phi p_{\mathrm{sat}}}{p-\phi p_{\mathrm{sat}}},\quad
v_{da}=\frac{R_{da}(T+273.15)(1+1.6078\omega)}p.
$$

With T in °C, $h=1.006T+\omega(2501+1.86T)$ in kJ/kg dry air. Draw your own $T-\omega$ sketch from the calculated coordinates.`;
const baseChart=Object.entries(d.psychChart).map(([rh,points])=>({points,label:'RH '+Number(rh)*100+'%',dashed:rh!=='1'}));
const root=(fn:(x:number)=>number,lo:number,hi:number)=>{for(let i=0;i<65;i++){const m=(lo+hi)/2;if(fn(m)>0)hi=m;else lo=m;}return(lo+hi)/2};
const s0=(T:number)=>.960*Math.log(T)+.00015*T;
const sh=(T:number)=>.960*T+.000075*T*T;
const cvS=(T:number)=>(.960-.287)*Math.log(T)+.00015*T;
const dieselPaths=[
 Array.from({length:41},(_,i)=>{const V=diesel.v[0]*(diesel.v[1]/diesel.v[0])**(i/40);const T=root(T=>cvS(T)-cvS(300)+.287*Math.log(V/diesel.v[0]),250,2000);return [V*1000,100*T/300*diesel.v[0]/V]}),
 [[diesel.v[1]*1000,diesel.p[1]],[diesel.v[2]*1000,diesel.p[2]]],
 Array.from({length:41},(_,i)=>{const V=diesel.v[2]*(diesel.v[3]/diesel.v[2])**(i/40);const T=root(T=>cvS(T)-cvS(diesel.T[2])+.287*Math.log(V/diesel.v[2]),250,2000);return [V*1000,100*T/300*diesel.v[0]/V]}),
 [[diesel.v[3]*1000,diesel.p[3]],[diesel.v[0]*1000,diesel.p[0]]],
];
const reheatTable=`| Keadaan / State | $h$ (kJ/kg) | $s$ (kJ/(kg K)) |
|---|---:|---:|
| 8 MPa, 440°C | ${f(r.states[0].H,4)} | ${f(r.states[0].S,6)} |
| 0.8 MPa, saturated liquid | ${f(sat8[0].H,4)} | ${f(sat8[0].S,6)} |
| 0.8 MPa, saturated vapor | ${f(sat8[1].H,4)} | ${f(sat8[1].S,6)} |
| 0.8 MPa, 400°C | ${f(r.states[2].H,4)} | ${f(r.states[2].S,6)} |
| 10 kPa, saturated liquid | ${f(sat01[0].H,4)} | ${f(sat01[0].S,6)} |
| 10 kPa, saturated vapor | ${f(sat01[1].H,4)} | ${f(sat01[1].S,6)} |
| 8 MPa, $s=s_f$ at 10 kPa | ${f(r.h6,4)} | ${f(sat01[0].S,6)} |

IF97 / CoolProp 8.1.`;
const refrigerantTable=`| Keadaan / State | $h$ (kJ/kg) | $s$ (kJ/(kg K)) |
|---|---:|---:|
| -10°C, saturated vapor | ${f(re.s1.H,4)} | ${f(re.s1.S,6)} |
| 1 MPa, 55°C | ${f(re.s2.H,4)} | ${f(re.s2.S,6)} |
| 1 MPa, $s=s_1$ | ${f(re.s2s.H,4)} | ${f(re.s1.S,6)} |
| 1 MPa, saturated liquid | ${f(re.s3.H,4)} | ${f(re.s3.S,6)} |

HEOS / CoolProp 8.1. $1\\,\\mathrm{TR}=211\\,\\mathrm{kJ/min}$.`;
export const advancedMockSeeds:MockSeed[]=[
{
term:3,number:1,module:8,points:25,title:['Diesel dengan kalor jenis berubah','Diesel with variable specific heats'],
known:['Satu silinder menjalani siklus udara standar Diesel. Kalor masuk pada tekanan tetap dan kalor keluar pada volume tetap.','One cylinder follows an air-standard Diesel cycle. Heat enters at fixed pressure and leaves at fixed volume.'],
inputs:[String.raw`Keadaan awal kompresi: 100 kPa, 300 K, dan 3.20 liter. Rasio kompresi $r=16$, rasio cut-off $r_c=2.0$. Mesin satu silinder empat langkah berjalan pada 2400 rpm.

${airModel}`,String.raw`Compression starts at 100 kPa, 300 K, and 3.20 liters. Compression ratio is $r=16$ and cutoff ratio is $r_c=2.0$. The single-cylinder four-stroke engine runs at 2400 rpm.

${airModelEn}`],
tasks:[['Gambar p-V dan cari suhu keempat keadaan.','Sketch p-V and find all four state temperatures.'],['Cari kerja bersih per siklus dalam kJ.','Find net work per cycle in kJ.'],['Cari efisiensi termal.','Find thermal efficiency.'],['Cari daya mesin dalam kW.','Find engine power in kW.']],
assumptions:[['Udara standar ideal; kompresi dan ekspansi isentropik; kalor jenis mengikuti model yang diberikan.','Ideal air-standard cycle; compression and expansion are isentropic; specific heats follow the supplied model.'],['Satu siklus empat langkah memerlukan dua putaran poros.','One four-stroke cycle requires two shaft revolutions.']],
kind:'diesel',sources:[up3,gas,entropy],
steps:[
{title:['Tentukan volume dan massa','Find volumes and mass'],body:[String.raw`$V_2=V_1/r=0.200$ liter dan $V_3=r_cV_2=0.400$ liter; $V_4=V_1$. Massa tetap $m=p_1V_1/(RT_1)=${f(diesel.m,7)}\,\mathrm{kg}$. Pada p-V, 1 ke 2 dan 3 ke 4 melengkung isentropik; 2 ke 3 horizontal dan 4 ke 1 vertikal.`,String.raw`$V_2=V_1/r=0.200$ liters and $V_3=r_cV_2=0.400$ liters; $V_4=V_1$. Fixed mass is $m=p_1V_1/(RT_1)=${f(diesel.m,7)}\,\mathrm{kg}$. On p-V, 1 to 2 and 3 to 4 are isentropic curves; 2 to 3 is horizontal and 4 to 1 vertical.`],sources:[gas,entropy]},
{title:['Selesaikan suhu isentropik','Solve the isentropic temperatures'],body:[String.raw`Dengan $c_v=0.673+0.00015T$, kompresi memberi $$0.673\ln(T_2/300)+0.00015(T_2-300)=0.287\ln16.$$ Akarnya $T_2=${f(diesel.T[1],3)}\,\mathrm K$. Tekanan tetap memberi $T_3=r_cT_2=${f(diesel.T[2],3)}\,\mathrm K$. Untuk ekspansi, $$0.673\ln(T_4/T_3)+0.00015(T_4-T_3)+0.287\ln(16/2)=0,$$ sehingga $T_4=${f(diesel.T[3],3)}\,\mathrm K$.`,String.raw`With $c_v=0.673+0.00015T$, compression gives $$0.673\ln(T_2/300)+0.00015(T_2-300)=0.287\ln16.$$ Its root is $T_2=${f(diesel.T[1],3)}\,\mathrm K$. Fixed pressure gives $T_3=r_cT_2=${f(diesel.T[2],3)}\,\mathrm K$. Expansion gives $$0.673\ln(T_4/T_3)+0.00015(T_4-T_3)+0.287\ln(16/2)=0,$$ hence $T_4=${f(diesel.T[3],3)}\,\mathrm K$.`],sources:[entropy]},
{title:['Hitung kalor, kerja, dan efisiensi','Find heat, work, and efficiency'],body:[String.raw`Kalor masuk pada tekanan tetap: $q_{\mathrm{in}}=h_3-h_2=${f(diesel.qin,3)}\,\mathrm{kJ/kg}$. Kalor keluar pada volume tetap: $q_{\mathrm{out}}=u_4-u_1=${f(diesel.qout,3)}\,\mathrm{kJ/kg}$. Maka $w_{\mathrm{net}}=${f(diesel.w,3)}\,\mathrm{kJ/kg}$, $W_{\mathrm{cycle}}=mw_{\mathrm{net}}=${f(diesel.cycleWork,4)}\,\mathrm{kJ}$, dan $\eta=w_{\mathrm{net}}/q_{\mathrm{in}}=${f(diesel.eta*100,3)}\%$.`,String.raw`Heat input at fixed pressure is $q_{\mathrm{in}}=h_3-h_2=${f(diesel.qin,3)}\,\mathrm{kJ/kg}$. Heat rejection at fixed volume is $q_{\mathrm{out}}=u_4-u_1=${f(diesel.qout,3)}\,\mathrm{kJ/kg}$. Thus $w_{\mathrm{net}}=${f(diesel.w,3)}\,\mathrm{kJ/kg}$, $W_{\mathrm{cycle}}=mw_{\mathrm{net}}=${f(diesel.cycleWork,4)}\,\mathrm{kJ}$, and $\eta=w_{\mathrm{net}}/q_{\mathrm{in}}=${f(diesel.eta*100,3)}\%$.`],sources:[gas]},
{title:['Ubah siklus menjadi daya','Convert cycles to power'],body:[String.raw`Frekuensi siklus adalah $2400/120=20\,\mathrm{s^{-1}}$. Maka $\dot W=W_{\mathrm{cycle}}(20)=${f(diesel.power,3)}\,\mathrm{kW}$. Membagi rpm dengan 60 saja akan menggandakan daya mesin empat langkah.`,String.raw`Cycle frequency is $2400/120=20\,\mathrm{s^{-1}}$. Therefore $\dot W=W_{\mathrm{cycle}}(20)=${f(diesel.power,3)}\,\mathrm{kW}$. Dividing rpm by 60 alone would double a four-stroke engine’s power.`],sources:[gas]}],
answer:[String.raw`$\boxed{W_{\mathrm{cycle}}=2.1143\,\mathrm{kJ},\ \eta=57.098\%,\ \dot W=42.285\,\mathrm{kW}}$.`,String.raw`$\boxed{W_{\mathrm{cycle}}=2.1143\,\mathrm{kJ},\ \eta=57.098\%,\ \dot W=42.285\,\mathrm{kW}}$.`],
plots:[plot('termo-mock-up3-q1-pv','pv','V\\;(\\mathrm L)','p\\;(\\mathrm{kPa})',diesel.v.flatMap((v,i)=>[v*1000,diesel.p[i]]),['1','2','3','4'],dieselPaths.map((points,i)=>({points,label:(i+1)+' → '+((i+1)%4+1)})),'Siklus Diesel p-V','Kurva memakai model kalor jenis berubah yang sama dengan hitungan; volume adalah volume satu silinder.')],
},
{
term:3,number:2,module:8,points:25,title:['Brayton dengan turbin aktual','Brayton with an actual turbine'],
known:['Kompresor ideal dan turbin aktual bekerja pada siklus Brayton udara standar.','An ideal compressor and an actual turbine operate in an air-standard Brayton cycle.'],
inputs:[String.raw`Keadaan masuk kompresor: 100 kPa dan 300 K. Tekanan keluar kompresor 800 kPa, suhu masuk turbin 1300 K, dan efisiensi isentropik turbin 88%. Kompresor isentropik; pemanas dan pendingin bertekanan tetap.

${airModel}`,String.raw`Compressor inlet conditions are 100 kPa and 300 K. Compressor exit pressure is 800 kPa, turbine inlet temperature is 1300 K, and turbine isentropic efficiency is 88%. Compression is isentropic; heating and cooling occur at fixed pressure.

${airModelEn}`],
tasks:[['Gambar T-s dengan keluaran turbin ideal dan aktual.','Sketch T-s with ideal and actual turbine exits.'],['Cari efisiensi termal.','Find thermal efficiency.'],['Cari rasio kerja balik.','Find back-work ratio.'],['Cari kerja bersih spesifik.','Find net specific work.']],
assumptions:[['Keadaan tunak; kompresor dan turbin adiabatik; beda energi gerak dan potensial kecil.','Steady state; compressor and turbine are adiabatic; kinetic and potential energy changes are negligible.'],['Hanya turbin memiliki rugi isentropik; kalor jenis tetap mengikuti model berubah.','Only the turbine has an isentropic loss; retain the variable-specific-heat model.']],
kind:'brayton',sources:[up3,gas,entropy],
steps:[
{title:['Cari suhu kompresor ideal','Find the ideal compressor temperature'],body:[String.raw`Gunakan $s_2-s_1=0$, jadi $s^\circ(T_2)-s^\circ(300)=R\ln8$. Penyelesaian memberi $T_2=${f(b.T[1],3)}\,\mathrm K$ dan $w_c=h_2-h_1=${f(b.wc,3)}\,\mathrm{kJ/kg}$. Jangan mengganti model ini dengan pangkat rasio tekanan berbasis k konstan.`,String.raw`Use $s_2-s_1=0$, so $s^\circ(T_2)-s^\circ(300)=R\ln8$. Solving gives $T_2=${f(b.T[1],3)}\,\mathrm K$ and $w_c=h_2-h_1=${f(b.wc,3)}\,\mathrm{kJ/kg}$. Do not replace the stated model with a constant-k pressure-ratio power law.`],sources:[entropy,gas]},
{title:['Pisahkan keluaran turbin ideal dan aktual','Separate ideal and actual turbine exits'],body:[String.raw`Ekspansi ideal memberi $s^\circ(T_{4s})-s^\circ(1300)=R\ln(1/8)$, sehingga $T_{4s}=${f(b.T4s,3)}\,\mathrm K$. Kerja aktual $w_t=0.88(h_3-h_{4s})=${f(b.wt,3)}\,\mathrm{kJ/kg}$. Dari $h_4=h_3-w_t$, diperoleh $T_4=${f(b.T[3],3)}\,\mathrm K$. Keluaran aktual lebih panas dan lebih tinggi entropinya.`,String.raw`Ideal expansion gives $s^\circ(T_{4s})-s^\circ(1300)=R\ln(1/8)$, hence $T_{4s}=${f(b.T4s,3)}\,\mathrm K$. Actual work is $w_t=0.88(h_3-h_{4s})=${f(b.wt,3)}\,\mathrm{kJ/kg}$. From $h_4=h_3-w_t$, we get $T_4=${f(b.T[3],3)}\,\mathrm K$. The actual exit is hotter and has higher entropy.`],sources:[entropy]},
{title:['Hitung kalor dan kerja bersih','Find heat input and net work'],body:[String.raw`Kalor masuk $q_{\mathrm{in}}=h_3-h_2=${f(b.qin,3)}\,\mathrm{kJ/kg}$. Kerja bersih $w_{\mathrm{net}}=w_t-w_c=${f(b.w,3)}\,\mathrm{kJ/kg}$. Pada T-s, 1 ke 2 vertikal; 3 ke 4s vertikal; keadaan 4 aktual berada di kanan 4s.`,String.raw`Heat input is $q_{\mathrm{in}}=h_3-h_2=${f(b.qin,3)}\,\mathrm{kJ/kg}$. Net work is $w_{\mathrm{net}}=w_t-w_c=${f(b.w,3)}\,\mathrm{kJ/kg}$. On T-s, 1 to 2 is vertical, as is 3 to 4s; actual state 4 lies right of 4s.`],sources:[flow,gas]},
{title:['Bandingkan efisiensi dan kerja balik','Compare efficiency and back work'],body:[String.raw`$\eta_{\mathrm{th}}=w_{\mathrm{net}}/q_{\mathrm{in}}=${f(b.eta*100,3)}\%$ dan $\mathrm{BWR}=w_c/w_t=${f(b.bwr,5)}$. Rasio kerja balik memakai kerja turbin sebagai penyebut, bukan kerja bersih.`,String.raw`$\eta_{\mathrm{th}}=w_{\mathrm{net}}/q_{\mathrm{in}}=${f(b.eta*100,3)}\%$ and $\mathrm{BWR}=w_c/w_t=${f(b.bwr,5)}$. Back-work ratio uses turbine work as its denominator, not net work.`],sources:[gas]}],
answer:[String.raw`$\boxed{\eta=34.229\%,\ \mathrm{BWR}=0.45978,\ w_{\mathrm{net}}=286.279\,\mathrm{kJ/kg}}$.`,String.raw`$\boxed{\eta=34.229\%,\ \mathrm{BWR}=0.45978,\ w_{\mathrm{net}}=286.279\,\mathrm{kJ/kg}}$.`],
plots:[plot('termo-mock-up3-q2-ts','ts','s-s_1\\;(\\mathrm{kJ/(kg\\,K)})','T\\;(\\mathrm K)',[...b.T.flatMap((T,i)=>[b.s[i],T]),b.s[2],b.T4s],['1','2','3','4','4s'],[
{points:[[0,300],[0,b.T[1]]],label:'1 → 2'},
{points:Array.from({length:31},(_,i)=>{const T=b.T[1]+(1300-b.T[1])*i/30;return[s0(T)-s0(300)-.287*Math.log(8),T]}),label:'2 → 3'},
{points:[[b.s[2],1300],[b.s[2],b.T4s]],label:'3 → 4s',dashed:true},
{points:Array.from({length:31},(_,i)=>{const T=b.T[3]+(300-b.T[3])*i/30;return[s0(T)-s0(300),T]}),label:'4 → 1'}],'Siklus Brayton T-s','Lintasan aktual turbin tidak ditentukan di antara titik 3 dan 4. Kurva tekanan tetap serta lintasan ideal berasal dari model sifat yang diberikan.')],
},
{
term:3,number:3,module:7,points:25,title:['Rankine dengan pemanasan ulang','Rankine with reheat'],
known:['Uap berekspansi melalui dua turbin, dengan pemanasan ulang di antaranya.','Steam expands through two turbine stages with reheat between them.'],
inputs:[String.raw`Siklus Rankine ideal memakai air. Keadaan 1 masuk turbin tekanan tinggi pada 8 MPa dan 440°C. Ekspansi 1 ke 2 berakhir pada 0.8 MPa. Pemanas ulang membawa keadaan 3 ke 400°C pada 0.8 MPa. Turbin kedua berekspansi ke 10 kPa pada keadaan 4. Kondensor memberi cair jenuh keadaan 5; pompa ideal memberi keadaan 6 pada 8 MPa. Gunakan data berikut.`,String.raw`An ideal water Rankine cycle enters the high-pressure turbine at state 1, 8 MPa and 440°C. Expansion to state 2 ends at 0.8 MPa. Reheat brings state 3 to 400°C at 0.8 MPa. The second turbine expands to state 4 at 10 kPa. The condenser delivers saturated liquid at state 5; an ideal pump produces state 6 at 8 MPa. Use the following data.`],table:reheatTable,
tasks:[['Gambar siklus T-s, termasuk dua tahap turbin dan pemanas ulang.','Sketch T-s, including both turbine stages and the reheater.'],['Cari kalor boiler dan pemanas ulang per kg uap, lalu jumlahkan.','Find boiler and reheater heat per kilogram of steam, then add them.'],['Periksa kerja bersih dan efisiensi sebagai cek neraca.','Check net work and efficiency as an energy-balance check.']],
assumptions:[['Tiap komponen tunak; turbin dan pompa isentropik; penukar kalor tidak kehilangan tekanan.','Each component is steady; turbines and pump are isentropic; heat exchangers have no pressure loss.'],['Gunakan sifat pompa ideal dari tabel yang tersedia agar model sifat tetap konsisten.','Use the supplied ideal-pump property value to keep the property model consistent.']],
kind:'rankine',data:{reheat:1},sources:[up3,rank,entropy,propertySource],
steps:[
{title:['Cari sifat setelah dua ekspansi','Find properties after both expansions'],body:[String.raw`Untuk turbin pertama $s_2=s_1$. Pada 0.8 MPa, gunakan $x_2=(s_1-s_f)/(s_g-s_f)$ lalu $h_2=h_f+x_2(h_g-h_f)=${f(r.states[1].H,4)}\,\mathrm{kJ/kg}$. Turbin kedua memakai $s_4=s_3$ pada 10 kPa, sehingga $h_4=${f(r.states[3].H,4)}\,\mathrm{kJ/kg}$. Pemanasan ulang meningkatkan entropi antara 2 dan 3.`,String.raw`For the first turbine, $s_2=s_1$. At 0.8 MPa, use $x_2=(s_1-s_f)/(s_g-s_f)$, then $h_2=h_f+x_2(h_g-h_f)=${f(r.states[1].H,4)}\,\mathrm{kJ/kg}$. The second turbine uses $s_4=s_3$ at 10 kPa, giving $h_4=${f(r.states[3].H,4)}\,\mathrm{kJ/kg}$. Reheat increases entropy from 2 to 3.`],sources:[entropy,propertySource]},
{title:['Jumlahkan dua pemasukan kalor','Add both heat inputs'],body:[String.raw`Boiler memanaskan dari 6 ke 1: $q_B=h_1-h_6=${f(r.states[0].H-r.h6,3)}\,\mathrm{kJ/kg}$. Pemanas ulang memberi $q_{RH}=h_3-h_2=${f(r.states[2].H-r.states[1].H,3)}\,\mathrm{kJ/kg}$. Maka $q_{\mathrm{in}}=q_B+q_{RH}=${f(r.qin,3)}\,\mathrm{kJ/kg}$.`,String.raw`The boiler heats from 6 to 1: $q_B=h_1-h_6=${f(r.states[0].H-r.h6,3)}\,\mathrm{kJ/kg}$. The reheater adds $q_{RH}=h_3-h_2=${f(r.states[2].H-r.states[1].H,3)}\,\mathrm{kJ/kg}$. Thus $q_{\mathrm{in}}=q_B+q_{RH}=${f(r.qin,3)}\,\mathrm{kJ/kg}$.`],sources:[rank,flow]},
{title:['Tutup neraca seluruh siklus','Close the whole-cycle balance'],body:[String.raw`Kerja bersih $w_{\mathrm{net}}=(h_1-h_2)+(h_3-h_4)-(h_6-h_5)=${f(r.w,3)}\,\mathrm{kJ/kg}$. Kondensor melepas $q_{\mathrm{out}}=h_4-h_5=${f(r.states[3].H-r.states[4].H,3)}\,\mathrm{kJ/kg}$. Selisih kalor cocok dengan kerja bersih, dan $\eta=w_{\mathrm{net}}/q_{\mathrm{in}}=${f(r.w/r.qin*100,3)}\%$.`,String.raw`Net work is $w_{\mathrm{net}}=(h_1-h_2)+(h_3-h_4)-(h_6-h_5)=${f(r.w,3)}\,\mathrm{kJ/kg}$. The condenser rejects $q_{\mathrm{out}}=h_4-h_5=${f(r.states[3].H-r.states[4].H,3)}\,\mathrm{kJ/kg}$. The heat difference matches net work, and $\eta=w_{\mathrm{net}}/q_{\mathrm{in}}=${f(r.w/r.qin*100,3)}\%$.`],sources:[rank,flow]}],
answer:[String.raw`$\boxed{q_{\mathrm{in}}=${f(r.qin,3)}\,\mathrm{kJ/kg}}$, terdiri dari boiler $${f(r.states[0].H-r.h6,3)}$ dan pemanas ulang $${f(r.states[2].H-r.states[1].H,3)}\,\mathrm{kJ/kg}$. Efisiensi $${f(r.w/r.qin*100,3)}\%$.`,String.raw`$\boxed{q_{\mathrm{in}}=${f(r.qin,3)}\,\mathrm{kJ/kg}}$, comprising boiler heat $${f(r.states[0].H-r.h6,3)}$ and reheat $${f(r.states[2].H-r.states[1].H,3)}\,\mathrm{kJ/kg}$. Efficiency is $${f(r.w/r.qin*100,3)}\%$.`],
plots:[plot('termo-mock-up3-q3-ts','ts','s\\;(\\mathrm{kJ/(kg\\,K)})','T\\;(\\mathrm K)',r.states.flatMap(v=>[v.S,v.T]),['1','2','3','4','5','6'],d.rankineCurves.map((points,i)=>({points,label:(i+1)+' → '+((i+1)%6+1)})),'Rankine T-s','Kurva dari IF97 memakai keadaan yang sama dengan tabel. Keadaan 5 dan 6 berdekatan karena kerja pompa relatif kecil.')],
},
{
term:3,number:4,module:9,points:25,title:['Kapasitas dan kebocoran refrigeran','Cooling capacity and refrigerant leakage'],
known:['Siklus kompresi uap R-134a memakai kompresor aktual dan katup ekspansi.','An R-134a vapor-compression cycle uses an actual compressor and an expansion valve.'],
inputs:[String.raw`R-134a masuk kompresor sebagai uap jenuh pada -10°C dan keluar pada 1 MPa, 55°C. Kondensor mengeluarkan cair jenuh pada 1 MPa. Laju massa $0.120\,\mathrm{kg/s}$. Gunakan tabel berikut.`,String.raw`R-134a enters the compressor as saturated vapor at -10°C and exits at 1 MPa, 55°C. The condenser delivers saturated liquid at 1 MPa. Mass flow is $0.120\,\mathrm{kg/s}$. Use the table below.`],table:refrigerantTable,
tasks:[['Cari daya masuk kompresor.','Find compressor input power.'],['Cari efisiensi isentropik kompresor.','Find compressor isentropic efficiency.'],['Cari kapasitas pendinginan dalam kW dan ton refrigerasi.','Find cooling capacity in kW and tons of refrigeration.'],['Cari COP.','Find COP.'],['Jika laju massa turun 20%, bedakan prediksi dengan entalpi tetap dari dampak kebocoran nyata.','If mass flow drops 20%, distinguish the fixed-enthalpy prediction from a real leak’s effects.']],
assumptions:[['Tiap alat tunak; kompresor dan katup adiabatik; energi gerak dan potensial kecil.','Each component is steady; compressor and valve are adiabatic; kinetic and potential energies are negligible.'],['Katup tanpa kerja memberi h4 = h3; rugi tekanan penukar kalor diabaikan.','The no-work valve gives h4 = h3; heat-exchanger pressure drops are negligible.']],
kind:'refrigeration',sources:[up3,refr,entropy,propertySource],
steps:[
{title:['Cari daya dan acuan isentropik','Find power and the isentropic reference'],body:[String.raw`Daya masuk $\dot W_c=\dot m(h_2-h_1)=${f(re.w,4)}\,\mathrm{kW}$. Keadaan 2s memakai tekanan keluar yang sama serta $s_{2s}=s_1$. Maka $\eta_c=(h_{2s}-h_1)/(h_2-h_1)=${f(re.eta*100,3)}\%$. Urutan pembilang ini berlawanan dengan efisiensi turbin.`,String.raw`Input power is $\dot W_c=\dot m(h_2-h_1)=${f(re.w,4)}\,\mathrm{kW}$. State 2s uses the same outlet pressure and $s_{2s}=s_1$. Thus $\eta_c=(h_{2s}-h_1)/(h_2-h_1)=${f(re.eta*100,3)}\%$. This numerator ordering differs from turbine efficiency.`],sources:[refr,entropy,propertySource]},
{title:['Hitung kapasitas evaporator','Find evaporator capacity'],body:[String.raw`Katup memberi $h_4=h_3$. Kapasitas $\dot Q_L=\dot m(h_1-h_4)=${f(re.q,4)}\,\mathrm{kW}$. Karena 1 TR = 211 kJ/min, kapasitas dalam TR adalah $60\dot Q_L/211=${f(re.q*60/211,4)}$.`,String.raw`The valve gives $h_4=h_3$. Cooling capacity is $\dot Q_L=\dot m(h_1-h_4)=${f(re.q,4)}\,\mathrm{kW}$. Since 1 TR = 211 kJ/min, capacity in TR is $60\dot Q_L/211=${f(re.q*60/211,4)}$.`],sources:[refr]},
{title:['Cari COP dan cek neraca','Find COP and check the balance'],body:[String.raw`$\mathrm{COP}_R=\dot Q_L/\dot W_c=${f(re.cop,4)}$. Kalor kondensor $\dot Q_H=\dot Q_L+\dot W_c=${f(re.q+re.w,4)}\,\mathrm{kW}$. COP tidak memiliki satuan dan bukan efisiensi pembangkitan kerja.`,String.raw`$\mathrm{COP}_R=\dot Q_L/\dot W_c=${f(re.cop,4)}$. Condenser heat is $\dot Q_H=\dot Q_L+\dot W_c=${f(re.q+re.w,4)}\,\mathrm{kW}$. COP is dimensionless and is not a work-generation efficiency.`],sources:[refr]},
{title:['Pisahkan model laju massa dari kebocoran nyata','Separate mass-flow scaling from a real leak'],body:[String.raw`Jika semua entalpi tetap, $\dot Q_L$ dan $\dot W_c$ turun 20%, menjadi $${f(re.q*.8,3)}$ dan $${f(re.w*.8,3)}\,\mathrm{kW}$; COP tetap. Kebocoran nyata dapat mengubah tekanan hisap, superheat, pendinginan kompresor, serta keadaan keluar. Tanpa data tambahan, penurunan laju massa saja tidak menentukan COP atau suhu kompresor yang baru.`,String.raw`If every enthalpy stays fixed, $\dot Q_L$ and $\dot W_c$ drop 20% to $${f(re.q*.8,3)}$ and $${f(re.w*.8,3)}\,\mathrm{kW}$; COP stays fixed. A real leak can change suction pressure, superheat, compressor cooling, and exit states. A mass-flow drop alone cannot determine the new COP or compressor temperature.`],sources:[refr]}],
answer:[String.raw`$\boxed{\dot W_c=5.2288\,\mathrm{kW},\ \eta_c=76.803\%}$; $\boxed{\dot Q_L=16.4603\,\mathrm{kW}=4.6807\,\mathrm{TR},\ \mathrm{COP}=3.1480}$.`,String.raw`$\boxed{\dot W_c=5.2288\,\mathrm{kW},\ \eta_c=76.803\%}$; $\boxed{\dot Q_L=16.4603\,\mathrm{kW}=4.6807\,\mathrm{TR},\ \mathrm{COP}=3.1480}$.`],
},
{
term:4,number:1,module:11,points:25,title:['Campur dua aliran udara lembap','Mix two moist-air streams'],
known:['Dua aliran udara bercampur adiabatik pada tekanan yang sama. Laju volume berbeda dari laju massa udara kering.','Two moist-air streams mix adiabatically at one pressure. Volume flow differs from dry-air mass flow.'],
inputs:[String.raw`Aliran 1: 12°C, $\omega_1=0.004\,\mathrm{kg_v/kg_{da}}$, dan 80 m³/min. Aliran 2: 32°C, RH 55%, dan 50 m³/min. Ambil $p_{\mathrm{sat}}(32^\circ\mathrm C)=${f(mix.psat32,6)}\,\mathrm{kPa}$. Tidak ada kondensasi.

${psy}`,String.raw`Stream 1 is at 12°C, $\omega_1=0.004\,\mathrm{kg_v/kg_{da}}$, and 80 m³/min. Stream 2 is at 32°C, RH 55%, and 50 m³/min. Use $p_{\mathrm{sat}}(32^\circ\mathrm C)=${f(mix.psat32,6)}\,\mathrm{kPa}$. No condensation occurs.

${psyEn}`],
tasks:[['Cari laju massa udara kering tiap aliran dan rasio kelembapan hasil campur.','Find each dry-air mass flow and the mixed humidity ratio.'],['Gambar kedua keadaan masuk dan hasil campur pada T-omega.','Plot both inlets and the mixed state on T-omega.'],['Cari suhu campuran dari neraca energi dan cocokkan posisi pada sketsa.','Find mixture temperature from the energy balance and check its sketch position.']],
assumptions:[['Campuran gas ideal pada tekanan atmosfer; aliran tunak dan adiabatik.','Ideal-gas mixture at atmospheric pressure; steady adiabatic flow.'],['Tidak ada kerja, kondensasi, atau perubahan energi gerak/potensial yang berarti.','No work, condensation, or significant kinetic or potential energy change.']],
kind:'mixing',sources:[uas,moist,propertySource],
steps:[
{title:['Ubah debit volume menjadi massa kering','Convert volume flow to dry-air mass'],body:[String.raw`Dari tekanan parsial, $\omega_2=${f(mix.w2,7)}\,\mathrm{kg_v/kg_{da}}$. Gunakan volume spesifik tiap keadaan: $\dot m_{da,1}=\dot V_1/v_{da,1}=${f(mix.m1,4)}$ dan $\dot m_{da,2}=${f(mix.m2,4)}\,\mathrm{kg_{da}/min}$. Debit volume tidak boleh langsung menjadi bobot rata-rata.`,String.raw`The partial-pressure relation gives $\omega_2=${f(mix.w2,7)}\,\mathrm{kg_v/kg_{da}}$. Use each state’s specific volume: $\dot m_{da,1}=\dot V_1/v_{da,1}=${f(mix.m1,4)}$ and $\dot m_{da,2}=${f(mix.m2,4)}\,\mathrm{kg_{da}/min}$. Volume flows cannot directly serve as averaging weights.`],sources:[moist,propertySource]},
{title:['Tutup neraca air','Close the water balance'],body:[String.raw`Neraca udara kering memberi $\dot m_3=\dot m_1+\dot m_2$. Neraca uap memberi $$\omega_3=\frac{\dot m_1\omega_1+\dot m_2\omega_2}{\dot m_1+\dot m_2}=${f(mix.w3,7)}\,\mathrm{kg_v/kg_{da}}.$$ Nilai berada di antara kedua kelembapan masuk.`,String.raw`The dry-air balance gives $\dot m_3=\dot m_1+\dot m_2$. The vapor balance gives $$\omega_3=\frac{\dot m_1\omega_1+\dot m_2\omega_2}{\dot m_1+\dot m_2}=${f(mix.w3,7)}\,\mathrm{kg_v/kg_{da}}.$$ The result lies between both inlet humidity ratios.`],sources:[moist]},
{title:['Cari entalpi dan suhu campuran','Find mixture enthalpy and temperature'],body:[String.raw`$h_1=${f(mix.h1,4)}$ dan $h_2=${f(mix.h2,4)}\,\mathrm{kJ/kg_{da}}$. Neraca adiabatik memberi $h_3=(\dot m_1h_1+\dot m_2h_2)/(\dot m_1+\dot m_2)=${f(mix.h3,4)}$. Lalu $$T_3=\frac{h_3-2501\omega_3}{1.006+1.86\omega_3}=${f(mix.T3,3)}^\circ\mathrm C.$$ Titik hasil berada lebih dekat aliran 1 karena massa keringnya lebih besar.`,String.raw`$h_1=${f(mix.h1,4)}$ and $h_2=${f(mix.h2,4)}\,\mathrm{kJ/kg_{da}}$. The adiabatic balance gives $h_3=(\dot m_1h_1+\dot m_2h_2)/(\dot m_1+\dot m_2)=${f(mix.h3,4)}$. Then $$T_3=\frac{h_3-2501\omega_3}{1.006+1.86\omega_3}=${f(mix.T3,3)}^\circ\mathrm C.$$ The mixture lies closer to stream 1 because its dry-air mass flow is larger.`],sources:[moist]},
{title:['Tandai dan periksa keadaan','Plot and check the state'],body:[String.raw`Tandai $(12,4.000)$, $(32,16.495)$, dan $(19.388,8.549)$ pada sumbu T (°C) dan $\omega$ (g/kg udara kering). Campuran berada di bawah garis jenuh; RH sekitar 61.0%, jadi asumsi tanpa kondensasi konsisten. Kurva campur mengikuti h dan omega tertimbang; garis T-omega lurus hanya pendekatan.`,String.raw`Mark $(12,4.000)$, $(32,16.495)$, and $(19.388,8.549)$ on T (°C) and $\omega$ (g/kg dry air) axes. The mixture lies below saturation at roughly 61.0% RH, consistent with no condensation. The mixing curve follows weighted h and omega; a straight T-omega line is an approximation.`],sources:[moist,propertySource]}],
answer:[String.raw`$\boxed{\omega_3=0.0085494\,\mathrm{kg_v/kg_{da}},\quad T_3=19.388^\circ\mathrm C}$.`,String.raw`$\boxed{\omega_3=0.0085494\,\mathrm{kg_v/kg_{da}},\quad T_3=19.388^\circ\mathrm C}$.`],
plots:[plot('termo-mock-up4-q1-psych','psychrometric','T\\;(^\\circ\\mathrm C)','\\omega\\;(\\mathrm{g_v/kg_{da}})',[12,4,32,mix.w2*1000,mix.T3,mix.w3*1000],['1','2','3'],[...baseChart,{points:Array.from({length:41},(_,i)=>{const a=i/40,w=.004*(1-a)+mix.w2*a,h=mix.h1*(1-a)+mix.h2*a;return[(h-2501*w)/(1.006+1.86*w),1000*w]}),label:'Mix'}],'Pencampuran udara','Bagan hasil hitung pada 101.325 kPa. Kurva RH memakai tekanan jenuh IF97; koordinat campur memakai neraca yang sama dengan jawaban.')],
},
{
term:4,number:2,module:11,points:25,title:['Pendinginan dengan pengembunan','Cooling with condensation'],
known:['Koil mendinginkan udara lembap hingga jenuh dan mengeluarkan air cair melalui saluran terpisah.','A coil cools moist air to saturation and drains liquid water separately.'],
inputs:[String.raw`Udara masuk pada 34°C, RH 60%, dan 1 atm. Udara jenuh serta kondensat keluar pada 14°C. Ambil $p_{\mathrm{sat}}(34^\circ\mathrm C)=${f(cool.psat34,6)}$ dan $p_{\mathrm{sat}}(14^\circ\mathrm C)=${f(cool.psat14,6)}\,\mathrm{kPa}$. Entalpi kondensat relatif 0°C ialah $h_f=4.186(14)=58.604\,\mathrm{kJ/kg}$.

${psy}`,String.raw`Air enters at 34°C, RH 60%, and 1 atm. Saturated air and condensate leave at 14°C. Use $p_{\mathrm{sat}}(34^\circ\mathrm C)=${f(cool.psat34,6)}$ and $p_{\mathrm{sat}}(14^\circ\mathrm C)=${f(cool.psat14,6)}\,\mathrm{kPa}$. Condensate enthalpy relative to 0°C is $h_f=4.186(14)=58.604\,\mathrm{kJ/kg}$.

${psyEn}`],
tasks:[['Tandai masuk dan keluar pada T-omega.','Mark inlet and outlet on T-omega.'],['Cari kalor keluar per kg udara kering.','Find heat rejected per kg dry air.'],['Cari kondensat per kg udara kering.','Find condensate per kg dry air.']],
assumptions:[['Aliran tunak tanpa kerja; beda energi gerak/potensial kecil.','Steady flow with no work; kinetic and potential energy changes are negligible.'],['Udara keluar jenuh; seluruh kondensat keluar pada 14°C dengan acuan entalpi yang sama.','Exit air is saturated; all condensate leaves at 14°C using the same enthalpy reference.']],
kind:'dehumidifier',sources:[uas,moist,propertySource],
steps:[
{title:['Cari dua rasio kelembapan','Find both humidity ratios'],body:[String.raw`Gunakan RH 0.60 pada masuk dan RH 1 pada keluar. Hasilnya $\omega_1=${f(cool.w1,7)}$ dan $\omega_2=${f(cool.w2,7)}\,\mathrm{kg_v/kg_{da}}$. Pada T-omega, keadaan bergerak dari $(34,20.250)$ ke $(14,9.973)$, berakhir pada garis jenuh.`,String.raw`Use RH 0.60 at the inlet and RH 1 at the outlet. We get $\omega_1=${f(cool.w1,7)}$ and $\omega_2=${f(cool.w2,7)}\,\mathrm{kg_v/kg_{da}}$. On T-omega, the states move from $(34,20.250)$ to $(14,9.973)$, ending on saturation.`],sources:[moist,propertySource]},
{title:['Hitung massa kondensat','Calculate condensate mass'],body:[String.raw`Pada basis 1 kg udara kering, neraca air memberi $m_{\mathrm{cond}}=\omega_1-\omega_2=${f(cool.condensate,7)}\,\mathrm{kg/kg_{da}}$. Nilai positif berarti sebagian uap keluar sebagai cairan.`,String.raw`On a 1 kg dry-air basis, the water balance gives $m_{\mathrm{cond}}=\omega_1-\omega_2=${f(cool.condensate,7)}\,\mathrm{kg/kg_{da}}$. The positive value means some inlet vapor leaves as liquid.`],sources:[moist]},
{title:['Sertakan entalpi air yang keluar','Include the liquid outlet enthalpy'],body:[String.raw`Entalpi udara lembap: $h_1=${f(cool.h1,4)}$ dan $h_2=${f(cool.h2,4)}\,\mathrm{kJ/kg_{da}}$. Neraca memberi $$q_{\mathrm{out}}=h_1-h_2-(\omega_1-\omega_2)h_f=${f(cool.qout,4)}\,\mathrm{kJ/kg_{da}}.$$ Suku cairan mengurangi kalor koil karena air membawa energi keluar sendiri.`,String.raw`Moist-air enthalpies are $h_1=${f(cool.h1,4)}$ and $h_2=${f(cool.h2,4)}\,\mathrm{kJ/kg_{da}}$. The balance gives $$q_{\mathrm{out}}=h_1-h_2-(\omega_1-\omega_2)h_f=${f(cool.qout,4)}\,\mathrm{kJ/kg_{da}}.$$ The liquid term reduces coil heat removal because the drain carries energy out separately.`],sources:[moist]}],
answer:[String.raw`$\boxed{q_{\mathrm{out}}=46.2430\,\mathrm{kJ/kg_{da}},\quad m_{\mathrm{cond}}=0.0102776\,\mathrm{kg/kg_{da}}}$.`,String.raw`$\boxed{q_{\mathrm{out}}=46.2430\,\mathrm{kJ/kg_{da}},\quad m_{\mathrm{cond}}=0.0102776\,\mathrm{kg/kg_{da}}}$.`],
plots:[plot('termo-mock-up4-q2-psych','psychrometric','T\\;(^\\circ\\mathrm C)','\\omega\\;(\\mathrm{g_v/kg_{da}})',[34,cool.w1*1000,14,cool.w2*1000],['1','2'],baseChart,'Keadaan udara dan garis jenuh','Bagan hasil hitung pada 101.325 kPa. Dua titik menentukan neraca; lintasan koil di antaranya memerlukan model perpindahan panas tambahan.')],
},
{
term:4,number:3,module:12,points:25,title:['Daya turbin gas dengan udara berlebih','Gas-turbine output with excess air'],
known:['Batas sistem melingkupi kompresor, pembakar, dan turbin. Metana dan udara masuk pada keadaan acuan; gas buang keluar panas.','The system encloses compressor, combustor, and turbine. Methane and air enter at the reference state; hot exhaust leaves.'],
inputs:[String.raw`Metana dan udara masuk pada 298.15 K, 1 atm. Pembakaran lengkap memakai 250% udara teoretis. Gas buang keluar pada 850 K. Kalor keluar sama dengan 8% kerja bersih yang dihasilkan. Basis: 1 kmol bahan bakar. Gunakan udara $\mathrm{O_2}+3.76\mathrm{N_2}$.

${hfTable}

| Gas | $\bar h^\circ(850)-\bar h^\circ(298.15)$ (kJ/kmol) |
|---|---:|
| CO2 | ${f(burn.dh850.CO2,3)} |
| H2O(g) | ${f(burn.dh850.H2O,3)} |
| O2 | ${f(burn.dh850.O2,3)} |
| N2 | ${f(burn.dh850.N2,3)} |

Data tambahan NIST Shomate; air dalam produk berupa uap.`,String.raw`Methane and air enter at 298.15 K, 1 atm. Complete combustion uses 250% theoretical air. Exhaust leaves at 850 K. Heat loss equals 8% of net work output. Use a basis of 1 kmol fuel and air as $\mathrm{O_2}+3.76\mathrm{N_2}$.

${hfTable}

| Gas | $\bar h^\circ(850)-\bar h^\circ(298.15)$ (kJ/kmol) |
|---|---:|
| CO2 | ${f(burn.dh850.CO2,3)} |
| H2O(g) | ${f(burn.dh850.H2O,3)} |
| O2 | ${f(burn.dh850.O2,3)} |
| N2 | ${f(burn.dh850.N2,3)} |

Supplemental NIST Shomate data; product water is vapor.`],
tasks:[['Tulis reaksi pada udara teoretis dan pada 250% udara teoretis.','Write reactions for theoretical air and 250% theoretical air.'],['Gambar komponen utama dan batas sistem keseluruhan.','Draw the main components and whole-system boundary.'],['Cari kerja bersih dalam kJ per kmol bahan bakar; jelaskan data yang dibutuhkan untuk daya kW.','Find net work in kJ per kmol fuel; explain what is needed to obtain power in kW.']],
assumptions:[['Pembakaran lengkap tanpa disosiasi; gas ideal; aliran tunak.','Complete combustion without dissociation; ideal gases; steady flow.'],['Beda energi gerak dan potensial kecil; kalor keluar memiliki tanda negatif pada neraca.','Kinetic and potential energy changes are negligible; heat loss is negative in the balance.']],
kind:'gas-turbine',data:{labels:JSON.stringify({in:String.raw`\mathrm{CH_4}`})},sources:[uas,combustion,...nistSources],
steps:[
{title:['Seimbangkan reaksi dan udara sisa','Balance reaction and excess air'],body:[String.raw`Udara teoretis memberi $\mathrm{CH_4}+2(\mathrm{O_2}+3.76\mathrm{N_2})\to\mathrm{CO_2}+2\mathrm{H_2O}+7.52\mathrm{N_2}$. Pada 250%, oksigen masuk 5 kmol: $$\mathrm{CH_4}+5\mathrm{O_2}+18.8\mathrm{N_2}\to\mathrm{CO_2}+2\mathrm{H_2O}+3\mathrm{O_2}+18.8\mathrm{N_2}.$$ Udara berlebihnya 150%, bukan 250%.`,String.raw`Theoretical air gives $\mathrm{CH_4}+2(\mathrm{O_2}+3.76\mathrm{N_2})\to\mathrm{CO_2}+2\mathrm{H_2O}+7.52\mathrm{N_2}$. At 250%, oxygen input is 5 kmol: $$\mathrm{CH_4}+5\mathrm{O_2}+18.8\mathrm{N_2}\to\mathrm{CO_2}+2\mathrm{H_2O}+3\mathrm{O_2}+18.8\mathrm{N_2}.$$ Excess air is 150%, not 250%.`],sources:[combustion]},
{title:['Pilih batas seluruh pembangkit','Choose the whole-plant boundary'],body:['Urutan alat: udara ke kompresor, lalu pembakar yang juga menerima bahan bakar, kemudian turbin dan saluran buang. Batas keseluruhan melintasi udara, bahan bakar, gas buang, kalor keluar, serta kerja bersih. Kerja kompresor dan turbin tidak perlu dihitung sendiri dari data yang tersedia.','The sequence is air compressor, combustor with a separate fuel inlet, then turbine and exhaust. The whole boundary crosses air, fuel, exhaust, heat loss, and net work. Separate compressor and turbine work cannot be determined from the supplied data and is not needed.'],sources:[flow,combustion]},
{title:['Susun entalpi reaktan dan produk','Assemble reactant and product enthalpies'],body:[String.raw`Reaktan masuk pada 298.15 K, jadi kenaikan entalpi sensibelnya nol dan $H_R=-74873.1\,\mathrm{kJ/kmol_{fuel}}$. Produk memakai $H_P=\sum n_i(\bar h_{f,i}^\circ+\Delta\bar h_i)=${f(burn.hp,3)}\,\mathrm{kJ/kmol_{fuel}}$. Sertakan oksigen sisa dan nitrogen walau entalpi pembentukannya nol; keduanya tetap punya entalpi sensibel.`,String.raw`Reactants enter at 298.15 K, so their sensible enthalpy increments are zero and $H_R=-74873.1\,\mathrm{kJ/kmol_{fuel}}$. Products use $H_P=\sum n_i(\bar h_{f,i}^\circ+\Delta\bar h_i)=${f(burn.hp,3)}\,\mathrm{kJ/kmol_{fuel}}$. Include excess oxygen and nitrogen: zero formation enthalpy does not imply zero sensible enthalpy.`],sources:[combustion,...nistSources]},
{title:['Selesaikan kerja dengan rugi kalor','Solve work with heat loss'],body:[String.raw`Neraca $Q-W=H_P-H_R$ dan $Q=-0.08W$ memberi $1.08W=H_R-H_P=${f(burn.available,3)}$. Maka $W=${f(burn.work,3)}\,\mathrm{kJ/kmol_{fuel}}$ dan kalor keluar $${f(burn.heatLoss,3)}\,\mathrm{kJ/kmol_{fuel}}$. Daya kW memerlukan laju mol bahan bakar dalam kmol/s.`,String.raw`The balance $Q-W=H_P-H_R$ with $Q=-0.08W$ gives $1.08W=H_R-H_P=${f(burn.available,3)}$. Thus $W=${f(burn.work,3)}\,\mathrm{kJ/kmol_{fuel}}$ and heat loss is $${f(burn.heatLoss,3)}\,\mathrm{kJ/kmol_{fuel}}$. Power in kW requires fuel molar flow in kmol/s.`],sources:[combustion,flow]}],
answer:[String.raw`$\boxed{W_{\mathrm{net}}=344272.923\,\mathrm{kJ/kmol_{fuel}}}$. Daya adalah hasil ini dikali laju bahan bakar dalam kmol/s.`,String.raw`$\boxed{W_{\mathrm{net}}=344272.923\,\mathrm{kJ/kmol_{fuel}}}$. Power equals this value times fuel flow in kmol/s.`],
},
{
term:4,number:4,module:12,points:25,title:['Suhu nyala adiabatik etana','Adiabatic ethane flame temperature'],
known:['Etana pada suhu ruang bereaksi dengan udara teoretis yang sudah dipanaskan. Reaktor terisolasi tidak memiliki kerja poros atau kalor keluar.','Room-temperature ethane reacts with preheated theoretical air. The insulated reactor has no shaft work or heat loss.'],
inputs:[String.raw`Etana $\mathrm{C_2H_6}$ masuk pada 298.15 K. Udara kering masuk pada ${flame.inletAirTemperature} K; semua aliran bertekanan 1 atm. Reaksi berlangsung lengkap dengan udara teoretis, tanpa disosiasi. Cari suhu produk. Gunakan entalpi pembentukan dan tabel entalpi sensibel berikut; interpolasi linear diizinkan.

Pada ${flame.inletAirTemperature} K, entalpi sensibel relatif 298.15 K adalah $\Delta\bar h_{O_2}=${f(flame.inletAirSpeciesSensible.O2,3)}$ dan $\Delta\bar h_{N_2}=${f(flame.inletAirSpeciesSensible.N2,3)}\,\mathrm{kJ/kmol}$.

${hfTable}`,String.raw`Ethane $\mathrm{C_2H_6}$ enters at 298.15 K. Dry air enters at ${flame.inletAirTemperature} K; all streams are at 1 atm. Combustion is complete with theoretical air and no dissociation. Find product temperature using formation enthalpies and the sensible-enthalpy table below; linear interpolation is allowed.

At ${flame.inletAirTemperature} K, sensible enthalpies relative to 298.15 K are $\Delta\bar h_{O_2}=${f(flame.inletAirSpeciesSensible.O2,3)}$ and $\Delta\bar h_{N_2}=${f(flame.inletAirSpeciesSensible.N2,3)}\,\mathrm{kJ/kmol}$.

${hfTable}`],
table:String.raw`| $T$ (K) | $\Delta\bar h_{CO2}$ | $\Delta\bar h_{H2O(g)}$ | $\Delta\bar h_{N2}$ |
|---|---:|---:|---:|
${Object.entries(flame.table).map(([T,v])=>'| '+T+' | '+f(v.CO2,3)+' | '+f(v.H2O,3)+' | '+f(v.N2,3)+' |').join('\n')}

$\Delta\bar h$ dalam / in kJ/kmol, relatif / relative to 298.15 K. NIST Shomate.`,
tasks:[['Tulis reaksi setimbang dan neraca energi reaktor.','Write the balanced reaction and reactor energy balance.'],['Cari suhu nyala dalam K dan °R memakai tabel.','Find flame temperature in K and °R from the table.'],['Jelaskan dampak udara berlebih serta batas asumsi tanpa disosiasi.','Explain the effect of excess air and the limit of the no-dissociation assumption.']],
assumptions:[['Adiabatik tunak, tanpa kerja; energi gerak dan potensial kecil.','Steady adiabatic flow without work; kinetic and potential energies are negligible.'],['Produk hanya CO2, H2O(g), dan N2; tanpa reaksi disosiasi atau kehilangan kalor.','Products contain only CO2, H2O(g), and N2; no dissociation or heat loss.']],
kind:'combustion',data:{heat:'none',labels:JSON.stringify({in:String.raw`\mathrm{C_2H_6}`,out:String.raw`\mathrm{CO_2,H_2O,N_2}`,heat:String.raw`\dot Q=0`})},sources:[uas,combustion,...nistSources],
steps:[
{title:['Seimbangkan atom','Balance atoms'],body:[String.raw`Basis 1 kmol bahan bakar memberi $$\mathrm{C_2H_6}+3.5(\mathrm{O_2}+3.76\mathrm{N_2})\to2\mathrm{CO_2}+3\mathrm{H_2O}+13.16\mathrm{N_2}.$$ Udara berarti oksigen bersama nitrogen. Mengganti udara dengan oksigen murni akan mengubah jumlah produk dan suhu secara besar.`,String.raw`A 1 kmol fuel basis gives $$\mathrm{C_2H_6}+3.5(\mathrm{O_2}+3.76\mathrm{N_2})\to2\mathrm{CO_2}+3\mathrm{H_2O}+13.16\mathrm{N_2}.$$ Air includes nitrogen as well as oxygen. Substituting pure oxygen would greatly change product amounts and temperature.`],sources:[combustion]},
{title:['Tentukan energi yang memanaskan produk','Find the energy heating the products'],body:[String.raw`Karena $Q=W=0$, $H_P=H_R$. Udara masuk lebih panas daripada suhu acuan. Energi sensibel udara per kmol bahan bakar adalah $$H_{air}=3.5\Delta\bar h_{O_2}(350)+13.16\Delta\bar h_{N_2}(350)=${f(flame.inletAirSensible,3)}\,\mathrm{kJ/kmol_{fuel}}.$$ Maka $H_R=-84680+H_{air}$. Pisahkan entalpi pembentukan produk dari entalpi sensibelnya: $$2\Delta\bar h_{CO2}+3\Delta\bar h_{H2O}+13.16\Delta\bar h_{N2}=1427844+H_{air}=${f(flame.target,3)}\,\mathrm{kJ/kmol_{fuel}}.$$ Persamaan ini menjadi target pencarian suhu.`,String.raw`Since $Q=W=0$, $H_P=H_R$. Inlet air is hotter than the reference temperature. Its sensible energy per kmol of fuel is $$H_{air}=3.5\Delta\bar h_{O_2}(350)+13.16\Delta\bar h_{N_2}(350)=${f(flame.inletAirSensible,3)}\,\mathrm{kJ/kmol_{fuel}}.$$ Thus $H_R=-84680+H_{air}$. Separate product formation enthalpy from sensible enthalpy: $$2\Delta\bar h_{CO2}+3\Delta\bar h_{H2O}+13.16\Delta\bar h_{N2}=1427844+H_{air}=${f(flame.target,3)}\,\mathrm{kJ/kmol_{fuel}}.$$ This equation sets the temperature-search target.`],sources:[combustion,...nistSources]},
{title:['Interpolasi suhu produk','Interpolate product temperature'],body:[String.raw`Jumlah entalpi sensibel produk pada 2400 K adalah $${f(flameLower,3)}\,\mathrm{kJ/kmol_{fuel}}$; pada 2500 K nilainya $${f(flameUpper,3)}\,\mathrm{kJ/kmol_{fuel}}$. Target berada di antara keduanya. Interpolasi memberi $$T\approx2400+100\frac{${f(flame.target,3)}-${f(flameLower,3)}}{${f(flameUpper,3)}-${f(flameLower,3)}}=${f(flameInterpolated,3)}\,\mathrm K.$$ Evaluasi Shomate langsung memberi $${f(flame.T,3)}\,\mathrm K$; selisih interpolasi kurang dari 0.03 K. Skala Rankine adalah suhu absolut: $T_R=1.8T_K\approx${f(flameInterpolated*1.8,2)}^\circ\mathrm R$; jangan tambah 32.`,String.raw`Product sensible enthalpy at 2400 K totals $${f(flameLower,3)}\,\mathrm{kJ/kmol_{fuel}}$; at 2500 K it totals $${f(flameUpper,3)}\,\mathrm{kJ/kmol_{fuel}}$. The target lies between them. Linear interpolation gives $$T\approx2400+100\frac{${f(flame.target,3)}-${f(flameLower,3)}}{${f(flameUpper,3)}-${f(flameLower,3)}}=${f(flameInterpolated,3)}\,\mathrm K.$$ Direct Shomate evaluation gives $${f(flame.T,3)}\,\mathrm K$; the interpolation difference is below 0.03 K. Rankine is absolute: $T_R=1.8T_K\approx${f(flameInterpolated*1.8,2)}^\circ\mathrm R$; do not add 32.`],sources:[combustion,...nistSources]},
{title:['Nyatakan batas hasil','State the result’s limits'],body:['Udara berlebih membawa lebih banyak gas yang harus dipanaskan oleh bahan bakar yang sama, sehingga suhu nyala turun pada model ini. Pada suhu tinggi, disosiasi menyerap energi dan mengubah komposisi produk. Hasil tanpa disosiasi adalah hasil model ideal yang diberikan; jangan menyebutnya prediksi suhu nyala nyata.','Excess air adds gas that the same fuel must heat, so flame temperature falls under this model. At high temperatures, dissociation absorbs energy and changes product composition. The no-dissociation result belongs to the stated ideal model; it is not a measured or fully realistic flame temperature.'],sources:[combustion]}],
answer:[String.raw`$\boxed{T_{\mathrm{ad}}\approx2414\,\mathrm K\approx4345^\circ\mathrm R}$ untuk udara masuk 350 K dan model pembakaran lengkap tanpa disosiasi.`,String.raw`$\boxed{T_{\mathrm{ad}}\approx2414\,\mathrm K\approx4345^\circ\mathrm R}$ for 350 K inlet air and complete combustion without dissociation.`],
},
];
