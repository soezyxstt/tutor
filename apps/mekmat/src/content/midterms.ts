import type { ProblemItem } from '@tutor/core';
import { midterms2024Originals } from './midterms-2024-originals';
import { uts2Originals2025, uts2Figures2025 } from './uts2-2025-exam';
import { uts1_2025 } from './uts1-2025-exam';
const archive = ['1fYbP6IBTrX8eZhY9kTwvXltpTAAofw7z','1xSgwSQm-c25HPc-pAtzH4B19pomSl2b0','13CnOtE_Bd_3TFV17aPoNRY2zDRHChDxt','1VdMckMifFpUz7Lbf22-5fMWwwDYQXGoR','1M2ZsSK8I-jrPm6Jr6DXSC37Vn7s5DjCg','1pOWuVJgqn8aaZfKBsCxNeSGnF5d7_hsM'];
const drive=(id:string)=>'https://drive.google.com/file/d/'+id+'/view';
const book=drive('1Wt3NQtMRkQ2PREJc-R2LctZNmirIH4Vo');
type Topic='statics'|'stress'|'strain'|'axial'|'torsion'|'bending'|'shear'|'transformation'|'combined'|'deflection';
const rows: {year:number;term:number;n:number;src:number;topic:Topic;quote:string;body:string}[]=[];
function add(year:number,term:number,n:number,src:number,topic:Topic,quote:string,body:string){rows.push({year,term,n,src,topic,quote,body})}
// Each solution alternates a bilingual explanation and a shared equation.
add(2024,1,1,0,'statics','double shear',String.raw`
Rangka sendi dan dua pin||Pinned frame and two pins
Beban 5 kN ke kanan di C dan 10 kN ke bawah di E. Cari tegangan CE dan geser pin D serta E. BD = AC = 2 m dan DE = CD = 6 m.||Loads of 5 kN right at C and 10 kN down at E act on a frame. Find the stress in CE and the shear in pins D and E. BD = AC = 2 m and DE = CD = 6 m.
Isolasi rangka||Isolate the frame
Rol di A hanya menahan arah horizontal. Ambil momen terhadap B dengan arah berlawanan jarum jam positif.||The roller at A provides only a horizontal reaction. Sum moments about B, positive counterclockwise.
$-8A_x-6(5)-8(10)=0\quad\Rightarrow A_x=-13.75\,\mathrm{kN}$
Potong sambungan CE||Cut link CE
Pada batang AD, gaya tarik CE di C mengarah ke kanan bawah. Momen terhadap D menghilangkan kedua komponen gaya pin D.||On member AD, tension at C pulls down and right. Moments about D eliminate both unknown pin components.
$-8A_x-6(5)-6T/\sqrt2=0,\quad T=18.86\,\mathrm{kN},\quad T/(150\,\mathrm{mm^2})=125.7\,\mathrm{MPa}$
Pisahkan gaya tiap pin||Resolve each pin force
Di D, keseimbangan AD memberi komponen horizontal dan vertikal. Untuk pin E yang mentransfer gaya batang CE, gunakan besar gaya batang, bukan komponen vertikal. Dua bidang geser berbagi gaya.||Equilibrium of AD gives the two components at D. For the pin transferring the link force at E use its full resultant, not its vertical component. Two shear planes share the force.
$D_x=-4.583,\ D_y=13.333\ (\mathrm{kN});\quad \tau=V/[2\pi(10\,\mathrm{mm})^2/4]$
CE tarik 125,7 MPa; geser rata-rata D 89,8 MPa dan E 120 MPa.||CE: 125.7 MPa tension; average shear at D: 89.8 MPa; at E: 120 MPa.`);
add(2024,1,2,0,'axial','Rigid cap',String.raw`
Siapa yang membatasi kolom komposit?||Which material limits the composite column?
Inti beton diameter 300 mm dan selubung aluminium diameter luar 340 mm ditekan bersama oleh tutup kaku. Batas tekan masing-masing 20 dan 90 MPa. Berapa beban maksimum?||A rigid cap compresses a 300 mm concrete core inside a 340 mm OD aluminium tube. Their allowable compressive stresses are 20 and 90 MPa respectively. Find the load limit.
Samakan perpindahan||Match displacements
Tutup kaku tanpa rotasi serta panjang awal sama memberi satu regangan tekan. Gunakan koreksi tulisan tangan pada soal: modulus aluminium 70 GPa, bukan 70 MPa. Modulus beton 15 GPa.||The rigid cap translates without rotating and both members have the same length, hence the same strain. Follow the handwritten correction: aluminium modulus 70 GPa, not 70 MPa. Concrete modulus is 15 GPa.
$\epsilon_*=\min(90/70000,20/15000)=0.001286$
Jumlahkan gaya, bukan tegangan||Add forces rather than stresses
Aluminium mencapai batas lebih dulu. Beton baru menerima 19,29 MPa. Gunakan luas cincin untuk aluminium dan luas lingkaran penuh untuk beton.||Aluminium reaches its limit first. Concrete carries only 19.29 MPa. Use the annular area for aluminium and the disk area for concrete.
$P=90\,\pi(340^2-300^2)/4+19.286\,\pi(300)^2/4$
Beban tekan yang diizinkan 3,17 MN.||Allowable compressive load: 3.17 MN.`);
add(2024,1,3,1,'torsion','7 kW',String.raw`
Batas putaran poros berongga||Speed limit of a hollow turbine shaft
Poros 50/40 mm menyalurkan daya tetap 7 kW tanpa rugi. Periksa arti batas putaran jika geser diizinkan hingga 50 MPa.||A 50/40 mm tubular shaft transmits a fixed 7 kW without losses. Interpret the speed bound imposed by a 50 MPa shear limit.
Cari torsi batas||Find limiting torque
Geser paling tinggi pada radius luar. Kurangi kontribusi lubang pada momen polar, bukan pada radius luar.||Shear peaks at the outside radius. Subtract the hole from the polar moment, not from the outer radius.
$J=\pi(50^4-40^4)/32=362265\,\mathrm{mm^4},\quad T_*=\tau_*J/25=724.53\,\mathrm{N\,m}$
Periksa arah pertidaksamaan||Check the inequality
Untuk daya tetap, torsi justru mengecil saat putaran meningkat. Soal menyebut maksimum, tetapi batas geser ini hanya memberi putaran minimum.||At constant power the torque falls when speed rises. Although the paper asks for a maximum, this shear criterion only provides a minimum speed.
$\omega=P/T\ge7000/724.53=9.66\,\mathrm{rad/s}$
Minimal 92,3 rpm; tidak ada batas atas dari model yang diberikan.||Minimum 92.3 rpm; this model provides no upper bound.`);
add(2024,2,1,2,'transformation','Helical weld',String.raw`
Tegangan pada las heliks||Tractions on a helical weld
Tangki tertutup berdinding 18 mm, radius 600 mm dan tekanan 2,8 MPa memiliki las pada 55° terhadap sumbu panjang. Tentukan tegangan dinding dan komponen pada bidang las serta bidang tegak lurusnya.||A closed tank of 600 mm radius and 18 mm wall thickness carries 2.8 MPa pressure. Resolve wall stresses on planes parallel and perpendicular to its 55° helical seam.
Belah tangki dalam dua arah||Cut the tank in two directions
Belahan memanjang menahan gaya tekanan dengan dua dinding. Pada potongan ujung, seluruh keliling dinding menahan gaya pada tutup.||Two strips of wall balance the projected pressure load on a longitudinal cut. The entire circumference balances the cap thrust on a transverse cut.
$\sigma_h=pr/t=93.33,\qquad \sigma_l=pr/(2t)=46.67\quad(\mathrm{MPa})$
Putar normal bidang||Rotate the face normal
Ambil s searah las pada +55° dari sumbu longitudinal dan n tegak lurusnya pada +145°. Pada muka positif s, komponen geser positif menuju n; pada muka positif n, ia menuju s.||Let s run along the seam at +55° from the longitudinal axis and n at +145°. Shear on the positive s-face points toward n; on the positive n-face it points toward s.
$\sigma_s=\sigma_l\cos^255^\circ+\sigma_h\sin^255^\circ=77.98,\quad \sigma_n=62.02,\quad \tau_{sn}=(\sigma_h-\sigma_l)\sin55^\circ\cos55^\circ=21.93\quad(\mathrm{MPa})$
Bidang sejajar las: normal 62,02 MPa. Bidang tegak lurus las: normal 77,98 MPa. Besar geser keduanya 21,93 MPa.||Plane parallel to weld: 62.02 MPa normal. Plane perpendicular to weld: 77.98 MPa normal. Both carry 21.93 MPa shear.`);
add(2024,2,2,2,'combined','section a-a',String.raw`
Serat kritis pada lengan tiga dimensi||Critical fibre of a spatial arm
Gaya 2 kN ke atas bekerja dengan offset x dan y masing-masing 200 mm dari penampang a-a berjari-jari 20 mm. Cari titik tarik terbesar dan keadaan utama di titik itu.||A 2 kN upward force acts with x and y offsets of 200 mm from circular section a-a of radius 20 mm. Find the critical tensile point and its principal stress state.
Potong tepat di a-a||Cut at a-a
Sumbu batang adalah y. Perkalian silang memberi lentur terhadap x dan puntir terhadap y. Offset vertikal dan jarak ke jepit tidak termasuk lengan momen ini.||The shaft axis is y. The cross product gives bending about x and torsion about y. Neither the vertical offset nor the distance back to the clamp contributes.
$\mathbf r\times\mathbf F=(+400,-400,0)\,\mathrm{N\,m}$
Temukan serat tarik||Locate the tensile fibre
Momen positif terhadap x menarik serat bawah pada muka +y. Geser transversal akibat V nol di ekstrem atas dan bawah dalam model balok; geser puntir tetap ada.||Positive bending about x puts the lower fibre in tension on the +y face. Beam transverse shear vanishes at the top and bottom extremes; torsional shear remains.
$\sigma_y=MR/I=63.66,\quad |\tau|=TR/J=31.83\quad(\mathrm{MPa}),\quad I=\pi R^4/4,\ J=2I$
Putar elemen tegangan||Rotate the stress element
Pada titik bawah, torsi negatif terhadap y memberi traksi geser ke +x pada muka +y. Ukur sudut normal dari +y menuju +x; rotasi ke bidang utama meniadakan geser.||At the bottom, negative torque about y produces +x shear on the +y face. Measure the normal angle from +y toward +x; the principal rotation eliminates shear.
$\sigma_{1,2}=\sigma_y/2\pm\sqrt{(\sigma_y/2)^2+\tau^2},\quad \theta_p=\tfrac12\tan^{-1}(2\tau/\sigma_y)=22.5^\circ$
Pada x = 0, z = −20 mm: tarik lentur 63,66 MPa; tarik utama 76,85 MPa dan tegangan utama sebidang lain −13,18 MPa.||At x = 0, z = −20 mm: bending tension 63.66 MPa; maximum principal tension 76.85 MPa and other in-plane principal stress −13.18 MPa.`);
add(2025,1,1,4,'axial','0,5-mm gap',String.raw`
Kapan celah dua batang menutup?||When does the gap between two rods close?
Aluminium (300 mm, 2000 mm², 75 GPa) dan baja (250 mm, 800 mm², 190 GPa) bertumpu pada dinding luar kaku. Celah 0,5 mm memisahkan ujung dalam. Suhu naik dari 20 menjadi 140 °C. Cari tegangan dan perubahan panjang keduanya.||An aluminium rod (300 mm, 2000 mm², 75 GPa) and a steel rod (250 mm, 800 mm², 190 GPa) rest against rigid outer walls with a 0.5 mm gap inside. Temperature rises from 20 to 140 °C. Find both stresses and length changes.
Uji kontak terlebih dahulu||Test contact first
Dengan koefisien muai 23 dan 17,3 mikrometer per meter per derajat, pertambahan bebas total melebihi celah. Jika tidak, kedua tegangan justru nol.||Using expansion coefficients of 23 and 17.3 micrometres per metre per degree, the total free growth exceeds the gap. Otherwise both stresses would be zero.
$\delta_{Al}^0=23(10^{-6})(120)(300)=0.828\,\mathrm{mm},\quad \delta_s^0=0.519\,\mathrm{mm}$
Penuhi kompatibilitas setelah kontak||Enforce compatibility after contact
Tekanan kontak sama besar pada kedua batang tetapi tegangan berbeda karena luas berbeda. Pemendekan elastis mengimbangi kelebihan pemuaian di atas celah.||Both rods carry the same contact force but different stresses because their areas differ. Elastic shortening removes free expansion in excess of the gap.
$F=(0.828+0.519-0.5)/[300/(75000\cdot2000)+250/(190000\cdot800)]=232.39\,\mathrm{kN}$
Kembalikan ke panjang nyata||Recover the actual lengths
Kurangkan pemendekan elastis tiap batang dari muai bebasnya. Keduanya tetap bertambah panjang, walau tegangannya tekan.||Subtract each rod’s elastic shortening from its free growth. Both grow longer despite being in compression.
$\Delta L_i=\alpha_i\Delta T L_i-FL_i/(E_i A_i),\quad \sigma_i=-F/A_i$
Aluminium: −116,2 MPa dan +0,363 mm. Baja: −290,5 MPa dan +0,137 mm. Jumlah pertambahan panjang = 0,5 mm.||Aluminium: −116.2 MPa and +0.363 mm. Steel: −290.5 MPa and +0.137 mm. Total growth equals the 0.5 mm gap.`);
add(2025,1,2,4,'torsion','solid compound shaft',String.raw`
Puntiran poros tiga material||Twist of a three-material shaft
Dari jepit: aluminium (3 m, diameter 100 mm, G = 28 GPa), baja (2 m, 75 mm, 83 GPa), perunggu (1,5 m, 75 mm, 35 GPa). Torsi searah 4 kN·m pada sambungan Al/baja dan 1,5 kN·m pada ujung bebas. Cari geser maksimum dan rotasi ujung.||From the clamp: aluminium (3 m, diameter 100 mm, G = 28 GPa), steel (2 m, 75 mm, 83 GPa) and bronze (1.5 m, 75 mm, 35 GPa). Co-directed torques of 4 kN·m at the Al/steel joint and 1.5 kN·m at the free end act. Find maximum shear stresses and tip rotation.
Telusuri torsi dari ujung bebas||Trace torques from the free end
Isolasi bagian di kanan setiap irisan. Hanya aluminium yang meneruskan kedua torsi sekaligus.||Isolate the portion right of each cut. Only the aluminium transmits both applied torques.
$(T_{Al},T_s,T_b)=(5.5,1.5,1.5)\,\mathrm{kN\,m}$
Hitung tegangan permukaan||Find surface stresses
Pada penampang pejal bundar, geser puncak bertambah sebagai kebalikan pangkat tiga diameter. Baja dan perunggu memiliki geser sama meskipun modulusnya berbeda.||For a solid round shaft peak shear scales with inverse diameter cubed. Steel and bronze have the same stress despite different moduli.
$\tau_{max}=16T/(\pi d^3);\quad (\tau_{Al},\tau_s,\tau_b)=(28.01,18.11,18.11)\,\mathrm{MPa}$
Akumulasikan rotasi||Accumulate rotations
Setiap segmen memberi perubahan sudut relatif terhadap pangkalnya. Gunakan satuan konsisten dan tambahkan rotasi bertanda karena batang tersusun seri.||Each segment contributes rotation relative to its own base. Use coherent units and sum signed rotations because the shafts are in series.
$\phi=\sum TL/(GJ)=0.06002+0.01164+0.02070=0.09236\,\mathrm{rad}$
Rotasi ujung 5,29° searah kedua torsi; geser aluminium 28,01 MPa, baja dan perunggu 18,11 MPa.||Tip rotation 5.29° in the applied direction; aluminium shear 28.01 MPa, steel and bronze 18.11 MPa.`);
add(2025,1,3,4,'bending','freight-handling system',String.raw`
Balok rel dengan tiga kontak rol||A rail beam with three roller contacts
Diukur dari A: pusat C pada 1 m, rol E pada 2 m, tumpuan B pada 2,4 m dan beban 3 kN di D pada 3 m. Dua rol simetris di C berjarak 0,4 m. Tentukan kontak E, reaksi B dan tegangan lentur puncak pada rel AB.||Measured from A: C is at 1 m, roller E at 2 m, support B at 2.4 m and the 3 kN load at D at 3 m. The two symmetric C rollers are 0.4 m apart. Find the E contact, B reaction and peak rail bending stress.
Isolasi balok atas||Isolate the upper beam
Momen terhadap C memberi reaksi E. Setelah menjumlahkan gaya vertikal, C menekan ke bawah pada balok atas. Pada rel AB, kedua gaya kontak berbalik.||Moments about C give the E force. Vertical balance shows that C pushes down on the upper beam. Both contact actions reverse on rail AB.
$E(1)-3(2)=0,\quad E=6\,\mathrm{kN},\quad C=-3\,\mathrm{kN}$
Temukan ekstrem momen||Locate moment extrema
Pada rel AB ada dua beban ke atas 1,5 kN di x = 0,8 dan 1,2 m serta 6 kN ke bawah di x = 2 m. Reaksi A negatif; pada gambar A adalah sendi yang menahan gaya ke bawah.||The rail carries two upward 1.5 kN forces at x = 0.8 and 1.2 m and 6 kN downward at x = 2 m. Reaction A is negative; the illustrated pin can hold the rail down.
$B_y=3(3)/2.4=3.75\,\mathrm{kN},\quad A_y=-0.75\,\mathrm{kN};\quad M(0.8)=-0.60,\ M(1.2)=-0.30,\ M(2)=+1.50\quad(\mathrm{kN\,m})$
Pindahkan momen ke serat luar||Convert moment to flange stress
Dua sayap 200 × 15 mm dipisahkan badan 30 × 300 mm. Jarak pusat tiap sayap ke sumbu netral 157,5 mm, tetapi serat terluar berada pada 165 mm.||Two 200 × 15 mm flanges enclose a 30 × 300 mm web. Each flange centroid is 157.5 mm from the neutral axis; the extreme fibre lies 165 mm away.
$I=30(300)^3/12+2[200(15)^3/12+3000(157.5)^2]=216450000\,\mathrm{mm^4},\quad |\sigma|=Mc/I$
E = 6 kN ke atas pada balok atas; B = 3,75 kN ke atas. Tepat di bawah E, tegangan ±1,14 MPa pada serat luar: atas tekan, bawah tarik.||E = 6 kN up on the upper beam; B = 3.75 kN up. Directly under E, extreme-fibre stresses are ±1.14 MPa: top compression, bottom tension.`);
add(2025,2,1,5,'combined','A-36',String.raw`
Tekanan saat luluh pertama||Pressure at first yield
Tangki silinder ujung tertutup: radius luar 300 mm, tebal 25 mm, lentur 100 kN·m dan puntir 90 kN·m. Untuk baja dengan tegangan luluh 250 MPa, cari tekanan operasi tepat pada awal luluh.||A closed cylinder has outer radius 300 mm, wall thickness 25 mm, bending moment 100 kN·m and torque 90 kN·m. Find pressure at first yield of the 250 MPa yield-strength steel.
Pilih kriteria dan model dinding||Choose a criterion and a wall model
Soal tidak menyebut kriteria luluh. Di sini dipilih von Mises untuk baja ulet tanpa faktor keamanan. Pertahankan tegangan radial dari solusi silinder tebal; abaikan konsentrasi lokal di sambungan tutup.||No yield criterion is specified. Use von Mises for ductile steel with no safety factor. Retain the thick-cylinder radial stress; neglect local end-joint concentrations.
$a=275,\ b=300\ (\mathrm{mm}),\quad A=pa^2/(b^2-a^2),\quad B=Ab^2$
Gabungkan tekanan dan momen||Superpose pressure and moments
Pada serat lentur ekstrem di radius r, tegangan keliling dan radial berbeda dari A dengan besar yang sama. Tegangan longitudinal memuat tekanan ujung ditambah lentur; puntir memberi geser keliling-longitudinal.||At an extreme bending fibre of radius r, hoop and radial stresses deviate equally from A. Longitudinal stress includes end pressure and bending; torque adds circumferential-longitudinal shear.
$\sigma_h=A+B/r^2,\quad \sigma_r=A-B/r^2,\quad \sigma_l=A\pm Mr/I,\quad \tau=Tr/(2I),\quad I=\pi(b^4-a^4)/4$
Periksa kedua permukaan||Check both wall surfaces
Bagian hidrostatik A hilang dari von Mises. Kuadrat tegangan ekuivalen berbentuk konstanta kali r pangkat −4 ditambah konstanta kali r kuadrat, sehingga maksimum radial terjadi di salah satu ujung interval.||The hydrostatic term A drops out of von Mises. Squared equivalent stress is a positive multiple of inverse fourth power plus a positive multiple of radius squared, so its radial maximum is at an endpoint.
$\sigma_{VM}^2=3(B/r^2)^2+(Mr/I)^2+3(Tr/2I)^2;\quad p_{r=a}=22.99,\ p_{r=b}=27.35\quad(\mathrm{MPa})$
Tekanan batas 22,99 MPa di permukaan dalam untuk model dan kriteria ini. Ini bukan tekanan desain dengan faktor keamanan.||Limiting pressure is 22.99 MPa at the inner surface for this model and criterion. It is not a factored design pressure.`);
add(2025,2,2,5,'combined','Point S',String.raw`
Lingkaran Mohr pada braket pipa||Mohr’s circle for a tubular bracket
Pipa AB vertikal 2 m berlanjut 1,5 m ke +x lalu 1,5 m ke −z. Gaya 10 kN di D menuju H di bawah C. Diameter luar/dalam 190/170 mm. Cari tegangan utama, geser maksimum dan orientasinya pada titik S di sisi +x pangkal. Abaikan geser transversal.||A 2 m vertical pipe continues 1.5 m along +x and then 1.5 m along −z. At D a 10 kN force points toward H below C. Diameters are 190/170 mm. Find principal and maximum shear stresses and the shear-plane orientation at base point S on +x. Neglect transverse shear.
Uraikan gaya dan momen||Resolve force and moment
Segitiga DH memiliki panjang 2,5 m. Gunakan vektor dari A ke D dan momen terhadap pusat penampang. Momen terhadap x saling hapus karena garis kerja melalui H.||DH is 2.5 m long. Use the position vector from A to D and moments about the section centre. Moment about x vanishes because the force line passes through H.
$\mathbf F=(0,-8,6)\,\mathrm{kN},\quad \mathbf r=(1.5,2,-1.5)\,\mathrm m,\quad \mathbf r\times\mathbf F=(0,-9,-12)\,\mathrm{kN\,m}$
Susun keadaan tegangan S||Build the stress state at S
Pada muka +y di titik x = +95 mm, lentur dan gaya aksial sama-sama menekan. Puntir negatif terhadap sumbu y menghasilkan geser ke +z.||On the +y face at x = +95 mm, bending and axial force both compress the material. Negative torque about y gives positive z-directed shear.
$A=\pi(190^2-170^2)/4,\quad I=\pi(190^4-170^4)/64;\quad \sigma_y=-8000/A-12(10^6)(95)/I=-51.04,\quad \tau_{yz}=18.61\quad(\mathrm{MPa})$
Baca pusat, jari-jari, dan bidang||Read centre, radius and planes
Lingkaran Mohr berpusat pada −25,52 MPa dengan jari-jari 31,58 MPa. Normal bidang utama maksimum pada 71,95° diukur dari +y menuju +z. Normal bidang geser maksimum berselisih 45° darinya.||Mohr’s circle is centred at −25.52 MPa with radius 31.58 MPa. The maximum-principal plane normal is 71.95° from +y toward +z. Maximum-shear normals lie 45° away.
$\sigma_{1,2}=\sigma_y/2\pm R,\quad R=\sqrt{(\sigma_y/2)^2+\tau_{yz}^2},\quad 2\theta_p=\operatorname{atan2}(2\tau_{yz},\sigma_y)$
Tegangan utama sebidang +6,06 dan −57,10 MPa. Geser maksimum 31,58 MPa pada normal 26,95° atau 116,95° dari +y menuju +z.||In-plane principal stresses: +6.06 and −57.10 MPa. Maximum shear: 31.58 MPa on planes whose normals are at 26.95° or 116.95° from +y toward +z.`);
function parse(row:typeof rows[number],en:boolean):ProblemItem {
 const {year,term,n,src,topic,body,quote}=row;
 const originalUts1 = year===2025 && term===1 ? uts1_2025[n-1] : undefined;
 const originalUts2 = year===2025 && term===2 && (n===1 || n===2) ? { original: uts2Originals2025[n], figure: uts2Figures2025[n] } : undefined;
 const originalExam = originalUts1 ?? originalUts2;
 const id='mm-uts'+term+'-'+year+'-'+n, url=drive(archive[src]!);
 const original2024 = midterms2024Originals[id];
 const parts=body.trim().split('\n'), l=(s:string)=>s.split('||')[en?1:0]??s;
 const title=l(parts.shift()!), statement=l(parts.shift()!), finalAnswer=l(parts.pop()!);
 const steps:ProblemItem['steps']=[];
 while(parts.length){
  const title=l(parts.shift()!), prose=l(parts.shift()!), formula=parts.shift()!;
  steps.push({id:id+'-s'+(steps.length+1),title,content:prose+'\n\n'+formula, formulaSources:[{label:'UTS '+term+' · '+year+' · '+n,url,note:en?'Input data and geometry.':'Data dan geometri.'},{label:'Mechanics of Materials · 9th ed.',url:book,note:en?'Method: '+topic+'. Equations applied here are a worked derivation.':'Metode: '+({statics:'statika',stress:'tegangan',strain:'regangan',axial:'beban aksial',torsion:'torsi',bending:'lentur',shear:'geser',transformation:'transformasi tegangan',combined:'beban gabungan',deflection:'defleksi'}[topic])+'. Persamaan diterapkan dan diturunkan untuk kasus ini.'}]});
 }
 const page2=year===2024&&term===2&&n===2;
 const file=year===2025?'UTS'+term+'_WF2101_Sem_1_20252026.pdf':'UTS'+term+' ('+(src===1?2:1)+')_Mekmat_2024.jpg';
 return {id,slug:id,title,kind:'problem',exam:{year,term:'UTS '+term,number:n},difficulty:'lanjut',estimatedMinutes:15,analysisFormat:'mechanics',source:'FTMD ITB · UTS '+term+' · '+year,examFigures:original2024?.figures??(originalExam?[originalExam.figure]:undefined),sourceDetails:{original:original2024?.original??originalExam?.original??quote,originalStatus:original2024||originalExam?'verified':undefined,originalFormat:original2024||originalUts2?'markdown':undefined,originalLanguage:original2024||originalExam?'id':'en',file,url,pages:[1],additionalPapers:page2?[{url:drive(archive[3]!),file:'UTS2 (2)_Mekmat_2024.jpg',pages:[1]}]:undefined},statement,steps,finalAnswer,simulation:{id:id+'-fbd',type:'mekmat-midterm-fbd',title:en?'Free-body diagram':'Diagram benda bebas',playback:false,params:[],data:{scene:id}}}
}
export const midtermsId=rows.map(r=>parse(r,false));
export const midtermsEn=rows.map(r=>parse(r,true));
export const midtermTopics=Object.fromEntries(rows.map((r,i)=>[midtermsId[i]!.id,r.topic])) as Record<string,Topic>;
