// Compared with both physical pages of UTS 1_MS2105.pdf, 24 October 2024.
// Both language blocks were printed on the exam. KaTeX only restores notation.
export const uts124Originals: Record<number, string> = {
  1: String.raw`[20%] Pesawat $A$ dan $B$ terbang pada ketinggian yang sama dan melacak pusat badai $C$. Kecepatan relatif $C$ terhadap $A$ adalah $v_{C/A}=350$ km/jam $\swarrow,75^\circ$, dan kecepatan relatif $C$ terhadap $B$ adalah $v_{C/B}=400$ km/jam $\searrow,40^\circ$. Tentukan:

- a. Kecepatan relatif $B$ terhadap $A$
- b. Kecepatan $A$ jika radar di darat menunjukkan bahwa badai tersebut bergerak dengan kecepatan 30 km/jam ke utara

[20%] Airplanes $A$ and $B$ are flying at the same altitude and are tracking the eye of hurricane $C$. The relative velocity of $C$ with respect to $A$ is $v_{C/A}=350$ km/h $\swarrow,75^\circ$, and the relative velocity of $C$ with respect to $B$ is $v_{C/B}=400$ km/h $\searrow,40^\circ$. Determine:

- a. The relative velocity of $B$ with respect to $A$
- b. The velocity of $A$ if ground-based radar indicates that the hurricane is moving at a speed of 30 km/h to north`,
  2: String.raw`[30%] Sistem seperti yang ditunjukkan pada Gambar 2 awalnya bergerak dengan kabel yang tegang, balok seberat 10 kg bergerak menuruni bidang miring kasar dengan kecepatan 0,3 m/s, dan pegas teregang 25 mm. Dengan metode konsep kerja – energi, tentukan kecepatan balok, $v$, setelah menempuh jarak 100 mm.

[30%] The system as shown in Figure 2 is initially moving with the cable taut, the 10 kg block moving down the rough incline with a speed of 0.3 m/s, and the spring stretched 25 mm. By the method work – energy concept, determine the velocity of the block, $v$, after it has traveled 100 mm.`,
  3: String.raw`[20%] Untuk rig pompa minyak yang ditunjukkan pada Gambar 3, batang $AB$ menyebabkan balok $BCE$ berosilasi saat engkol $OA$ berputar. Jika diketahui $OA$ memiliki radius 0,6 m dan kecepatan sudutnya konstan sebesar 20 rpm (searah jarum jam), tentukan kecepatan titik $D$ pada saat posisi yang ditunjukkan pada Gambar 3.

[20%] For the oil pump rig shown in Figure 3, link $AB$ causes the beam $BCE$ to oscillate as the crank $OA$ revolves. Knowing that $OA$ has a radius of 0.6 m and a constant clockwise angular velocity of 20 rpm, determine the velocity of point $D$ at the instant shown.`,
  4: String.raw`[30%] Kaki kanan seorang atlet pada mesin dayung dapat dimodelkan sebagai mekanisme seperti yang ditunjukkan pada Gambar 4, di mana $A$ mewakili pergelangan kaki (yang diam), $K$ merepresentasikan lutut, dan $H$ sebagai pinggul. Pada saat $\theta=75^\circ$, betis $AK$ memiliki kecepatan sudut 1 rad/s dan percepatan sudut 1,5 rad/s², keduanya berlawanan arah jarum jam. Berdasarkan hasil analisis kecepatan, diperoleh bahwa kecepatan pinggul, $v_H$, adalah 598,07 mm/s ke kiri dan kecepatan sudut paha, $\omega_{HK}$, adalah 4,52 rad/s (CW). Tentukan percepatan pinggul $H$ dan percepatan sudut paha $HK$ pada saat ini.

[30%] The right leg of an athlete on a rowing machine can be modeled as a linkage as shown in Figure 4, where $A$ represents the ankle (which is stationary), $K$ represents the knee, and $H$ as the hip. At the instant when $\theta=75^\circ$, the shank $AK$ has an angular velocity of 1 rad/s and an angular acceleration of 1.5 rad/s2, both counterclockwise. Based on the result of velocity analysis, it is obtained that the velocity of the hip, $v_H$, is 598.07 mm/s to the left and angular velocity of the thigh, $\omega_{HK}$, is 4.52 rad/s (CW). Determine the acceleration of hip $H$ and angular acceleration of the thigh $HK$ at this instant in time.`,
};

export const uts124FigureAlt: Record<number, string> = {
  1: 'Badai C di pusat gambar, pesawat A di barat daya dengan sudut 75° dan B di tenggara dengan sudut 40°. Panah utara mengarah ke atas.',
  2: 'Balok 10 kg di bidang kasar bersudut 50° dengan μₖ = 0,15, terhubung ke katrol bergerak. Kabel melewati katrol tetap ke pegas k = 200 N/m dengan pangkal tetap.',
  3: 'Batang AB menghubungkan engkol OA dan balok BCE yang bertumpu pada C. Gambar menandai tinggi B 2 m dari O, BC 3 m, OA 0,6 m, dan lengan ke tali D 3,3 m.',
  4: 'Diagram mekanisme pada Gambar 4: rel mendatar di H, titik K di atas, dan tumpuan di A. HK 442 mm, KA 375 mm, beda tinggi H terhadap A 310 mm, sudut θ di A dan φ di H. Foto atlet tersedia di naskah.',
};
