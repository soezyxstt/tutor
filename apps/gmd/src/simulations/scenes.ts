import type { SingleModel, Symmetric2 } from '../lib/models';

export type Geometry = 'mass' | 'vertical-mass' | 'base' | 'rotors' | 'beam' | 'pendulum' | 'disk' | 'vertical-beam' | 'bellcrank' | 'rack' | 'incline' | 'torsion' | 'pulley' | 'rolling-pendulum' | 'rotor-slide' | 'two-mass' | 'free-beam' | 'absorber' | 'trace';
export interface Scene {
  title: [string, string]; geometry: Geometry; model: SingleModel;
  motion: 'free' | 'forced' | 'base' | 'coulomb' | 'modal' | 'absorber';
  angle?: boolean; sample?: boolean; amplitude: number; duration: number;
  mass2?: Symmetric2; stiffness2?: Symmetric2;
  values: Record<string, number>;
  equation: string[]; legend: string[];
  note: [string, string];
}

const basics: Scene = {
  title: ['Massa, pegas, dan neraca gaya', 'Mass, spring and force balance'],
  geometry: 'mass', model: { mass: 1, damping: 0, stiffness: 16 }, motion: 'free',
  sample: true, amplitude: .04, duration: 5, values: {},
  equation: [String.raw`-F_k-F_c-m\ddot x=0`, String.raw`m\ddot x+c\dot x+kx=0`],
  legend: [String.raw`F_k=kx`, String.raw`F_c=c\dot x`],
  note: ['Simpangan dihitung dari setimbang statis; berat dan pratarik sudah saling meniadakan.', 'Displacement is measured from static equilibrium; weight and spring preload cancel.'],
};

export function getScene(name: string, data: Record<string, string | number | number[]> = {}): Scene {
  let s: Scene = { ...basics, model: { ...basics.model }, values: {} };
  const g = typeof data.g === 'number' ? data.g : 9.81;
  switch (name) {
    case 'vertical-free':
      s={...s,title:['Uji massa–pegas gantung','Hanging mass–spring test'],geometry:'vertical-mass',values:{g},equation:[String.raw`mg-k(\delta_s+x)-m\ddot{x}=0`,String.raw`k\delta_s=mg\quad\Longrightarrow\quad m\ddot{x}+kx=0`],legend:[String.raw`\delta_s=\frac{mg}{k}`,String.raw`\omega_n=\sqrt{\frac{k}{m}}`,String.raw`T_n=2\pi\sqrt{\frac{m}{k}}`],note:['Contoh alat uji; massa dan pegas bukan data ujian. Simpangan x positif ke bawah dari setimbang statis. FBD memuat gaya total pegas dan berat, yang saling meniadakan saat x = 0.','Illustrative test setup; mass and stiffness are not exam data. Displacement x is positive downward from static equilibrium. The FBD includes total spring force and weight, which cancel at x = 0.']};break;
    case 'damped': s = { ...s, title: ['Peluruhan getaran viskos', 'Viscous free vibration'], model: { mass: 1, damping: 1, stiffness: 16 } }; break;
    case 'coulomb': s = { ...s, title: ['Peluruhan dan berhenti akibat gesekan', 'Dry-friction decay and stopping'], motion: 'coulomb', model: { mass: 1, damping: 0, stiffness: 16, friction: .06 }, equation: [String.raw`-kx-F_\mu\operatorname{sgn}(\dot x)-m\ddot x=0`], legend: [String.raw`F_\mu=\mu N`, String.raw`\dot x=0,\ |kx|\leq F_\mu\Rightarrow\text{diam}`],note:['Contoh ini menyamakan batas gesekan statis dengan gesekan kinetik. Setelah gaya pegas tidak lagi melampaui batas statis, benda berhenti.','This example sets static and kinetic friction equal. Motion stops when spring force no longer exceeds the static threshold.'] }; break;
    case 'forced': case 'unbalance': case 'base': case 'measurement':
      s = { ...s, title: name === 'base' ? ['Eksitasi alas dan isolasi', 'Base excitation and isolation'] : name === 'measurement' ? ['Gerak relatif alat ukur', 'Relative motion of a vibration sensor'] : name === 'unbalance' ? ['Eksitasi massa tak seimbang', 'Rotating unbalance'] : ['Amplitudo dan fase gaya harmonik', 'Harmonic amplitude and phase'],
        geometry: name === 'base' || name === 'measurement' ? 'base' : name === 'unbalance' ? 'rotors' : 'mass', motion: name === 'base' || name === 'measurement' ? 'base' : 'forced',
        model: { mass: 1, damping: .8, stiffness: 16, force: name === 'unbalance' ? .02 * 4 * 4 : name === 'forced' ? .5 : 0, omega: 4, base: name === 'base' || name === 'measurement' ? .01 : 0 },
        equation: [name === 'base' || name === 'measurement' ? String.raw`-k(x-y)-c(\dot x-\dot y)-m\ddot x=0` : String.raw`F(t)-kx-c\dot x-m\ddot x=0`],
        legend: name === 'base' || name === 'measurement' ? [String.raw`F_k=k(x-y)`, String.raw`F_c=c(\dot x-\dot y)`, String.raw`z=x-y`] : [String.raw`F_k=kx`, String.raw`F_c=c\dot x`, name === 'unbalance' ? String.raw`F(t)=m_ue\omega^2\sin\omega t` : String.raw`F(t)=F_0\sin\omega t`],
        note: ['Respons tunak saja. Perubahan frekuensi memilih keadaan tunak baru; transien tidak ikut dihitung.', 'Steady response only. Changing frequency selects a new steady state; transients are excluded.'], values: { unbalance: name === 'unbalance' ? .02 : 0, measurement:name==='measurement'?1:0 } };
      break;
    case 'two-dof': s = { ...s, title: ['Dua bentuk mode', 'Two vibration modes'], geometry: 'two-mass', motion: 'modal', mass2: [1,0,1], stiffness2: [20,-10,10], values: {m1:1,m2:1,k1:10,k2:10}, amplitude: .03, equation: [String.raw`-k_1x_1-k_2(x_1-x_2)-m_1\ddot x_1=0`,String.raw`k_2(x_1-x_2)-m_2\ddot x_2=0`], legend: [String.raw`\mathbf K\boldsymbol\phi=\omega_n^2\mathbf M\boldsymbol\phi`], note: ['Satu mode pada satu waktu; amplitudo mode merupakan pilihan awal.', 'One mode at a time; mode amplitude is an initial-condition choice.'] }; break;
    case 'absorber': s = { ...s, title: ['Tuning penyerap getaran', 'Tuning a vibration absorber'], geometry: 'absorber', motion: 'absorber', model: {mass:1,damping:0,stiffness:16,force:.4,omega:4}, values: {ma:.2,ka:3.2}, equation: [String.raw`F-kx-k_a(x-x_a)-m\ddot x=0`,String.raw`k_a(x-x_a)-m_a\ddot x_a=0`], legend: [String.raw`\omega_a=\sqrt{k_a/m_a}`,String.raw`\omega=\omega_a\Rightarrow X=0`], note: ['Respons tunak tanpa redaman; pada frekuensi alami sistem gabungan tidak ada amplitudo tunak hingga.', 'Undamped steady response; no finite steady amplitude exists at a coupled-system natural frequency.'] }; break;
    case 'equivalent': case '2023-uts1-q2':
      s = { ...s, title: ['Bola menggelinding dan engkol siku', 'Rolling sphere and bell crank'], geometry:'bellcrank',angle:true,
        model:{mass:.35+.08,damping:0,stiffness:10*.5*.5/4+10*.3*.3}, amplitude:.06,
        values:{m:1,J:.004,r:.1,J0:.08,l1:.5,l2:.3,k1:10,k2:10},
        equation:[String.raw`-T-F_1+f-m_1\ddot u=0`,String.raw`-Tr-fr-J_1\ddot\varphi=0`,String.raw`Tl_1-F_2l_2-J_O\ddot\theta=0`],
        legend:[String.raw`F_1=k_1u`,String.raw`F_2=k_2x`,String.raw`2u=l_1\theta,\quad x=l_2\theta,\quad\varphi=u/r`],
        note:['u positif ke kiri; x ujung tuas positif ke atas; θ dan φ positif berlawanan jarum jam. Kawat bergerak 2u. Gaya gesek f memakai arah acuan ke kiri.', 'u is positive left; the lever-end x is positive up; θ and φ are positive counterclockwise. Wire travel is 2u. The reference direction for friction f is left.']};
      s.model.mass=(s.values.m+s.values.J/s.values.r**2)*s.values.l1**2/4+s.values.J0;
      break;
    case '2023-uts1-q3': case '2023-uts2-q1': {
      const forced=name.includes('uts2'),m=forced?.1:1,L=forced?.5:1,a=forced?.25:.5,b=forced?.125:.5,k=forced?.8:24,c=forced?.2:2,gravity=forced?g:10;
      s={...s,title:['Pendulum dengan pegas dan peredam','Pendulum with spring and damper'],geometry:'pendulum',angle:true,sample:false,motion:forced?'forced':'free',model:{mass:m*L*L,damping:c*b*b,stiffness:k*a*a+m*gravity*L,force:forced?10*b:0,omega:forced?10:0},amplitude:5*Math.PI/180,values:{m,L,a,b,k,c,g:gravity,F0:forced?10:0},equation:[String.raw`F b-F_k a-F_c b-mgL\theta-mL^2\ddot\theta=0`],legend:[String.raw`F_k=ka\theta`,String.raw`F_c=cb\dot\theta`,String.raw`I_O=mL^2`],note:['Sudut kecil, batang tanpa massa. Momen gravitasi tetap masuk karena berubah dengan sudut.','Small angle and massless rod. Gravity torque remains because it varies with angle.']}; break;
    }
    case '2024-uts1-q1':
      s={...s,title:['Cakram dengan pegas dan peredam tangensial','Disk with tangential spring and damper'],geometry:'disk',angle:true,sample:false,model:{mass:1,damping:22.3878*.3**2,stiffness:449.926*.3**2},amplitude:.126,values:{J:1,r:.3,k:449.926,c:22.3878},equation:[String.raw`-F_kr-F_cr-J\ddot\theta=0`],legend:[String.raw`F_k=kr\theta`,String.raw`F_c=cr\dot\theta`],note:['k dan c mengikuti estimasi puncak pada pembahasan. Pelepasan awal di sini menampilkan model yang sama, bukan rekaman uji.','k and c follow the peak estimates in the solution. The release shown here is a model, not the measured record.']};break;
    case '2024-uts1-q2':
      s={...s,title:['Batang tegak dengan titik berat di atas engsel','Vertical bar with centre of mass above hinge'],geometry:'vertical-beam',angle:true,sample:false,model:{mass:7,damping:27,stiffness:55-3*g},amplitude:.1,values:{m:3,L:4,a:3,b:1,k:5,c:3,g},equation:[String.raw`-F_ka-F_{2k}b-F_ca+mg(L/4)\theta-I_O\ddot\theta=0`],legend:[String.raw`F_k=ka\theta,\ F_{2k}=2kb\theta`,String.raw`F_c=ca\dot\theta`,String.raw`a=3L/4,\ b=L/4`],note:['Gravitasi mengurangi kekakuan pemulih. Gaya di engsel dihilangkan lewat momen tentang O.','Gravity reduces the restoring stiffness. Taking moments about O removes the hinge reactions.']};break;
    case '2024-uts2-q1': {
      const k=1500*(2*Math.PI)**2/11;
      s={...getScene('base'),sample:false,model:{mass:1500,damping:0,stiffness:k,base:.1,omega:2*Math.PI},values:{speed:20,wavelength:20},amplitude:.01,title:['Bodi mobil dan jalan sinus','Car body and sinusoidal road']};break;
    }
    case '2024-uts2-q2':
      s={...getScene('two-dof'),title:['Batang tanpa massa dengan dua massa','Massless bar with two masses'],geometry:'free-beam',angle:false,mass2:[3,5,9],stiffness2:[20,30,90],values:{m:1,l:1,k:10},equation:[String.raw`-F_L-F_R-m a_1-2m a_2=0`,String.raw`-3lF_R-ml a_1-4ml a_2=0`],legend:[String.raw`x_1=y+l\theta,\quad x_2=y+2l\theta`,String.raw`F_L=ky,\quad F_R=k(y+3l\theta)`]};break;
    case '2024-uas-q1': case '2025-uas-q1': case '2025-uts1-q2': {
      const old=name.startsWith('2024'), identification=name.includes('uts1');
      const m=old?4:identification?1:3,L=old?1:4,pivot=old?.01:identification?1:.25,a=old?.2:identification?4:1,b=old?.8:identification?1:3;
      const J=m*L*L/12+m*(L/2-pivot*L)**2;
      const k=old?1415.4905:identification?1004.0536026:1,c=old?17.1113:identification?.8664304359:6;
      s={...s,title:['Batang kaku pada engsel tetap','Rigid bar about a fixed hinge'],geometry:'beam',angle:true,sample:false,model:{mass:J,damping:c*a*a,stiffness:k*b*b},amplitude:identification?.2*Math.PI/180:.1,values:{m,L,pivot,a,b,k,c,above:identification?1:0},equation:[String.raw`-F_kb-F_ca-I_O\ddot\theta=0`],legend:[String.raw`F_k=kb\theta`,String.raw`F_c=ca\dot\theta`,String.raw`I_O=I_G+m(L/2-d)^2`],note:['FBD menunjukkan perubahan gaya dari setimbang statis. Inersia memakai satu kopel terhadap O; jangan menambah gaya inersia lagi.','The FBD shows force changes from static equilibrium. Inertia uses one couple about O; do not add another inertia force.']};break;
    }
    case '2024-uas-q2':
      s={...getScene('unbalance'),title:['Dua rotor berlawanan arah','Counter-rotating unbalances'],sample:false,model:{mass:100,damping:1000,stiffness:4e5,force:2*.05*.3*(30*Math.PI)**2,omega:30*Math.PI},values:{unbalance:2*.05*.3,twoRotors:1},equation:[String.raw`2m_ue\omega^2\sin\omega t-kx-c\dot x-M\ddot x=0`]};break;
    case '2024-uas-q3':
      s={...getScene('two-dof'),title:['Dua massa pada batang aksial','Two masses on an axial rod'],sample:false,mass2:[2,0,1],stiffness2:[8.28e6,-4.14e6,4.14e6],values:{m1:2,m2:1,k1:4.14e6,k2:4.14e6},duration:.01,amplitude:.0001};break;
    case '2025-uts1-q1':
      s={...s,title:['Rak, dua roda gigi, dan batang','Rack, two gears and bar'],geometry:'rack',model:{mass:1+2*.02/.1**2+1/3,damping:0,stiffness:20},values:{m1:1,m2:1,J:.02,r:.1,l:.5,k:10},equation:[String.raw`-kx-T_1-T_2-P-m_1\ddot x=0`,String.raw`T_i r-J_{ro}\ddot\theta_i=0\quad(i=1,2)`,String.raw`Pl-kxl-J_O\ddot\phi=0`],legend:[String.raw`\theta_1=\theta_2=x/r,\ \phi=x/l`,String.raw`m_{eq}=m_1+2J_{ro}/r^2+J_O/l^2`,String.raw`k_{eq}=2k`],note:['x positif ke atas. θ₁ berlawanan jarum jam dan θ₂ searah jarum jam; keduanya x/r. Sudut batang φ positif searah jarum jam. R₁ dan R₂ adalah reaksi poros roda, Rₒ reaksi pin batang; semua gaya menunjukkan perubahan dari setimbang statis.','x is positive upward. θ₁ is counterclockwise and θ₂ clockwise; both equal x/r. Bar angle φ is positive clockwise. R₁ and R₂ are gear-bearing reactions, Rₒ the bar-pin reaction; forces show changes from static equilibrium.']};break;
    case '2025-uts2-q1':
      s={...s,title:['Mesin pada batang berengsel','Machine on a hinged beam'],geometry:'beam',angle:true,motion:'forced',sample:true,model:{mass:500+20/3,damping:80*.25**2,stiffness:10000*.5**2,force:.2*.03*100,omega:10},values:{m:20,M:500,L:1,pivot:0,a:.25,b:.5,k:10000,c:80,unbalance:.006,rotor:1},equation:[String.raw`F_uL-F_k(L/2)-F_c(L/4)-I_O\ddot\theta=0`],legend:[String.raw`F_k=k(L/2)\theta`,String.raw`F_c=c(L/4)\dot\theta`,String.raw`I_O=(M+m_1/3)L^2`,String.raw`F_u=mr_1\omega^2\sin\omega t`],note:['M = 500 kg berasal dari soal; parameter lain merupakan contoh untuk melihat gerak.','M = 500 kg is from the exam; other parameters are examples for viewing the motion.']};break;
    case '2025-uts2-q2':
      s={...getScene('two-dof'),title:['Silinder di bidang miring dan massa gantung','Inclined rolling cylinder and hanging mass'],geometry:'incline',mass2:[1.5,0,1],stiffness2:[50,-20,10],values:{m1:1,m2:1,k1:10,k2:10,r:.1},equation:[String.raw`T-k_1x_1+f-m_1\ddot x_1=0`,String.raw`TR-fR-J_G\ddot\varphi=0`,String.raw`-T-m_2\ddot x_2=0`],legend:[String.raw`T=k_2(x_2-2x_1)`,String.raw`\varphi=x_1/R`,String.raw`J_G=\tfrac12m_1R^2`],note:['Perubahan dari setimbang statis; tarikan di puncak silinder memberi faktor 2. Massa gantung dan silinder tetap dua koordinat bebas.','Changes from static equilibrium; the top-tangent pull gives a factor of 2. The hanging mass and cylinder remain independent coordinates.']};break;
    case '2025-uts2-q3':
      s={...getScene('two-dof'),title:['Dua cakram pada poros torsi','Two disks on a torsional shaft'],geometry:'torsion',angle:true,sample:false,mass2:[1,0,2],stiffness2:[4,-4,4],values:{J1:1,J2:2,k:4,L:.8},amplitude:.1,duration:6,equation:[String.raw`-k_T(\theta_1-\theta_2)-J_1\ddot\theta_1=0`,String.raw`k_T(\theta_1-\theta_2)-J_2\ddot\theta_2=0`],legend:[String.raw`\theta(z)=\theta_1+(\theta_2-\theta_1)z/L`],note:['Mode frekuensi nol adalah putaran seragam; saat dilepas tanpa kecepatan, sudut tetap.','The zero-frequency mode is rigid rotation; released with zero velocity, its angle stays constant.']};break;
    case '2025-uts2-q4':
      s={...getScene('forced'),title:['Fase di atas frekuensi alami','Phase above the natural frequency'],model:{mass:1,damping:2*.03*2*Math.PI*(2/.067),stiffness:(2*Math.PI*(2/.067))**2,force:1,omega:1.2*2*Math.PI*(2/.067)},values:{phaseCompare:1},note:['Model ekuivalen untuk membaca fase. Jejak soal memberi fd ≈ 29,85 Hz; massa, amplitudo gaya, dan ζ = 0,03 merupakan nilai contoh.','Equivalent model for phase reading. The exam trace gives fd ≈ 29.85 Hz; mass, force amplitude and ζ = 0.03 are example values.'],duration:.2};break;
    case '2025-uts2-q4-trace':{
      const wd=2*Math.PI*(2/.067),wn=wd/Math.sqrt(1-.05**2);
      s={...s,title:['Hitung dua periode dalam 67 ms','Count two periods within 67 ms'],geometry:'trace',model:{mass:1,damping:2*.05*wn,stiffness:wn**2},amplitude:1,duration:.1675,values:{tracePeriod:.0335},equation:[String.raw`2T_d=67\,\mathrm{ms}`,String.raw`f_d=\frac2{0.067}=29.8507\,\mathrm{Hz}`],legend:[],note:['Penanda 67 ms mengikuti sumber. Kurva ini menggambar ulang pola periodenya; amplitudo ternormalisasi dan peluruhan hanya ilustrasi karena soal tidak memberi skala amplitudo.','The 67 ms marker follows the source. This redrawing preserves the period pattern; normalized amplitude and decay are illustrative because the source gives no amplitude scale.']};break;
    }
    case '2025-uas-q2':
      s={...s,title:['Katrol bertingkat dengan gaya harmonik','Stepped pulley with harmonic force'],geometry:'pulley',motion:'forced',model:{mass:1+.02/(4*.1**2),damping:.4,stiffness:10+10/4,force:.1,omega:3},values:{m:1,J:.02,r:.1,k1:10,k2:10,c:.4},equation:[String.raw`F-F_{k1}-F_c-T-m\ddot x=0`,String.raw`2rT-rF_{k2}-J_O\ddot\theta=0`],legend:[String.raw`x=2r\theta,\quad F_{k2}=k_2x/2`,String.raw`F_{k1}=k_1x,\quad F_c=c\dot x`]};break;
    case '2025-uas-q3':
      s={...getScene('two-dof'),title:['Silinder menggelinding dan batang gantung','Rolling cylinder and hanging bar'],geometry:'rolling-pendulum',sample:false,mass2:[20,-1.25,5*.5**2/3],stiffness2:[0,0,5*g*.5/2],values:{m1:10,m2:5,R:.1,L:.5,g},amplitude:.05,duration:4,equation:[String.raw`f-H-m_1\ddot x=0,\quad -fR-J_G\ddot\varphi=0`,String.raw`H-m_2\ddot x_G=0`,String.raw`H(L/2)-V(L/2)\theta-I_G\ddot\theta=0`],legend:[String.raw`x_G=x-(L/2)\theta`,String.raw`\varphi=x/R`,String.raw`I_G=m_2L^2/12,\quad V=m_2g,\quad N=m_1g+V`],note:['N꜀ menandai simpul linear pada titik bahan bawah acuan silinder; titik ini tidak tetap diam untuk gerak hingga. Nᵦ pada batang hanya muncul di mode kedua, 6,25 cm di bawah pin. Mode nol tidak berosilasi.','N꜀ marks the linear-mode node at the cylinder’s reference bottom material point; it is not stationary in finite motion. Rod node Nᵦ appears only in the second mode, 6.25 cm below the pin. The zero mode does not oscillate.']};break;
    case '2023-uts2-q2':
      s={...getScene('two-dof'),title:['Massa geser dan rotor bertumpu','Sliding mass and supported rotor'],geometry:'rotor-slide',mass2:[1,0,.01],stiffness2:[30,-2,.3],values:{m:1,R:.1,k:10,J:.01},equation:[String.raw`-kx-2k(x-R\theta)-m\ddot x=0`,String.raw`2kR(x-R\theta)-k_T\theta-J_G\ddot\theta=0`],legend:[String.raw`k_T=kR^2`,String.raw`F_{2k}=2k(x-R\theta)`]};break;
  }
  for(const key of ['mass','damping','stiffness','force','omega','base','friction'] as const) if(typeof data[key]==='number') s.model[key]=data[key] as number;
  for(const key of ['amplitude','duration'] as const) if(typeof data[key]==='number') s[key]=data[key] as number;
  if(Array.isArray(data.massMatrix)&&data.massMatrix.length===3)s.mass2=data.massMatrix as Symmetric2;
  if(Array.isArray(data.stiffnessMatrix)&&data.stiffnessMatrix.length===3)s.stiffness2=data.stiffnessMatrix as Symmetric2;
  for(const [key,value] of Object.entries(data))if(typeof value==='number'&&!['mass','damping','stiffness','force','omega','base','friction','amplitude','duration'].includes(key))s.values[key]=value;
  if(data.sample===0)s.sample=false;
  return s;
}
