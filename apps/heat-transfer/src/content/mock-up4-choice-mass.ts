import type { FormulaSource } from '@tutor/core';
import type { UasChoiceLanguage, UasChoiceSeed } from './mock-up4-choice-shared';

type LocalSeed = Omit<UasChoiceSeed, 'id' | 'en'> & { text: UasChoiceLanguage };
type DraftText = Omit<UasChoiceLanguage, 'steps' | 'sources'> & { steps: Array<[string, string]> };
const tex = String.raw;

function buildMassChoices(locale: 'id' | 'en'): LocalSeed[] {
  const t = (id: string, en: string) => locale === 'id' ? id : en;
  const lecture = (pages: number[], slides: string, id: string, en: string): FormulaSource => ({
    label: 'MS3103_PindahPanasMassa-16-2024.pdf',
    url: 'https://drive.google.com/file/d/1jb_8w4QL0gUcRJodIUKzNkx6dGmulSXf/view', pages,
    note: t('Slide ' + slides + '. ' + id, 'Slides ' + slides.replaceAll(' sampai ', ' to ') + '. ' + en),
  });
  const pattern = (paper: 'up1' | 'up2' | 'up2-25', number: number, page: number, id: string, en: string): FormulaSource => {
    const files = {
      up1: ['UP1_Perpan_PG_2024.pdf', '1aber6SW5ThoW0OEh6Gfs5hYekLHMohFt'],
      up2: ['UP2_Perpan_PG_2024.pdf', '1X2PoXKAw32RVOwfensjwveDN-F4JeSog'],
      'up2-25': ['UP 2 MC MS3103 Sem 1 20252026.pdf', '1tqpVGhG5L6UPTM0_nZYwpb4-dt8cMTYr'],
    };
    return { label: files[paper][0], url: 'https://drive.google.com/file/d/' + files[paper][1] + '/view', pages: [page],
      note: t('Pola nomor ' + number + ': ' + id + ' Isi soal UAS ini baru.', 'Question ' + number + ' pattern: ' + en + ' This UAS item uses new content.') };
  };
  const options = (labels: [string, string, string, string], feedback: [string, string, string, string]): UasChoiceLanguage['options'] =>
    labels.map((label, index) => ({ label, feedback: feedback[index] })) as UasChoiceLanguage['options'];
  const rows: LocalSeed[] = [];
  const add = (seed: Omit<LocalSeed, 'module' | 'text'>, text: DraftText, law: FormulaSource, example: FormulaSource) => {
    rows.push({ ...seed, module: 16, text: { ...text, sources: [law, example],
      steps: text.steps.map(([title, content]) => ({ title, content, formulaSources: [law] })),
    } });
  };

  add({ number: 27, difficulty: 'dasar', points: 2, demand: 'reasoning', correct: 'b', diagram: 'mixture' }, {
    title: t('Basis kadar dalam campuran', 'Composition bases in a mixture'),
    topic: t('Komposisi campuran', 'Mixture composition'),
    prompt: t(tex`Sampel gas biner memiliki $x_A=x_B$ dan $M_A<M_B$. Kedua spesies menempati volume sampel yang sama. Tinjau pernyataan berikut.

I. $C_A=C_B$.

II. Fraksi massa kedua spesies sama.

III. Massa B dalam sampel lebih besar daripada massa A.

Pilih kombinasi yang benar.`, tex`A binary gas sample has $x_A=x_B$ and $M_A<M_B$. Both species occupy the same sample volume. Consider these statements.

I. $C_A=C_B$.

II. The species have equal mass fractions.

III. The sample contains more mass of B than A.

Choose the correct combination.`),
    options: options(
      [t('I saja', 'I only'), t('I dan III', 'I and III'), t('II dan III', 'II and III'), t('I, II, dan III', 'I, II, and III')],
      [t('I benar, tetapi opsi ini melewatkan III. Dengan jumlah mol sama, massa B lebih besar karena massa molar B lebih besar.', 'I is true, but this choice omits III. At equal amounts in moles, B has more mass because its molar mass is larger.'),
       t('I dan III benar: konsentrasi molar sama pada volume yang sama, sedangkan massa mengikuti hasil kali jumlah mol dan massa molar.', 'I and III hold: equal moles in the same volume give equal molar concentrations, while mass also depends on molar mass.'),
       t('II keliru. Dengan jumlah mol sama dan massa molar berbeda, massa dan fraksi massa kedua spesies juga berbeda. I justru benar.', 'II is false. Equal mole amounts and different molar masses give different masses and mass fractions. I is also true.'),
       t('I dan III benar, tetapi II salah. Fraksi massa memakai massa total sebagai penyebut, sehingga massa B yang lebih besar memberi fraksi massa B lebih besar.', 'I and III are true, but II is false. Mass fraction divides by total mass, so the larger B mass gives B the larger mass fraction.')]),
    hint: t('Tulis massa sebagai jumlah mol dikali massa molar.', 'Write mass as amount in moles times molar mass.'),
    explanation: t(tex`Karena $C_A=C_B$ dan $\rho_i=M_iC_i$, kita memperoleh $\rho_A<\rho_B$. Maka I dan III benar.`, tex`Since $C_A=C_B$ and $\rho_i=M_iC_i$, we get $\rho_A<\rho_B$. Thus I and III are true.`),
    known: t('Campuran memiliki jumlah mol A dan B yang sama. B memiliki massa molar lebih besar.', 'The mixture contains equal amounts of A and B in moles. B has the larger molar mass.'),
    asked: t('Bandingkan konsentrasi molar dan massa kedua spesies.', 'Compare the species molar concentrations and masses.'),
    given: [tex`$x_A=x_B$, $M_A<M_B$.`, t(tex`$w_i$ menyatakan fraksi massa, disebut $m_i$ pada slide.`, tex`$w_i$ denotes mass fraction, written $m_i$ on the slides.`)],
    assumptions: [t('Kedua konsentrasi memakai volume sampel yang sama.', 'Both concentrations use the same sample volume.')],
    diagramCaption: t('Dua spesies dalam satu campuran. Simbol x dan w memakai basis mol dan massa; gambar tidak menyatakan jumlah partikel.', 'Two species in one mixture. Symbols x and w use molar and mass bases; the drawing does not represent particle counts.'),
    steps: [
      [t('Bandingkan konsentrasi molar', 'Compare molar concentrations'), t(tex`Kita memakai $x_i=C_i/(C_A+C_B)$. Penyebut kedua fraksi sama, jadi $x_A=x_B$ memberi $C_A=C_B$. Pernyataan I benar.`, tex`We use $x_i=C_i/(C_A+C_B)$. Both fractions share a denominator, so $x_A=x_B$ gives $C_A=C_B$. Statement I is true.`)],
      [t('Bandingkan massa kedua spesies', 'Compare the species masses'), t(tex`Massa per volume mengikuti $\rho_i=M_iC_i$. Dengan konsentrasi molar sama, $M_B>M_A$ memberi $\rho_B>\rho_A$. Maka $w_B>w_A$: II salah dan III benar. Jangan menyamakan basis mol dengan basis massa.`, tex`Mass per volume follows $\rho_i=M_iC_i$. At equal molar concentrations, $M_B>M_A$ gives $\rho_B>\rho_A$. Hence $w_B>w_A$: II is false and III is true. Keep molar and mass bases separate.`)],
    ],
    conclusion: t('Konsentrasi molar sama, tetapi B menyumbang massa lebih besar.', 'Molar concentrations are equal, but B contributes more mass.'),
    takeaway: t('Cek basis mol atau massa sebelum membandingkan kadar.', 'Check the molar or mass basis before comparing composition.'),
  }, lecture([3, 4], '6, 7', 'Hubungan konsentrasi, massa molar, serta fraksi mol dan massa.', 'Relations between concentration, molar mass, and mole and mass fractions.'),
  pattern('up1', 20, 5, 'menguji basis besaran dan satuan.', 'checking quantity bases and units.'));

  add({ number: 28, difficulty: 'dasar', points: 2, demand: 'reasoning', correct: 'd', diagram: 'diffusion', diagramData: { mode: 'generic', basis: 'molar', profile: 'linear', fluxLabel: tex`J_A^*` } }, {
    title: t('Arah difusi pada membran', 'Diffusion direction through a membrane'), topic: t('Hukum Fick', 'Fick’s law'),
    prompt: t(tex`Pada membran diam, sumbu $x$ mengarah dari kiri ke kanan. Konsentrasi molar total tetap. Konsentrasi $C_A$ turun secara linear ke kanan dan $D_{AB}>0$. Fluks molar difusi A memakai tanda positif ke kanan. Pernyataan mana yang benar?`, tex`In a stationary membrane, the $x$ axis points from left to right. Total molar concentration is constant. Concentration $C_A$ decreases linearly to the right and $D_{AB}>0$. Positive molar diffusion flux points right. Which statement is correct?`),
    options: options(
      [t('Fluks negatif karena gradien konsentrasi negatif.', 'Flux is negative because the concentration gradient is negative.'), t('Fluks nol karena membran tidak bergerak.', 'Flux is zero because the membrane is stationary.'), t('Fluks ke kiri, menuju konsentrasi lebih tinggi.', 'Flux points left, toward higher concentration.'), t('Fluks positif dan A bergerak ke kanan.', 'Flux is positive and A moves right.')],
      [t('Gradien memang negatif, tetapi tanda minus pada hukum Fick memberi fluks positif. A bergerak ke kanan menuju konsentrasi lebih rendah.', "The gradient is negative, but the minus sign in Fick’s law makes flux positive. A moves right toward lower concentration."), t('Medium diam tetap dapat meloloskan spesies lewat difusi.', 'A stationary medium can still carry species by diffusion.'), t('Pada model Fick ini, difusi menuju konsentrasi lebih rendah.', 'In this Fickian model, diffusion points toward lower concentration.'), t('Benar. Gradien negatif memberi fluks positif lewat hukum Fick.', 'Correct. Fick’s law turns the negative gradient into positive flux.')]),
    hint: t('Periksa tanda turunan dan tanda minus secara terpisah.', 'Check the derivative sign and the leading minus sign separately.'),
    explanation: t(tex`Kita punya $dC_A/dx<0$. Maka $J_A^*=-D_{AB}\,dC_A/dx>0$, searah sumbu $x$.`, tex`We have $dC_A/dx<0$. Thus $J_A^*=-D_{AB}\,dC_A/dx>0$, along the positive $x$ axis.`),
    known: t('Membran diam memisahkan sisi berkonsentrasi tinggi dan rendah.', 'A stationary membrane separates high and low concentrations.'),
    asked: t('Tentukan tanda dan arah fluks molar difusi A.', 'Determine the sign and direction of A’s molar diffusion flux.'),
    given: [tex`$dC_A/dx<0$, $D_{AB}>0$.`, t('Arah +x ke kanan.', 'The +x direction points right.')],
    assumptions: [t('Difusi satu dimensi; gerak besar medium diabaikan.', 'One-dimensional diffusion; bulk motion is negligible.'), t('Difusivitas dan konsentrasi molar total tetap.', 'Diffusivity and total molar concentration are constant.')],
    diagramCaption: t('Konsentrasi turun dari kiri ke kanan. Sumbu +x dan fluks positif mengarah ke kanan.', 'Concentration falls from left to right. The +x axis and positive flux point right.'),
    steps: [
      [t('Tetapkan arah acuan', 'Set the reference direction'), t(tex`Kita memilih kanan sebagai arah positif. Konsentrasi yang turun ke kanan memberi $dC_A/dx<0$. Medium diam menghapus adveksi, bukan gerak difusi spesies.`, tex`We choose right as positive. Concentration falling to the right means $dC_A/dx<0$. A stationary medium removes advection, not species diffusion.`)],
      [t('Gunakan tanda hukum Fick', 'Apply Fick’s sign convention'), t(tex`Untuk konsentrasi total tetap, $J_A^*=-D_{AB}\,dC_A/dx$. Nilai $D_{AB}$ positif, jadi fluks positif. A berpindah dari sisi kaya A menuju sisi miskin A.`, tex`At constant total concentration, $J_A^*=-D_{AB}\,dC_A/dx$. Since $D_{AB}$ is positive, flux is positive. A moves from the A-rich side to the A-poor side.`)],
    ], conclusion: t('A berdifusi ke kanan dengan fluks positif.', 'A diffuses right with positive flux.'), takeaway: t('Tanda fluks mengikuti sumbu yang kamu pilih.', 'The flux sign follows your chosen axis.'),
  }, lecture([4, 17], '8, 33, 34', 'Hukum Fick dan difusi tunak satu dimensi dalam medium diam.', 'Fick’s law and steady one-dimensional diffusion in a stationary medium.'),
  pattern('up1', 26, 7, 'menentukan arah perpindahan dari gradien.', 'finding transfer direction from a gradient.'));

  add({ number: 29, difficulty: 'lanjut', points: 3, demand: 'model', correct: 'a', diagram: 'diffusion', diagramData: { variant: 'flux-frame', mode: 'generic', basis: 'molar', profile: 'none' } }, {
    title: t('Dua kerangka untuk fluks spesies', 'Two reference frames for species flux'), topic: t('Fluks absolut dan difusi', 'Absolute and diffusive flux'),
    prompt: t(tex`Kecepatan molar rata-rata campuran biner mengarah ke $+x$. $J_A^*$ menyatakan fluks molar difusi terhadap kecepatan molar rata-rata. $N_A''$ menyatakan fluks molar terhadap koordinat tetap. Tinjau pernyataan berikut.

I. $J_A^*+J_B^*=0$.

II. $N_A''$ dapat positif ketika $J_A^*<0$.

III. $N_A''+N_B''$ selalu nol.

Pilih kombinasi yang benar.`, tex`The molar-average velocity of a binary mixture points in the $+x$ direction. $J_A^*$ is molar diffusion flux relative to the molar-average velocity. $N_A''$ is molar flux relative to fixed coordinates. Consider these statements.

I. $J_A^*+J_B^*=0$.

II. $N_A''$ can be positive when $J_A^*<0$.

III. $N_A''+N_B''$ is always zero.

Choose the correct combination.`),
    options: options([t('I dan II', 'I and II'), t('I dan III', 'I and III'), t('II saja', 'II only'), t('I, II, dan III', 'I, II, and III')],
      [t('I benar karena fluks difusi memakai kecepatan molar rata-rata. II juga benar jika fluks yang dibawa gerak campuran ke kanan melebihi difusi A ke kiri.', "I holds because diffusion flux uses the molar-average velocity. II also holds when mixture motion carries more A rightward than diffusion carries leftward."), t('III keliru. Campuran bergerak dapat memiliki fluks molar total bukan nol.', 'III is false. A moving mixture can have nonzero total molar flux.'), t('II benar, tetapi jumlah fluks difusi pada kerangka molar juga nol.', 'II is true, but the diffusive fluxes also sum to zero in the molar-average frame.'), t('III salah: jumlah fluks absolut mengikuti gerak molar campuran. Hanya jumlah fluks difusi terhadap kecepatan molar rata-rata yang harus nol.', "III is false: total absolute flux follows bulk molar motion. Only diffusion fluxes relative to the molar-average velocity must sum to zero.")]),
    hint: t(tex`Pisahkan $N_A''$ menjadi $J_A^*$ dan $x_AN_{\mathrm{tot}}''$.`, tex`Split $N_A''$ into $J_A^*$ and $x_AN_{\mathrm{tot}}''$.`),
    explanation: t(tex`Identitasnya $N_A''=J_A^*+x_AN_{\mathrm{tot}}''$. Adveksi positif dapat mengalahkan difusi negatif. Jumlah $J_i^*$ nol, tetapi jumlah $N_i''$ tidak harus nol.`, tex`The identity is $N_A''=J_A^*+x_AN_{\mathrm{tot}}''$. Positive advection can exceed negative diffusion. The $J_i^*$ sum to zero, but the $N_i''$ need not.`),
    known: t('A dapat berdifusi berlawanan dengan gerak rata-rata campuran.', 'A may diffuse opposite to the mixture’s average motion.'),
    asked: t('Bedakan jumlah dan tanda fluks pada dua kerangka acuan.', 'Distinguish flux sums and signs in the two reference frames.'),
    given: [tex`$N_{\mathrm{tot}}''=N_A''+N_B''$.`, t(tex`$J_i^*$ memakai kecepatan molar rata-rata; $N_i''$ memakai koordinat tetap.`, tex`$J_i^*$ uses the molar-average velocity; $N_i''$ uses fixed coordinates.`)],
    assumptions: [t('Campuran hanya memuat A dan B.', 'The mixture contains only A and B.'), t('Semua fluks memakai basis mol dan sumbu +x yang sama.', 'All fluxes use a molar basis and the same +x axis.')],
    diagramCaption: t('Fluks absolut menjumlahkan difusi relatif dan adveksi. Panjang panah tidak menunjukkan besar fluks.', 'Absolute flux adds relative diffusion and advection. Arrow lengths do not represent flux magnitudes.'),
    steps: [
      [t('Pisahkan gerak relatif dan gerak campuran', 'Separate relative and mixture motion'), t(tex`Kita memakai $N_A''=J_A^*+x_AN_{\mathrm{tot}}''$ dan persamaan sejenis untuk B. Jumlahkan keduanya. Karena $x_A+x_B=1$, hasilnya $J_A^*+J_B^*=0$. Jadi I benar.`, tex`We use $N_A''=J_A^*+x_AN_{\mathrm{tot}}''$ and the matching relation for B. Add them. Since $x_A+x_B=1$, we obtain $J_A^*+J_B^*=0$. So I is true.`)],
      [t('Periksa arah fluks absolut', 'Check the absolute flux direction'), t(tex`Jika $J_A^*<0$ tetapi $x_AN_{\mathrm{tot}}''>|J_A^*|$, maka $N_A''>0$. A tetap bergerak ke kanan terhadap alat ukur yang diam. II benar. Gerak campuran dapat memberi $N_{\mathrm{tot}}''\ne0$, sehingga III salah.`, tex`If $J_A^*<0$ but $x_AN_{\mathrm{tot}}''>|J_A^*|$, then $N_A''>0$. A still moves right relative to a fixed measuring device. II is true. Mixture motion can give $N_{\mathrm{tot}}''\ne0$, so III is false.`)],
    ], conclusion: t('I dan II benar; arah difusi saja belum menentukan arah fluks absolut.', 'I and II are true; diffusion direction alone does not fix absolute flux direction.'),
    takeaway: t('Sebutkan basis dan kerangka sebelum menjumlahkan fluks.', 'State the basis and frame before adding fluxes.'),
  }, lecture([7, 8, 9], '13 sampai 17', 'Fluks absolut memuat adveksi dan difusi; fluks difusi memakai kecepatan rata-rata tertentu.', 'Absolute flux contains advection and diffusion; diffusive flux uses a specified average velocity.'),
  pattern('up1', 34, 10, 'menilai beberapa mekanisme perpindahan dalam satu soal.', 'evaluating several transfer mechanisms in one item.'));

  add({ number: 30, difficulty: 'menengah', points: 2, demand: 'reasoning', correct: 'c', diagram: 'diffusion', diagramData: { mode: 'counterdiffusion', basis: 'molar', profile: 'linear' } }, {
    title: t('Tekanan naik pada difusi gas', 'Increasing pressure during gas diffusion'), topic: t('Difusivitas gas', 'Gas diffusivity'),
    prompt: t(tex`Kita membandingkan dua keadaan tunak. Dua gas ideal berdifusi berlawanan secara ekuimolar dalam tabung. Suhu, panjang tabung, dan fraksi mol pada kedua ujung tetap. Tekanan seragam dalam tabung dinaikkan. Gunakan $D_{AB}\propto1/p$ dan $C=p/(\mathcal RT)$. Bagaimana besar fluks molar A berubah?`, tex`We compare two steady states. Two ideal gases undergo equimolar counterdiffusion in a tube. Temperature, tube length, and end mole fractions stay fixed. The uniform pressure in the tube increases. Use $D_{AB}\propto1/p$ and $C=p/(\mathcal RT)$. How does A’s molar flux magnitude change?`),
    options: options(
      [t('Turun karena hanya D yang menentukan fluks.', 'It falls because only D sets the flux.'), t('Naik sebanding tekanan karena C naik.', 'It rises with pressure because C increases.'), t('Tetap karena hasil kali C dan D tetap.', 'It stays unchanged because the product of C and D stays constant.'), t('Menjadi nol karena tekanannya seragam.', 'It becomes zero because the pressure is uniform.')],
      [t('Konsentrasi molar total C juga berubah saat tekanan naik.', 'Total molar concentration C also changes when pressure rises.'), t('Kenaikan C diimbangi penurunan D pada model ini.', 'The increase in C is offset by the decrease in D in this model.'), t('Benar. Gradien fraksi mol tetap dan kedua pengaruh tekanan saling meniadakan.', 'Correct. The mole-fraction gradient stays fixed and the two pressure effects cancel.'), t('Tekanan seragam masih dapat disertai gradien fraksi mol.', 'Uniform pressure can coexist with a mole-fraction gradient.')]),
    hint: t('Tulis hukum Fick dalam fraksi mol, lalu bandingkan hasil kali C dan D.', 'Write Fick’s law using mole fraction, then compare the product of C and D.'),
    explanation: t(tex`Pada difusi ekuimolar, $N_A''=-CD_{AB}\,dx_A/dx$. Model memberi $CD_{AB}\propto p(1/p)$, jadi fluks tetap.`, tex`For equimolar diffusion, $N_A''=-CD_{AB}\,dx_A/dx$. The model gives $CD_{AB}\propto p(1/p)$, so flux stays unchanged.`),
    known: t('Tekanan berubah, tetapi suhu, geometri, dan fraksi mol ujung tetap.', 'Pressure changes while temperature, geometry, and end mole fractions stay fixed.'),
    asked: t('Bandingkan besar fluks sebelum dan sesudah tekanan berubah.', 'Compare flux magnitudes before and after the pressure changes.'),
    given: [tex`$D_{AB}\propto p^{-1}$; $C=p/(\mathcal RT)$.`, t(tex`$T$, $L$, $x_{A,1}$, dan $x_{A,2}$ tetap.`, tex`$T$, $L$, $x_{A,1}$, and $x_{A,2}$ stay fixed.`)],
    assumptions: [t('Gas ideal, difusi tunak satu dimensi, tanpa reaksi.', 'Ideal gases, steady one-dimensional diffusion, and no reaction.'), t('Fluks molar total nol; hubungan D terhadap tekanan berlaku pada rentang ini.', 'Total molar flux is zero; the pressure dependence of D applies over this range.')],
    diagramCaption: t('A dan B bertukar dengan fluks molar sama besar dan berlawanan. Fraksi mol ujung serta panjang tabung tetap.', 'A and B exchange at equal and opposite molar fluxes. End mole fractions and tube length stay fixed.'),
    steps: [
      [t('Pertahankan besaran batas yang sama', 'Keep the same boundary quantities'), t(tex`Kita menahan fraksi mol, bukan konsentrasi molar. Pada tabung tunak, $|dx_A/dx|=|x_{A,2}-x_{A,1}|/L$ tetap. Karena difusinya ekuimolar, fluks absolut sama dengan fluks difusi molar.`, tex`We hold mole fractions fixed, not molar concentrations. In the steady tube, $|dx_A/dx|=|x_{A,2}-x_{A,1}|/L$ stays fixed. Equimolar diffusion makes absolute and diffusive molar flux equal.`)],
      [t('Gabungkan kedua pengaruh tekanan', 'Combine both pressure effects'), t(tex`Hukum Fick memberi $|N_A''|=CD_{AB}|dx_A/dx|$. Konsentrasi total naik sebanding $p$, tetapi $D_{AB}$ turun sebanding $1/p$. Hasil kalinya tetap. Kesimpulan berubah jika yang kamu tahan justru beda konsentrasi molar.`, tex`Fick’s law gives $|N_A''|=CD_{AB}|dx_A/dx|$. Total concentration rises with $p$, while $D_{AB}$ falls with $1/p$. Their product stays constant. This conclusion changes if you instead hold the molar concentration difference fixed.`)],
    ], conclusion: t('Besar fluks tetap dalam model dan syarat pembanding ini.', 'Flux magnitude stays unchanged for this model and comparison.'),
    takeaway: t('Sebutkan apa yang tetap sebelum menyimpulkan pengaruh tekanan.', 'State what stays fixed before inferring a pressure effect.'),
  }, lecture([4, 5, 9], '7, 8, 9, 17', 'Gas ideal, hukum Fick, dan pendekatan pengaruh tekanan terhadap difusivitas gas.', 'Ideal gas relations, Fick’s law, and the approximate pressure dependence of gas diffusivity.'),
  pattern('up2-25', 29, 9, 'menguji perubahan parameter dengan kondisi lain tetap.', 'testing a parameter change while other conditions stay fixed.'));

  add({ number: 31, difficulty: 'menengah', points: 3, demand: 'model', correct: 'b', diagram: 'diffusion', diagramData: { mode: 'generic', basis: 'molar', profile: 'none' } }, {
    title: t('Profil setelah perubahan batas', 'Profile after a boundary change'), topic: t('Persamaan difusi', 'Diffusion equation'),
    prompt: t(tex`Konsentrasi pada kedua muka membran diam tiba-tiba berubah, lalu tetap. Difusi hanya menurut $x$, $D_{AB}$ tetap, dan tidak ada reaksi volume. Konsentrasi molar total tetap. Tinjau pernyataan berikut.

I. Profil konsentrasi langsung linear karena kedua batas tetap.

II. Setelah tunak, $d^2C_A/dx^2=0$.

III. Selama transien, konsentrasi di dalam membran masih dapat berubah.

Pilih kombinasi yang benar.`, tex`Concentrations at both faces of a stationary membrane suddenly change, then stay fixed. Diffusion occurs only along $x$, $D_{AB}$ is constant, and no volume reaction occurs. Total molar concentration is constant. Consider these statements.

I. The concentration profile becomes linear immediately because both boundaries are fixed.

II. At steady state, $d^2C_A/dx^2=0$.

III. During the transient, concentration inside the membrane can still change.

Choose the correct combination.`),
    options: options([t('I dan II', 'I and II'), t('II dan III', 'II and III'), t('III saja', 'III only'), t('I, II, dan III', 'I, II, and III')],
      [t('I menghapus penyimpanan spesies terlalu awal. Bagian dalam memerlukan waktu untuk menyesuaikan.', 'I removes species storage too early. The interior takes time to respond.'), t('Benar. Syarat batas tetap masih dapat menghasilkan respons transien di bagian dalam.', 'Correct. Fixed boundary conditions can still produce an interior transient.'), t('III benar. II juga benar setelah laju penyimpanan menjadi nol.', 'III is true. II is also true once the storage rate becomes zero.'), t('I keliru: linearitas mengikuti keadaan tunak, bukan sekadar batas tetap.', 'I is false: linearity follows from steady state, not merely fixed boundaries.')]),
    hint: t('Pertahankan turunan waktu sampai keadaan tunak berlaku.', 'Keep the time derivative until steady state applies.'),
    explanation: t(tex`Persamaan awalnya $\partial C_A/\partial t=D_{AB}\partial^2C_A/\partial x^2$. Batas tetap tidak menghapus suku waktu. Setelah tunak, profil menjadi linear.`, tex`The starting equation is $\partial C_A/\partial t=D_{AB}\partial^2C_A/\partial x^2$. Fixed boundaries do not remove the time term. At steady state, the profile becomes linear.`),
    known: t('Kondisi permukaan berubah lebih dulu; bagian dalam membran kemudian menyesuaikan.', 'Surface conditions change first; the membrane interior then responds.'),
    asked: t('Tentukan kapan persamaan tanpa suku waktu dapat dipakai.', 'Determine when the equation without a time term applies.'),
    given: [t(tex`$D_{AB}$ tetap; tidak ada reaksi volume.`, tex`$D_{AB}$ is constant; there is no volume reaction.`), t('Kedua konsentrasi permukaan tetap setelah perubahan awal.', 'Both surface concentrations stay fixed after the initial change.')],
    assumptions: [t('Medium diam; difusi satu dimensi dan konsentrasi total tetap.', 'Stationary medium, one-dimensional diffusion, and constant total concentration.'), t('Respons transien dibedakan dari keadaan tunak akhirnya.', 'The transient response is distinguished from its eventual steady state.')],
    diagramCaption: t('Dua konsentrasi batas tetap. Profil di dalam belum diasumsikan linear sebelum keadaan tunak.', 'Two fixed boundary concentrations. The interior profile is not assumed linear before steady state.'),
    steps: [
      [t('Simpan suku akumulasi dalam neraca', 'Retain accumulation in the balance'), t(tex`Kita mulai dari masuk dikurangi keluar sama dengan akumulasi. Dengan hukum Fick dan tanpa reaksi, hasilnya $\partial C_A/\partial t=D_{AB}\partial^2C_A/\partial x^2$. Nilai batas yang tetap tidak memaksa turunan waktu di bagian dalam menjadi nol.`, tex`We start with inflow minus outflow equal to accumulation. Fick’s law and no reaction give $\partial C_A/\partial t=D_{AB}\partial^2C_A/\partial x^2$. Fixed boundary values do not force the interior time derivative to vanish.`)],
      [t('Ambil batas keadaan tunak', 'Take the steady-state limit'), t(tex`Setelah tunak, $\partial C_A/\partial t=0$. Karena $D_{AB}$ positif dan tetap, $d^2C_A/dx^2=0$, sehingga $C_A=a+bx$. Jadi II dan III benar. I mencampur kondisi batas dengan keadaan seluruh membran.`, tex`At steady state, $\partial C_A/\partial t=0$. Since $D_{AB}$ is positive and constant, $d^2C_A/dx^2=0$, giving $C_A=a+bx$. Thus II and III are true. I confuses boundary conditions with the state of the whole membrane.`)],
    ], conclusion: t('II dan III benar; profil linear berlaku setelah tunak.', 'II and III are true; the linear profile applies at steady state.'),
    takeaway: t('Batas tetap masih dapat memicu proses yang berubah terhadap waktu.', 'Fixed boundaries can still drive a time-dependent process.'),
  }, lecture([15, 17], '29, 30, 33, 34', 'Persamaan difusi dan bentuk tunaknya tanpa reaksi volume.', 'The diffusion equation and its steady form without a volume reaction.'),
  pattern('up1', 23, 6, 'menguji asumsi yang menghapus suku persamaan.', 'checking the assumptions that remove equation terms.'));

  add({ number: 32, difficulty: 'menengah', points: 2, demand: 'reasoning', correct: 'a', diagram: 'diffusion', diagramData: { variant: 'interface', mode: 'generic', basis: 'molar', profile: 'none', fluxLabel: tex`N_A^{\prime\prime}` } }, {
    title: t('Neraca pada antarmuka dua fase', 'Balance at a two-phase interface'), topic: t('Syarat antarmuka', 'Interface conditions'),
    prompt: t(tex`A melewati antarmuka datar yang diam antara fase 1 dan fase 2 tanpa reaksi atau akumulasi di antarmuka. Kesetimbangan setempat memberi $C_{A,2}=KC_{A,1}$, dengan $K\ne1$ dan $C_{A,1}>0$. Semua fluks memakai arah normal yang sama. Pasangan syarat mana yang tepat?`, tex`A crosses a stationary plane interface between phases 1 and 2, with no interface reaction or accumulation. Local equilibrium gives $C_{A,2}=KC_{A,1}$, where $K\ne1$ and $C_{A,1}>0$. All fluxes use the same normal direction. Which pair of conditions is correct?`),
    options: options(
      [t('Fluks sama; konsentrasi kedua fase berbeda.', 'Equal fluxes; different concentrations in the two phases.'), t('Fluks dan konsentrasi kedua fase selalu sama.', 'Fluxes and concentrations are always equal across the phases.'), t('Fluks nol karena konsentrasi tidak kontinu.', 'Zero flux because concentration is discontinuous.'), t('Fluks berubah sebanding K, meski tanpa akumulasi.', 'Flux changes by a factor K despite no accumulation.')],
      [t('Benar. Neraca menjaga fluks, sedangkan kesetimbangan fase menentukan loncatan konsentrasi.', 'Correct. Conservation matches fluxes; phase equilibrium sets the concentration jump.'), t('Konsentrasi sama bertentangan dengan K bukan satu dan konsentrasi positif.', 'Equal concentrations conflict with K not equal to one and positive concentration.'), t('Loncatan kesetimbangan pada dua fase tidak berarti antarmuka kedap.', 'An equilibrium jump between phases does not make the interface impermeable.'), t('Fluks yang tidak sama memerlukan sumber, reaksi, atau akumulasi antarmuka.', 'Unequal fluxes require an interface source, reaction, or accumulation.')]),
    hint: t('Gunakan neraca spesies dan kesetimbangan sebagai dua syarat berbeda.', 'Use species conservation and equilibrium as two separate conditions.'),
    explanation: t(tex`Neraca memberi $N_{A,1}''=N_{A,2}''$. Kesetimbangan memberi $C_{A,2}=KC_{A,1}$, sehingga konsentrasi berbeda ketika $K\ne1$.`, tex`Conservation gives $N_{A,1}''=N_{A,2}''$. Equilibrium gives $C_{A,2}=KC_{A,1}$, so concentrations differ when $K\ne1$.`),
    known: t('A menembus batas dua fase yang berada pada kesetimbangan setempat.', 'A crosses the boundary between two locally equilibrated phases.'),
    asked: t('Tentukan besaran yang kontinu dan yang dapat meloncat.', 'Determine which quantity is continuous and which can jump.'),
    given: [tex`$C_{A,2}=KC_{A,1}$; $K\ne1$; $C_{A,1}>0$.`, t('Tidak ada reaksi atau akumulasi antarmuka.', 'There is no interface reaction or accumulation.')],
    assumptions: [t('Antarmuka datar dan diam; luas acuan kedua sisi sama.', 'The interface is plane and stationary; both sides use the same reference area.'), t('Semua fluks memakai basis mol dan arah normal yang sama.', 'All fluxes use a molar basis and the same normal direction.')],
    diagramCaption: t('Konsentrasi antarmuka kedua fase berbeda menurut K. Fluks melewati batas yang sama tanpa sumber atau akumulasi.', 'The two interface concentrations differ according to K. Flux crosses the same boundary without a source or accumulation.'),
    steps: [
      [t('Terapkan neraca pada antarmuka', 'Balance species at the interface'), t(tex`Ambil volume kendali sangat tipis di sekitar batas. Tidak ada reaksi atau akumulasi, jadi $A N_{A,1}''=A N_{A,2}''$. Dengan arah normal yang sama, kedua fluks sama tandanya dan besarnya.`, tex`Take a very thin control volume around the boundary. With no reaction or accumulation, $A N_{A,1}''=A N_{A,2}''$. Using the same normal direction gives equal flux signs and magnitudes.`)],
      [t('Tambahkan kesetimbangan fase', 'Add phase equilibrium'), t(tex`Kita memakai syarat kedua, $C_{A,2}=KC_{A,1}$. Karena $K\ne1$ dan konsentrasi positif, kedua konsentrasi berbeda. Kesetimbangan menghubungkan konsentrasi pada dua bahan; ia tidak menggantikan neraca spesies.`, tex`We apply the second condition, $C_{A,2}=KC_{A,1}$. Since $K\ne1$ and concentration is positive, the concentrations differ. Equilibrium relates concentrations in two materials; it does not replace species conservation.`)],
    ], conclusion: t('Fluks kontinu, sedangkan konsentrasi mengikuti loncatan kesetimbangan.', 'Flux is continuous, while concentration follows the equilibrium jump.'),
    takeaway: t('Kontinuitas fluks tidak selalu berarti kontinuitas konsentrasi.', 'Flux continuity does not always imply concentration continuity.'),
  }, lecture([14, 20, 21], '28, 39, 40, 41', 'Neraca spesies dan syarat antarmuka pada dua fase dengan konsentrasi yang berbeda.', 'Species conservation and interface conditions for two phases with different concentrations.'),
  pattern('up2-25', 35, 10, 'memilih syarat batas yang menutup model.', 'choosing boundary conditions that complete a model.'));

  add({ number: 33, difficulty: 'dasar', points: 2, demand: 'reasoning', correct: 'd', diagram: 'diffusion', diagramData: { variant: 'impermeable', mode: 'generic', basis: 'molar', profile: 'none', fluxLabel: tex`J_A^*(L,t)=0` } }, {
    title: t('Konsekuensi batas kedap', 'Consequences of an impermeable boundary'), topic: t('Syarat tanpa fluks', 'No-flux boundary condition'),
    prompt: t(tex`Lapisan padat diam masih mengalami difusi transien. Muka kanannya, $x=L$, kedap terhadap A. $D_{AB}>0$ dan konsentrasi total tetap. Tinjau pernyataan berikut.

I. $\left.\partial C_A/\partial x\right|_L=0$.

II. $C_A(L,t)$ boleh bernilai positif.

III. Fluks di setiap titik dalam lapisan harus nol.

Pilih kombinasi yang benar.`, tex`A stationary solid layer is still undergoing transient diffusion. Its right face, $x=L$, is impermeable to A. $D_{AB}>0$ and total concentration is constant. Consider these statements.

I. $\left.\partial C_A/\partial x\right|_L=0$.

II. $C_A(L,t)$ may be positive.

III. Flux must be zero at every point inside the layer.

Choose the correct combination.`),
    options: options([t('I saja', 'I only'), t('II dan III', 'II and III'), t('I, II, dan III', 'I, II, and III'), t('I dan II', 'I and II')],
      [t('I benar. II juga benar karena dinding kedap tidak menghilangkan A dari permukaan.', 'I is true. II is also true because an impermeable wall does not remove A from the surface.'), t('III keliru. Selama transien, gradien dan fluks masih dapat ada di bagian dalam.', 'III is false. During the transient, interior gradients and fluxes may remain.'), t('Syarat tanpa fluks berlaku pada muka kedap, bukan otomatis di seluruh lapisan.', 'The no-flux condition applies at the impermeable face, not automatically throughout the layer.'), t('Benar. Gradien pada batas nol, tetapi nilai konsentrasi tidak harus nol.', 'Correct. The boundary gradient is zero, but its concentration need not be zero.')]),
    hint: t('Dinding kedap menetapkan laju yang melintasinya, bukan kadar di dekatnya.', 'An impermeable wall fixes the rate crossing it, not the concentration next to it.'),
    explanation: t(tex`Tanpa adveksi, $J_A^*(L,t)=0$ memberi $\partial C_A/\partial x|_L=0$. Kondisi itu tidak menentukan $C_A(L,t)$ atau fluks di titik lain.`, tex`With no advection, $J_A^*(L,t)=0$ gives $\partial C_A/\partial x|_L=0$. That condition does not fix $C_A(L,t)$ or flux at other points.`),
    known: t('Satu muka menghalangi A menyeberang, sementara bagian dalam masih berubah.', 'One face blocks A from crossing while the interior still changes.'),
    asked: t('Tentukan konsekuensi batas kedap pada gradien dan konsentrasi.', 'Determine what an impermeable boundary implies for gradient and concentration.'),
    given: [tex`$J_A^*(L,t)=0$, $D_{AB}>0$.`, t('Proses masih transien; medium diam.', 'The process is transient; the medium is stationary.')],
    assumptions: [t('Difusi satu dimensi dan konsentrasi total tetap.', 'One-dimensional diffusion and constant total concentration.'), t('Tidak ada reaksi pada muka kedap.', 'There is no reaction at the impermeable face.')],
    diagramCaption: t('Batas kanan menghalangi fluks A. Profil konsentrasi di bagian dalam belum tentu seragam.', 'The right boundary blocks A flux. The interior concentration profile need not be uniform.'),
    steps: [
      [t('Ubah syarat fluks menjadi syarat gradien', 'Convert the flux condition to a gradient condition'), t(tex`Kita gunakan $J_A^*=-D_{AB}\partial C_A/\partial x$. Pada $x=L$, fluks nol dan $D_{AB}>0$. Jadi $\partial C_A/\partial x|_L=0$. Pernyataan I benar.`, tex`We use $J_A^*=-D_{AB}\partial C_A/\partial x$. At $x=L$, flux is zero and $D_{AB}>0$. Hence $\partial C_A/\partial x|_L=0$. Statement I is true.`)],
      [t('Batasi kesimpulan pada muka kedap', 'Limit the conclusion to the impermeable face'), t(tex`Gradien nol tidak memberi nilai konsentrasi nol. A dapat tetap berada di dekat dinding, jadi II benar. Selama transien, akumulasi memungkinkan fluks berbeda menurut posisi. Syarat pada satu muka tidak membuktikan III.`, tex`Zero gradient does not mean zero concentration. A may remain next to the wall, so II is true. During a transient, accumulation allows flux to vary with position. A condition at one face does not establish III.`)],
    ], conclusion: t('I dan II benar. Batas kedap menetapkan gradien, bukan nilai kadar.', 'I and II are true. The impermeable boundary sets the gradient, not the concentration value.'),
    takeaway: t('Bedakan syarat nilai tetap dari syarat fluks nol.', 'Distinguish a fixed-value condition from a zero-flux condition.'),
  }, lecture([4, 15, 20], '8, 29, 30, 40', 'Hukum Fick, akumulasi spesies, dan syarat dinding kedap berupa gradien nol.', 'Fick’s law, species accumulation, and the zero-gradient condition at an impermeable wall.'),
  pattern('up1', 15, 4, 'menilai syarat batas dan asumsi satu dimensi.', 'evaluating boundary conditions and one-dimensional assumptions.'));

  add({ number: 34, difficulty: 'menengah', points: 4, demand: 'calculation', correct: 'c', diagram: 'diffusion', diagramData: { mode: 'generic', basis: 'molar', profile: 'linear', fluxLabel: tex`J_A^*` } }, {
    title: t('Dari fluks molar ke fluks massa', 'From molar flux to mass flux'), topic: t('Difusi tunak pada membran', 'Steady membrane diffusion'),
    prompt: t(tex`A berdifusi tunak melalui membran diam setebal $2.0\,\mathrm{mm}$. Konsentrasi molar pada muka kiri dan kanan adalah $0.15$ dan $0.05\,\mathrm{kmol/m^3}$. Gunakan $D_{AB}=6.0\times10^{-10}\,\mathrm{m^2/s}$ dan $M_A=32\,\mathrm{kg/kmol}$. Abaikan reaksi dan adveksi; konsentrasi molar total tetap. Berapa **fluks massa A ke kanan**?`, tex`A diffuses steadily through a stationary membrane $2.0\,\mathrm{mm}$ thick. Left and right molar concentrations are $0.15$ and $0.05\,\mathrm{kmol/m^3}$. Use $D_{AB}=6.0\times10^{-10}\,\mathrm{m^2/s}$ and $M_A=32\,\mathrm{kg/kmol}$. Neglect reaction and advection; total molar concentration is constant. What is the **mass flux of A to the right**?`),
    options: options(
      [tex`$9.6\times10^{-10}\,\mathrm{kg/(m^2\,s)}$`, tex`$9.6\times10^{-4}\,\mathrm{kg/(m^2\,s)}$`, tex`$9.6\times10^{-7}\,\mathrm{kg/(m^2\,s)}$`, tex`$3.0\times10^{-8}\,\mathrm{kg/(m^2\,s)}$`],
      [t("Nilai ini memakai tebal $2\\,\\mathrm m$, padahal $2\\,\\mathrm{mm}=0.0020\\,\\mathrm m$. Penyebut seribu kali terlalu besar membuat fluks seribu kali terlalu kecil.", "This value uses thickness $2\\,\\mathrm m$, while $2\\,\\mathrm{mm}=0.0020\\,\\mathrm m$. A denominator a thousand times too large makes flux a thousand times too small."), t("Nilai ini seribu kali terlalu besar. Jika konsentrasi memakai $\\mathrm{mol/m^3}$, massa molar harus $0.032\\,\\mathrm{kg/mol}$, bukan angka 32 yang memakai $\\mathrm{kg/kmol}$.", "This value is a thousand times too large. Concentration in $\\mathrm{mol/m^3}$ needs molar mass $0.032\\,\\mathrm{kg/mol}$, not the number 32 expressed in $\\mathrm{kg/kmol}$."), t("Tebal $0.0020\\,\\mathrm m$ memberi fluks molar $3.0\\times10^{-8}\\,\\mathrm{kmol/(m^2\\,s)}$. Kalikan dengan $32\\,\\mathrm{kg/kmol}$ untuk memperoleh $9.6\\times10^{-7}\\,\\mathrm{kg/(m^2\\,s)}$.", "Thickness $0.0020\\,\\mathrm m$ gives molar flux $3.0\\times10^{-8}\\,\\mathrm{kmol/(m^2\\,s)}$. Multiplying by $32\\,\\mathrm{kg/kmol}$ gives $9.6\\times10^{-7}\\,\\mathrm{kg/(m^2\\,s)}$."), t("Angka $3.0\\times10^{-8}$ masih bersatuan $\\mathrm{kmol/(m^2\\,s)}$. Mengganti label satuannya tidak mengubah mol menjadi massa; kalikan dahulu dengan massa molar.", "The number $3.0\\times10^{-8}$ still has units of $\\mathrm{kmol/(m^2\\,s)}$. Relabeling units does not convert moles into mass; multiply by molar mass first.")]),
    hint: t('Selesaikan dalam kmol terlebih dahulu. Massa molar sudah memakai kg/kmol.', 'Work in kmol first. Molar mass already uses kg/kmol.'),
    explanation: t(tex`Fluks molar $J_A^*=D_{AB}(C_{A,1}-C_{A,2})/L=3.0\times10^{-8}\,\mathrm{kmol/(m^2\,s)}$. Maka $j_A=M_AJ_A^*=9.6\times10^{-7}\,\mathrm{kg/(m^2\,s)}$.`, tex`Molar flux is $J_A^*=D_{AB}(C_{A,1}-C_{A,2})/L=3.0\times10^{-8}\,\mathrm{kmol/(m^2\,s)}$. Hence $j_A=M_AJ_A^*=9.6\times10^{-7}\,\mathrm{kg/(m^2\,s)}$.`),
    known: t('Membran menghubungkan dua konsentrasi tetap. A berdifusi dari kiri ke kanan.', 'The membrane connects two fixed concentrations. A diffuses from left to right.'),
    asked: t('Hitung fluks massa, bukan laju massa total atau fluks molar.', 'Find mass flux, not total mass flow rate or molar flux.'),
    given: [tex`$L=2.0\,\mathrm{mm}=0.0020\,\mathrm m$.`, tex`$C_{A,1}=0.15,\ C_{A,2}=0.05\,\mathrm{kmol/m^3}$.`, tex`$D_{AB}=6.0\times10^{-10}\,\mathrm{m^2/s}$; $M_A=32\,\mathrm{kg/kmol}$.`],
    assumptions: [t('Keadaan tunak satu dimensi, luas penampang tetap, dan D tetap.', 'Steady one-dimensional conditions, constant cross section, and constant D.'), t('Medium diam, konsentrasi total tetap, tanpa reaksi.', 'Stationary medium, constant total concentration, and no reaction.')],
    diagramCaption: t('Dua muka membran berjarak L dengan konsentrasi C_A,1 dan C_A,2. Fluks ke kanan; skema tidak memakai skala panjang.', 'Two membrane faces separated by L have concentrations C_A,1 and C_A,2. Flux points right; the schematic is not drawn to length scale.'),
    steps: [
      [t('Hitung fluks pada basis molar', 'Calculate flux on a molar basis'), t(tex`Kita integralkan hukum Fick pada membran tunak tanpa reaksi. Profil konsentrasi linear memberi

$$J_A^*=D_{AB}\frac{C_{A,1}-C_{A,2}}{L}
=\frac{(6.0\times10^{-10})(0.15-0.05)}{0.0020}
=3.0\times10^{-8}\,\mathrm{kmol/(m^2\,s)}.$$

Fluks positif sesuai arah kanan.`, tex`We integrate Fick’s law across a steady membrane without reaction. The linear concentration profile gives

$$J_A^*=D_{AB}\frac{C_{A,1}-C_{A,2}}{L}
=\frac{(6.0\times10^{-10})(0.15-0.05)}{0.0020}
=3.0\times10^{-8}\,\mathrm{kmol/(m^2\,s)}.$$

Positive flux agrees with the rightward direction.`)],
      [t('Ubah basis dan periksa satuan', 'Change basis and check units'), t(tex`Tidak ada adveksi, sehingga konversi laju spesies memakai massa molar yang sama:

$$j_A=M_AJ_A^*
=(32\,\mathrm{kg/kmol})(3.0\times10^{-8}\,\mathrm{kmol/(m^2\,s)})
=9.6\times10^{-7}\,\mathrm{kg/(m^2\,s)}.$$

Satuan kmol saling menghapus. Luas membran tidak diperlukan karena soal meminta fluks.`, tex`With no advection, convert the species rate using its molar mass:

$$j_A=M_AJ_A^*
=(32\,\mathrm{kg/kmol})(3.0\times10^{-8}\,\mathrm{kmol/(m^2\,s)})
=9.6\times10^{-7}\,\mathrm{kg/(m^2\,s)}.$$

The kmol units cancel. Membrane area is unnecessary because the question asks for flux.`)],
    ], conclusion: t(tex`Fluks massa ke kanan adalah $9.6\times10^{-7}\,\mathrm{kg/(m^2\,s)}$.`, tex`Rightward mass flux is $9.6\times10^{-7}\,\mathrm{kg/(m^2\,s)}$.`),
    takeaway: t('Periksa tebal dalam meter dan basis massa molar sebelum menghitung.', 'Check thickness in metres and the molar-mass basis before calculating.'),
  }, lecture([3, 4, 17], '6, 7, 8, 33, 34', 'Hubungan massa dan mol, hukum Fick, serta fluks pada lapisan datar tunak. Angka berasal dari mock-up.', 'Mass/mole relations, Fick’s law, and steady plane-layer flux. Numerical data come from this mock.'),
  pattern('up1', 20, 5, 'menggabungkan hubungan singkat dengan konversi satuan.', 'combining a short relation with unit conversion.'));

  add({ number: 35, difficulty: 'lanjut', points: 3, demand: 'model', correct: 'b', diagram: 'reaction', diagramData: { variant: 'volume', rightBoundary: 'impermeable' } }, {
    title: t('Reaksi di seluruh lapisan', 'Reaction throughout a layer'), topic: t('Difusi dengan reaksi volume', 'Diffusion with a volume reaction'),
    prompt: t(tex`A masuk ke lapisan diam melalui $x=0$. Di seluruh volumenya, reaksi orde satu mengonsumsi A dengan laju $k_1C_A$. Keadaan sudah tunak, $D_{AB}$ dan konsentrasi total tetap, serta $C_A>0$. Muka $x=L$ kedap. Model dan perilaku mana yang benar?`, tex`A enters a stationary layer through $x=0$. A first-order reaction consumes A throughout the volume at rate $k_1C_A$. Conditions are steady, $D_{AB}$ and total concentration are constant, and $C_A>0$. The face at $x=L$ is impermeable. Which model and behavior are correct?`),
    options: options(
      [t('Profil linear dan fluks sama di semua posisi karena tunak.', 'The profile is linear and flux is constant everywhere because conditions are steady.'),
       t(tex`$D_{AB}C_A''-k_1C_A=0$; fluks ke kanan berkurang sepanjang lapisan.`, tex`$D_{AB}C_A''-k_1C_A=0$; rightward flux decreases along the layer.`),
       t(tex`$D_{AB}C_A''+k_1C_A=0$; reaksi bertindak sebagai sumber A.`, tex`$D_{AB}C_A''+k_1C_A=0$; the reaction acts as a source of A.`),
       t('Reaksi hanya mengubah syarat batas; persamaan di dalam tetap tanpa reaksi.', 'Reaction only changes the boundary condition; the interior equation remains reaction-free.')],
      [t('Tunak menghapus akumulasi, tetapi tidak menghapus konsumsi di dalam volume.', 'Steady state removes accumulation, but not consumption within the volume.'), t('Benar. Konsumsi membuat fluks keluar tiap irisan lebih kecil daripada fluks masuk.', 'Correct. Consumption makes the outflow from each slice smaller than its inflow.'), t('Tanda sumbernya salah. Konsumsi A memberi sumber spesies negatif.', 'The source sign is wrong. Consumption of A gives a negative species source.'), t('Reaksi terjadi di seluruh volume, sehingga masuk persamaan pengatur.', 'Reaction occurs throughout the volume, so it enters the governing equation.')]),
    hint: t('Tulis masuk dikurangi keluar dikurangi konsumsi sama dengan nol.', 'Write inflow minus outflow minus consumption equal to zero.'),
    explanation: t(tex`Neraca memberi $dJ_A^*/dx=-k_1C_A<0$. Dengan $J_A^*=-D_{AB}dC_A/dx$, kita memperoleh $D_{AB}C_A''-k_1C_A=0$.`, tex`Conservation gives $dJ_A^*/dx=-k_1C_A<0$. With $J_A^*=-D_{AB}dC_A/dx$, we obtain $D_{AB}C_A''-k_1C_A=0$.`),
    known: t('A berdifusi masuk dan habis melalui reaksi di dalam seluruh lapisan.', 'A diffuses into the layer and is consumed throughout its volume.'),
    asked: t('Pilih tanda suku reaksi dan perubahan fluks terhadap posisi.', 'Choose the reaction-term sign and the spatial change in flux.'),
    given: [tex`$\dot N_A'''=-k_1C_A$, $k_1>0$, $C_A>0$.`, tex`$C_A(0)=C_{A,0}>0$; $J_A^*(L)=0$.`],
    assumptions: [t('Tunak, satu dimensi, medium diam, serta D dan konsentrasi total tetap.', 'Steady, one-dimensional, stationary medium, with constant D and total concentration.'), t('Reaksi berlangsung dalam volume, bukan hanya pada permukaan.', 'Reaction occurs in the volume, not only at the surface.')],
    diagramCaption: t('Seluruh daerah mengonsumsi A dengan laju k₁C_A. Irisan dx menunjukkan fluks masuk dan keluar; muka kanan kedap.', 'The whole region consumes A at rate k₁C_A. A slice dx shows incoming and outgoing fluxes; the right face is impermeable.'),
    steps: [
      [t('Susun neraca pada satu irisan', 'Balance species in one slice'), t(tex`Untuk irisan setebal $dx$, kita punya $J_A^*(x)A-J_A^*(x+dx)A-k_1C_AA\,dx=0$. Bagi dengan $A\,dx$ dan ambil batasnya:

$$\frac{dJ_A^*}{dx}=-k_1C_A<0.$$

Fluks berkurang menuju muka kedap karena A habis selama melewati lapisan.`, tex`For a slice of thickness $dx$, we have $J_A^*(x)A-J_A^*(x+dx)A-k_1C_AA\,dx=0$. Divide by $A\,dx$ and take the limit:

$$\frac{dJ_A^*}{dx}=-k_1C_A<0.$$

Flux decreases toward the impermeable face because A is consumed as it crosses the layer.`)],
      [t('Masukkan hukum Fick', 'Insert Fick’s law'), t(tex`Dengan $J_A^*=-D_{AB}dC_A/dx$ dan D tetap, neraca menjadi $D_{AB}d^2C_A/dx^2-k_1C_A=0$. Kelengkungannya positif saat $C_A>0$. Jadi profil tidak linear. Keadaan tunak tetap mengizinkan fluks berubah ketika reaksi volume terjadi.`, tex`With $J_A^*=-D_{AB}dC_A/dx$ and constant D, the balance becomes $D_{AB}d^2C_A/dx^2-k_1C_A=0$. Curvature is positive when $C_A>0$, so the profile is not linear. Steady state still allows flux to vary when a volume reaction occurs.`)],
    ], conclusion: t('Pilih persamaan dengan suku konsumsi negatif; fluks ke kanan berkurang terhadap x.', 'Choose the equation with a negative consumption term; rightward flux decreases with x.'),
    takeaway: t('Tunak berarti tanpa akumulasi, bukan tanpa reaksi.', 'Steady state means no accumulation, not no reaction.'),
  }, lecture([15, 24, 25], '29, 30, 47, 48, 49', 'Neraca spesies dan model reaksi homogen orde satu dengan syarat batas.', 'Species conservation and the first-order homogeneous-reaction model with boundary conditions.'),
  pattern('up1', 11, 3, 'menghubungkan sumber volume dengan bentuk profil.', 'linking a volume source to the profile shape.'));

  add({ number: 36, difficulty: 'dasar', points: 2, demand: 'reasoning', correct: 'd', diagram: 'transient', diagramData: { quantity: 'C', trend: 'uptake' } }, {
    title: t('Kedalaman dua kali, waktu berapa kali?', 'Twice the depth, how much time?'), topic: t('Skala waktu difusi transien', 'Transient diffusion time scale'),
    prompt: t(tex`Pada padatan semi-tak hingga, $C_{A,i}$ seragam dan permukaan tetap pada $C_{A,s}>C_{A,i}$. Difusivitas D tetap. Rasio kadar mengikuti

$$\frac{C_A-C_{A,i}}{C_{A,s}-C_{A,i}}=\operatorname{erfc}\left(\frac{x}{2\sqrt{Dt}}\right).$$

Untuk mencapai **rasio kadar yang sama** pada kedalaman dua kali lebih besar, bagaimana waktu yang diperlukan berubah?`, tex`In a semi-infinite solid, $C_{A,i}$ is uniform and the surface stays at $C_{A,s}>C_{A,i}$. Diffusivity D is constant. The concentration ratio follows

$$\frac{C_A-C_{A,i}}{C_{A,s}-C_{A,i}}=\operatorname{erfc}\left(\frac{x}{2\sqrt{Dt}}\right).$$

To reach the **same concentration ratio** at twice the depth, how must the required time change?`),
    options: options(
      [t('Waktu tetap.', 'Time stays the same.'), t('Waktu menjadi dua kali.', 'Time doubles.'), t('Waktu menjadi setengah.', 'Time halves.'), t('Waktu menjadi empat kali.', 'Time becomes four times as long.')],
      [t('Kedalaman lebih besar mengubah argumen erfc jika waktu tetap.', 'A greater depth changes the erfc argument if time stays fixed.'), t('Waktu dua kali hanya menaikkan panjang difusi sebesar akar dua. Untuk kedalaman dua kali pada rasio kadar yang sama, waktu harus empat kali.', "Doubling time increases diffusion length only by the square root of two. Twice the depth at the same concentration ratio requires four times the time."), t('Waktu lebih pendek mengurangi penetrasi, berlawanan dengan target yang lebih dalam.', 'A shorter time reduces penetration, opposite to the deeper target.'), t('Benar. Argumen erfc tetap jika waktu berubah sebanding kuadrat kedalaman.', 'Correct. The erfc argument stays fixed when time scales with depth squared.')]),
    hint: t('Rasio kadar sama berarti argumen erfc sama.', 'The same concentration ratio requires the same erfc argument.'),
    explanation: t(tex`Kita menjaga $x/\sqrt{Dt}$ tetap. Dengan D tetap, $t\propto x^2$. Kedalaman dua kali memerlukan waktu empat kali.`, tex`We keep $x/\sqrt{Dt}$ fixed. With constant D, $t\propto x^2$. Twice the depth requires four times the time.`),
    known: t('Target kadar tetap, tetapi lokasi target bergeser lebih dalam.', 'The target concentration stays fixed, but its location moves deeper.'),
    asked: t('Bandingkan waktu untuk dua kedalaman tanpa mencari nilai erfc baru.', 'Compare times for two depths without finding a new erfc value.'),
    given: [tex`$x_2=2x_1$; $D$, $C_{A,i}$, $C_{A,s}$ ` + t('tetap.', 'stay fixed.'), t('Rasio kadar target sama pada kedua lokasi.', 'The target concentration ratio is the same at both locations.')],
    assumptions: [t('Padatan diam, difusi satu dimensi, tanpa reaksi volume.', 'Stationary solid, one-dimensional diffusion, and no volume reaction.'), t('Model semi-tak hingga tetap sesuai untuk kedua waktu.', 'The semi-infinite model remains suitable at both times.')],
    diagramCaption: t('Kadar A masuk dari permukaan tetap menuju bagian dalam. Kedalaman x diukur dari permukaan yang sama.', 'A enters from a fixed-concentration surface. Depth x is measured from the same surface.'),
    steps: [
      [t('Samakan keadaan tanpa dimensi', 'Match the dimensionless state'), t(tex`Untuk argumen positif, erfc turun secara monoton. Rasio kadar sama berarti $x_1/(2\sqrt{Dt_1})=x_2/(2\sqrt{Dt_2})$. Kita tidak perlu menghitung tabel erfc karena targetnya sama.`, tex`For a positive argument, erfc decreases monotonically. Equal concentration ratios require $x_1/(2\sqrt{Dt_1})=x_2/(2\sqrt{Dt_2})$. We do not need an erfc table because the target is the same.`)],
      [t('Bandingkan kuadrat kedalaman', 'Compare depth squared'), t(tex`Kuadratkan hubungan tadi: $t_2/t_1=(x_2/x_1)^2$. Ketika $x_2=2x_1$, hasilnya $t_2=4t_1$. Cek kembali syarat semi-tak hingga pada waktu yang lebih lama sebelum memakai hasil untuk benda bertebal hingga.`, tex`Square that relation: $t_2/t_1=(x_2/x_1)^2$. When $x_2=2x_1$, the result is $t_2=4t_1$. Recheck the semi-infinite condition at the longer time before applying the result to a finite solid.`)],
    ], conclusion: t('Waktu menjadi empat kali selama model semi-tak hingga tetap sesuai.', 'Time becomes four times as long while the semi-infinite model remains suitable.'),
    takeaway: t('Jarak penetrasi difusi bertambah sebanding akar waktu.', 'Diffusion penetration grows in proportion to the square root of time.'),
  }, lecture([27, 28, 30], '53, 54, 56, 60', 'Difusi transien, waktu tak berdimensi Dt/L², dan analogi solusi semi-tak hingga. Hubungan skala diturunkan dari bentuk erfc.', 'Transient diffusion, dimensionless time Dt/L², and the semi-infinite solution analogy. The scaling follows from the erfc form.'),
  pattern('up1', 8, 2, 'membandingkan pengaruh ukuran melalui hubungan pangkat.', 'comparing size effects through a power-law relation.'));

  add({ number: 37, difficulty: 'menengah', points: 3, demand: 'model', correct: 'a', diagram: 'transient', diagramData: { quantity: 'C', trend: 'uptake' } }, {
    title: t('Syarat untuk solusi erfc', 'Conditions for the erfc solution'), topic: t('Model semi-tak hingga', 'Semi-infinite model'),
    prompt: t(tex`A mulai meresap melalui muka $x=0$ dari padatan sangat tebal. Awalnya, kadar seragam $C_{A,i}$. Sejak $t=0$, reservoir menjaga kadar muka pada $C_{A,s}>C_{A,i}$. Untuk model semi-tak hingga dengan D tetap dan tanpa reaksi, tinjau syarat berikut.

I. $C_A(x,0)=C_{A,i}$ untuk $x>0$.

II. $C_A(0,t)=C_{A,s}$ untuk $t>0$.

III. $C_A(x\to\infty,t)=C_{A,i}$ pada waktu hingga.

Pilih kombinasi syarat yang diperlukan.`, tex`A starts entering a very thick solid through its face at $x=0$. The initial concentration is uniform at $C_{A,i}$. From $t=0$, a reservoir holds the face at $C_{A,s}>C_{A,i}$. For a semi-infinite model with constant D and no reaction, consider these conditions.

I. $C_A(x,0)=C_{A,i}$ for $x>0$.

II. $C_A(0,t)=C_{A,s}$ for $t>0$.

III. $C_A(x\to\infty,t)=C_{A,i}$ at finite time.

Choose the required combination.`),
    options: options([t('I, II, dan III', 'I, II, and III'), t('I dan II saja', 'I and II only'), t('II dan III saja', 'II and III only'), t('I dan III saja', 'I and III only')],
      [t('Benar. Model memerlukan satu kondisi awal dan kondisi pada kedua batas ruangnya.', 'Correct. The model needs an initial condition and conditions at both spatial boundaries.'), t('Batas jauh masih diperlukan untuk memilih solusi semi-tak hingga.', 'The far-field condition is still needed to select the semi-infinite solution.'), t('Tanpa kondisi awal, kadar dalam benda sebelum penyerapan belum ditetapkan.', 'Without the initial condition, the solid’s concentration before uptake is unspecified.'), t('Kondisi permukaan yang mendorong penyerapan belum ditetapkan.', 'The surface condition driving uptake is unspecified.')]),
    hint: t('Pisahkan satu kondisi awal dari dua kondisi batas ruang.', 'Separate one initial condition from two spatial boundary conditions.'),
    explanation: t('Ketiga syarat diperlukan. Kondisi awal memberi kadar semula, permukaan memberi masukan, dan batas jauh mempertahankan bagian yang belum terpengaruh.', 'All three conditions are required. The initial condition sets the starting concentration, the surface drives uptake, and the far field stays unaffected.'),
    known: t('Reservoir mempertahankan kadar muka setelah perubahan mendadak; bagian yang sangat jauh masih pada kadar awal.', 'The reservoir holds the face concentration after a sudden change; the far interior stays at its initial concentration.'),
    asked: t('Pilih kondisi awal dan batas yang membentuk masalah erfc.', 'Choose the initial and boundary conditions defining the erfc problem.'),
    given: [tex`$C_{A,s}>C_{A,i}$; $D>0$ ` + t('tetap.', 'is constant.'), t('Domain model x ≥ 0; penyerapan mulai pada t = 0.', 'The model domain is x ≥ 0; uptake starts at t = 0.')],
    assumptions: [t('Difusi satu dimensi dalam medium diam, tanpa reaksi volume.', 'One-dimensional diffusion in a stationary medium, without a volume reaction.'), t('Batas belakang benda belum memengaruhi daerah difusi selama waktu yang ditinjau.', 'The rear boundary has not affected the diffusion region during the time considered.')],
    diagramCaption: t('Permukaan berada pada x = 0. Bagian jauh masih berkadar awal; skema hanya menunjukkan bagian dekat permukaan.', 'The surface is at x = 0. The far interior retains its initial concentration; the schematic shows only the near-surface region.'),
    steps: [
      [t('Tetapkan keadaan awal dan batas ruang', 'Set the initial state and spatial boundaries'), t(tex`Kita menyelesaikan $\partial C_A/\partial t=D\,\partial^2C_A/\partial x^2$ pada $x>0$. Kondisi I menetapkan keadaan awal. Kondisi II menetapkan nilai muka, sedangkan III menetapkan keadaan jauh di dalam. Tidak satu pun menggantikan yang lain.`, tex`We solve $\partial C_A/\partial t=D\,\partial^2C_A/\partial x^2$ for $x>0$. Condition I sets the initial state. II sets the face value, while III sets the far interior. None replaces another.`)],
      [t('Cocokkan solusi dengan ketiga syarat', 'Match the solution to all three conditions'), t(tex`Bentuknya $C_A=C_{A,i}+(C_{A,s}-C_{A,i})\operatorname{erfc}[x/(2\sqrt{Dt})]$. Pada $x=0$, erfc bernilai satu. Saat $x$ jauh atau $t\to0^+$ pada $x>0$, erfc menuju nol. Ketiga syarat terpenuhi. Untuk benda bertebal hingga, model hanya pendekatan selama penetrasi masih dangkal.`, tex`The form is $C_A=C_{A,i}+(C_{A,s}-C_{A,i})\operatorname{erfc}[x/(2\sqrt{Dt})]$. At $x=0$, erfc equals one. As $x$ grows or $t\to0^+$ at $x>0$, erfc approaches zero. All three conditions hold. For a finite solid, this model is an approximation while penetration remains shallow.`)],
    ], conclusion: t('I, II, dan III diperlukan untuk model yang dinyatakan.', 'I, II, and III are required for the stated model.'),
    takeaway: t('Jangan mengganti kondisi awal dengan kondisi permukaan.', 'Do not replace an initial condition with a surface condition.'),
  }, lecture([27, 28, 30], '53, 54, 56, 60', 'Persamaan difusi, kondisi awal dan batas, serta penerapan analogi semi-tak hingga.', 'The diffusion equation, initial and boundary conditions, and the semi-infinite analogy.'),
  pattern('up2', 22, 6, 'menilai kondisi yang mendukung model semi-tak hingga.', 'checking conditions that support a semi-infinite model.'));

  add({ number: 38, difficulty: 'lanjut', points: 3, demand: 'reasoning', correct: 'c', diagram: 'reaction' }, {
    title: t('Film di depan katalis', 'Film before a catalyst'), topic: t('Film difusi dan reaksi permukaan', 'Diffusion film and surface reaction'),
    prompt: t(tex`A menyeberangi film diam setebal $\delta$ menuju katalis. Konsentrasi luar $C_{A,b}>0$ tetap. Pada permukaan, A habis dengan laju $k_sC_{A,s}$. Model tunak memberi

$$N_A''=\frac{D_{AB}}{\delta}(C_{A,b}-C_{A,s})=k_sC_{A,s}.$$

Ketika $k_s\delta/D_{AB}\gg1$, pasangan batas mana yang tepat?`, tex`A crosses a stationary film of thickness $\delta$ toward a catalyst. The outer concentration $C_{A,b}>0$ is fixed. At the surface, A is consumed at rate $k_sC_{A,s}$. The steady model gives

$$N_A''=\frac{D_{AB}}{\delta}(C_{A,b}-C_{A,s})=k_sC_{A,s}.$$

When $k_s\delta/D_{AB}\gg1$, which limiting pair is correct?`),
    options: options(
      [tex`$C_{A,s}\approx C_{A,b}$; $N_A''\approx k_sC_{A,b}$.`, tex`$C_{A,s}\to0$; $N_A''\to0$.`, tex`$C_{A,s}\ll C_{A,b}$; $N_A''\approx D_{AB}C_{A,b}/\delta$.`, tex`$C_{A,s}\approx C_{A,b}/2$; $N_A''$ ` + t('selalu berbanding lurus dengan k_s.', 'is always proportional to k_s.')],
      [t('Pasangan ini cocok untuk reaksi lambat, bukan reaksi sangat cepat.', 'This pair applies to slow reaction, not very fast reaction.'), t("Kadar muka mendekati nol ketika reaksi sangat cepat, tetapi hasil kali koefisien reaksi dan kadar muka tetap hingga. Film masih memasok A melalui gradien yang besar.", "Surface concentration approaches zero as reaction becomes very fast, but reaction rate coefficient times concentration has a finite limit. A large film gradient still supplies A."), t('Benar. Pasokan melalui film membatasi fluks saat reaksi permukaan sangat cepat.', 'Correct. Film transport limits flux when the surface reaction is very fast.'), t('Setengah kadar luar berlaku saat kedua hambatan sama. Pada batas reaksi sangat cepat, kadar muka jauh lebih kecil dan fluks mendekati batas difusi, bukan terus naik sebanding laju reaksi.', "Half the bulk concentration applies when the two resistances match. With very fast reaction, surface concentration is much lower and flux approaches a diffusion limit.")]),
    hint: t('Cari C_A,s dari kesamaan dua laju sebelum mengambil batas reaksi cepat.', 'Find C_A,s from the equal rates before taking the fast-reaction limit.'),
    explanation: t(tex`Neraca memberi $C_{A,s}/C_{A,b}=1/(1+k_s\delta/D_{AB})$. Saat rasionya besar, kadar muka kecil dan fluks mendekati batas pasokan film.`, tex`The balance gives $C_{A,s}/C_{A,b}=1/(1+k_s\delta/D_{AB})$. At a large ratio, surface concentration is small and flux approaches the film-supply limit.`),
    known: t('Reaksi hanya terjadi pada katalis. Film mengantar A dari daerah luar ke permukaan.', 'Reaction occurs only at the catalyst. The film carries A from the outer region to the surface.'),
    asked: t('Tentukan kadar muka dan pembatas fluks pada reaksi sangat cepat.', 'Determine surface concentration and the flux limit for a very fast reaction.'),
    given: [tex`$N_A''=(D_{AB}/\delta)(C_{A,b}-C_{A,s})=k_sC_{A,s}$.`, tex`$k_s\delta/D_{AB}\gg1$; $k_s$ ` + t('bersatuan m/s.', 'has units m/s.')],
    assumptions: [t('Tunak satu dimensi, D tetap, serta tidak ada reaksi di dalam film.', 'Steady one-dimensional conditions, constant D, and no reaction within the film.'), t('A cukup encer sehingga adveksi dapat diabaikan; kedua laju memakai basis konsentrasi yang sama.', 'A is dilute enough to neglect advection; both rates use the same concentration basis.')],
    diagramCaption: t('A berdifusi dari C_A,b menuju permukaan berkadar C_A,s melalui film setebal δ. Reaksi hanya terjadi pada permukaan.', 'A diffuses from C_A,b to the surface at C_A,s through a film of thickness δ. Reaction occurs only at the surface.'),
    steps: [
      [t('Samakan laju pasokan dan konsumsi', 'Match supply and consumption rates'), t(tex`Tidak ada akumulasi di permukaan, jadi kedua laju harus sama. Kita susun ulang:

$$\frac{C_{A,s}}{C_{A,b}}=\frac{1}{1+k_s\delta/D_{AB}},\qquad
N_A''=\frac{C_{A,b}}{\delta/D_{AB}+1/k_s}.$$

Kedua suku penyebut fluks adalah hambatan film dan reaksi pada basis yang sama.`, tex`With no surface accumulation, the two rates must match. Rearranging gives

$$\frac{C_{A,s}}{C_{A,b}}=\frac{1}{1+k_s\delta/D_{AB}},\qquad
N_A''=\frac{C_{A,b}}{\delta/D_{AB}+1/k_s}.$$

The flux denominator contains film and reaction resistances on the same basis.`)],
      [t('Ambil batas reaksi cepat', 'Take the fast-reaction limit'), t(tex`Jika $k_s\delta/D_{AB}\gg1$, maka $1/k_s\ll\delta/D_{AB}$. Hambatan film mendominasi, jadi $N_A''\approx D_{AB}C_{A,b}/\delta$. Konsentrasi muka menjadi kecil. Menaikkan $k_s$ lagi hanya sedikit membantu; menipiskan film dapat menaikkan pasokan.`, tex`If $k_s\delta/D_{AB}\gg1$, then $1/k_s\ll\delta/D_{AB}$. Film resistance dominates, giving $N_A''\approx D_{AB}C_{A,b}/\delta$. Surface concentration becomes small. Increasing $k_s$ further helps little; thinning the film can increase supply.`)],
    ], conclusion: t('Kadar permukaan kecil dan difusi melalui film membatasi fluks.', 'Surface concentration is small and diffusion through the film limits flux.'),
    takeaway: t('Reaksi yang makin cepat tetap dibatasi laju pasokan ke permukaan.', 'An increasingly fast reaction remains limited by supply to the surface.'),
  }, lecture([17, 23], '33, 34, 46', 'Difusi tunak dan neraca reaksi permukaan. Bentuk dua hambatan diturunkan untuk konsumsi A pada data model soal.', 'Steady diffusion and the surface-reaction balance. The two-resistance form is derived for A consumption in the stated model.'),
  pattern('up2', 8, 2, 'menafsirkan perbandingan dua hambatan pada batas rasio besar.', 'interpreting two resistances in a large-ratio limit.'));

  add({ number: 39, difficulty: 'menengah', points: 2, demand: 'reasoning', correct: 'b', diagram: 'transient', diagramData: { quantity: 'C', trend: 'uptake', variant: 'large-biot' } }, {
    title: t('Apa arti Biot massa besar?', 'What does a large mass Biot number mean?'), topic: t('Bilangan Biot massa', 'Mass Biot number'),
    prompt: t(tex`A masuk ke lapisan gel dari fluida. Panjang difusi di dalam gel adalah L. Koefisien luar $h_m$ dan difusivitas dalam D memakai basis konsentrasi yang sama; tidak ada loncatan partisi. Diketahui $Bi_m=h_mL/D\gg1$. Tinjau pernyataan berikut.

I. Konsentrasi di seluruh gel pasti seragam selama transien.

II. Hambatan perpindahan luar kecil dibanding hambatan difusi dalam.

III. Profil konsentrasi di dalam gel dapat tetap penting.

Pilih kombinasi yang benar.`, tex`A enters a gel layer from a fluid. The internal diffusion length is L. External coefficient $h_m$ and internal diffusivity D use the same concentration basis; there is no partition jump. Given $Bi_m=h_mL/D\gg1$, consider these statements.

I. Concentration throughout the gel must be uniform during the transient.

II. External transfer resistance is small compared with internal diffusion resistance.

III. The concentration profile inside the gel can remain important.

Choose the correct combination.`),
    options: options([t('I dan II', 'I and II'), t('II dan III', 'II and III'), t('I saja', 'I only'), t('I, II, dan III', 'I, II, and III')],
      [t('I keliru. Hambatan dalam yang besar tidak mendukung konsentrasi internal seragam.', 'I is false. Large internal resistance does not support a uniform internal concentration.'), t('Benar. Bi_m besar menunjukkan bahwa perubahan kadar di dalam benda perlu diperhatikan.', 'Correct. Large Bi_m means internal concentration variations need attention.'), t('Kamu membalik makna rasio hambatan. Bi_m besar bukan syarat kadar seragam.', 'This reverses the resistance ratio. Large Bi_m is not a uniform-concentration condition.'), t('II dan III benar, tetapi I bertentangan dengan peran hambatan dalam.', 'II and III are true, but I conflicts with the role of internal resistance.')]),
    hint: t(tex`Bandingkan $L/(DA)$ dengan $1/(h_mA)$.`, tex`Compare $L/(DA)$ with $1/(h_mA)$.`),
    explanation: t(tex`Rasio hambatan dalam terhadap luar adalah $[L/(DA)]/[1/(h_mA)]=Bi_m$. Nilai besar berarti hambatan dalam lebih besar; kadar permukaan dapat mendekati fluida tanpa membuat seluruh gel seragam.`, tex`The internal-to-external resistance ratio is $[L/(DA)]/[1/(h_mA)]=Bi_m$. A large value means larger internal resistance; the surface may approach the fluid concentration without making the whole gel uniform.`),
    known: t('Fluida memasok A ke gel. Difusi di dalam gel bersaing dengan perpindahan di luar.', 'A fluid supplies A to a gel. Internal diffusion competes with external transfer.'),
    asked: t('Tafsirkan perbandingan hambatan dan kebutuhan profil konsentrasi internal.', 'Interpret the resistance ratio and the need for an internal concentration profile.'),
    given: [tex`$Bi_m=h_mL/D\gg1$.`, t('Koefisien dan konsentrasi memakai basis sama; partisi tidak menimbulkan loncatan kadar.', 'Coefficients and concentrations use the same basis; partitioning causes no concentration jump.')],
    assumptions: [t('Gel diam, geometri lapisan datar, sifat tetap, tanpa reaksi.', 'Stationary gel, plane-layer geometry, constant properties, and no reaction.'), t('Fluida luar tercampur sehingga memiliki kadar curah yang jelas.', 'The external fluid is mixed, with a well-defined bulk concentration.')],
    diagramCaption: t('A masuk dari muka gel ke bagian dalam. Bi_m besar mengizinkan kadar di dalam berbeda menurut posisi.', 'A enters the gel through its surface. Large Bi_m allows internal concentration to vary with position.'),
    steps: [
      [t('Susun rasio hambatan pada basis sama', 'Form the resistance ratio on one basis'), t(tex`Kita memakai $R_{\mathrm{dalam}}=L/(DA)$ dan $R_{\mathrm{luar}}=1/(h_mA)$. Rasio keduanya adalah $Bi_m$. Saat $Bi_m\gg1$, hambatan luar jauh lebih kecil. Jadi II benar.`, tex`We use $R_{\mathrm{inside}}=L/(DA)$ and $R_{\mathrm{outside}}=1/(h_mA)$. Their ratio is $Bi_m$. When $Bi_m\gg1$, external resistance is much smaller. Thus II is true.`)],
      [t('Bedakan muka benda dari bagian dalam', 'Distinguish the surface from the interior'), t(tex`Hambatan luar kecil mendukung kadar muka yang mendekati kesetimbangan dengan fluida. Difusi di dalam tetap memerlukan waktu dan dapat membentuk gradien kuat. Jadi III benar, sedangkan I salah. Jangan menerapkan kondisi muka pada seluruh volume gel.`, tex`Small external resistance supports a surface concentration near equilibrium with the fluid. Internal diffusion still takes time and may create strong gradients. Thus III is true and I is false. Do not extend the surface condition to the whole gel volume.`)],
    ], conclusion: t('II dan III benar; model kadar seragam tidak mengikuti Bi_m besar.', 'II and III are true; large Bi_m does not imply a uniform-concentration model.'),
    takeaway: t('Cek urutan pembilang dan penyebut saat menafsirkan bilangan tanpa dimensi.', 'Check numerator and denominator when interpreting a dimensionless number.'),
  }, lecture([28, 29], '55, 56, 57, 58', 'Biot massa, batas Bi_m besar, serta profil transien di dalam benda. Rasio hambatan diturunkan pada basis konsentrasi yang sama.', 'Mass Biot number, the large-Bi_m limit, and internal transient profiles. The resistance ratio is derived on a common concentration basis.'),
  pattern('up2', 8, 2, 'menghubungkan Biot besar dengan hambatan dan gradien di dalam benda.', 'linking large Biot number to internal resistance and gradients.'));

  add({ number: 40, difficulty: 'menengah', points: 2, demand: 'reasoning', correct: 'a', diagram: 'transient', diagramData: { quantity: 'C', trend: 'uptake' } }, {
    title: t('Fluks sesaat dan jumlah terserap', 'Instantaneous flux and absorbed amount'), topic: t('Fluks transien dan jumlah kumulatif', 'Transient flux and cumulative amount'),
    prompt: t(tex`Padatan semi-tak hingga mula-mula berkadar seragam $C_{A,i}$. Sejak $t=0$, satu muka tetap pada $C_{A,s}>C_{A,i}$. D tetap, tanpa reaksi atau adveksi. Setelah waktu positif berjalan, apa yang terjadi pada **fluks masuk sesaat** dan **jumlah A yang sudah masuk per luas**?`, tex`A semi-infinite solid initially has uniform concentration $C_{A,i}$. From $t=0$, one face stays at $C_{A,s}>C_{A,i}$. D is constant, with no reaction or advection. As positive time passes, what happens to the **instantaneous inward flux** and the **amount of A already admitted per area**?`),
    options: options(
      [t('Fluks menurun; jumlah kumulatif bertambah.', 'Flux decreases; the cumulative amount increases.'), t('Fluks tetap; jumlah kumulatif bertambah linear.', 'Flux stays constant; the cumulative amount grows linearly.'), t('Fluks dan jumlah kumulatif sama-sama menurun.', 'Both flux and cumulative amount decrease.'), t('Fluks naik karena permukaan terus memasok A.', 'Flux rises because the surface keeps supplying A.')],
      [t('Benar. Fluks tetap positif, tetapi mengecil saat gradien dekat permukaan melandai.', 'Correct. Flux stays positive but decreases as the near-surface gradient becomes less steep.'), t('Kadar muka tetap menjaga nilai batas. Gradien muka tetap turun saat penetrasi bertambah dalam, sehingga fluks menurun dan jumlah kumulatif bertambah sebanding akar waktu.', "Fixed surface concentration holds a boundary value. The surface gradient falls as penetration deepens, so flux decreases while cumulative uptake grows with the square root of time."), t('Jumlah yang sudah masuk tetap bertambah selama fluks masuk positif.', 'The admitted amount keeps increasing while inward flux is positive.'), t('Sumber tetap mempertahankan kadar muka; penetrasi yang makin dalam menurunkan gradien muka.', 'The source maintains surface concentration; deeper penetration reduces the surface gradient.')]),
    hint: t('Bedakan laju sesaat dari integral laju terhadap waktu.', 'Distinguish an instantaneous rate from its time integral.'),
    explanation: t(tex`Solusi erfc memberi $J_s=(C_{A,s}-C_{A,i})\sqrt{D/(\pi t)}>0$. Fluks turun seperti $t^{-1/2}$, sedangkan integralnya bertambah seperti $\sqrt t$.`, tex`The erfc solution gives $J_s=(C_{A,s}-C_{A,i})\sqrt{D/(\pi t)}>0$. Flux falls as $t^{-1/2}$, while its integral grows as $\sqrt t$.`),
    known: t('Permukaan mempertahankan kadar tinggi dan A menyebar semakin dalam.', 'The surface maintains a high concentration while A spreads deeper.'),
    asked: t('Bandingkan tren laju masuk dan jumlah yang telah masuk.', 'Compare the trends in entry rate and the amount already admitted.'),
    given: [tex`$C_{A,s}>C_{A,i}$; $D>0$ ` + t('tetap.', 'is constant.'), t('Waktu yang ditinjau t > 0.', 'The time considered is t > 0.')],
    assumptions: [t('Medium diam, difusi satu dimensi, konsentrasi total tetap, tanpa reaksi.', 'Stationary medium, one-dimensional diffusion, constant total concentration, and no reaction.'), t('Model semi-tak hingga sesuai; kadar permukaan berubah mendadak lalu tetap.', 'The semi-infinite model applies; surface concentration changes suddenly, then stays fixed.')],
    diagramCaption: t('Kadar bertambah dekat permukaan dan meresap makin dalam. Gradien muka melandai, tetapi A tetap masuk.', 'Concentration rises near the surface and penetrates deeper. The surface gradient becomes less steep, but A keeps entering.'),
    steps: [
      [t('Cari fluks dari gradien permukaan', 'Find flux from the surface gradient'), t(tex`Kita turunkan solusi erfc menurut x lalu pakai hukum Fick pada $x=0$:

$$J_s(t)=(C_{A,s}-C_{A,i})\sqrt{\frac{D}{\pi t}}.$$

Untuk $t>0$, tandanya positif. Besarnya turun seperti $t^{-1/2}$ karena daerah difusi bertambah dalam.`, tex`We differentiate the erfc solution along x, then apply Fick’s law at $x=0$:

$$J_s(t)=(C_{A,s}-C_{A,i})\sqrt{\frac{D}{\pi t}}.$$

For $t>0$, the sign is positive. The magnitude falls as $t^{-1/2}$ as the diffusion region extends deeper.`)],
      [t('Integralkan laju untuk memperoleh jumlah', 'Integrate the rate to obtain the amount'), t(tex`Jumlah mol yang masuk per luas adalah

$$\frac{n_A(t)}{A}=\int_0^tJ_s(\tau)\,d\tau
=2(C_{A,s}-C_{A,i})\sqrt{\frac{Dt}{\pi}}.$$

Hasil ini terus bertambah. Fluks ideal menjadi sangat besar ketika $t\to0^+$, tetapi integralnya tetap hingga. Jadi laju yang menurun tidak berarti jumlah kumulatif menurun.`, tex`The amount in moles entering per area is

$$\frac{n_A(t)}{A}=\int_0^tJ_s(\tau)\,d\tau
=2(C_{A,s}-C_{A,i})\sqrt{\frac{Dt}{\pi}}.$$

This amount keeps growing. The ideal flux becomes very large as $t\to0^+$, but its integral remains finite. A falling rate therefore does not imply a falling cumulative amount.`)],
    ], conclusion: t('Fluks masuk menurun tetapi tetap positif; jumlah A yang masuk terus bertambah.', 'Inward flux decreases but stays positive; the admitted amount of A keeps increasing.'),
    takeaway: t('Pisahkan besaran sesaat dari jumlah kumulatif yang kamu hitung.', 'Keep instantaneous quantities separate from cumulative amounts.'),
  }, lecture([4, 27, 30], '8, 53, 54, 60', 'Hukum Fick dan analogi fluks transien semi-tak hingga. Jumlah kumulatif diturunkan dengan integrasi waktu.', 'Fick’s law and the semi-infinite transient-flux analogy. The cumulative amount follows by time integration.'),
  pattern('up2-25', 6, 2, 'membaca tren fluks permukaan pada perubahan suhu mendadak, diadaptasi ke konsentrasi.', 'reading surface-flux trends after a sudden temperature change, adapted here to concentration.'));
  return rows;
}

const indonesian = buildMassChoices('id');
const english = buildMassChoices('en');
export const massChoiceSeeds: UasChoiceSeed[] = indonesian.map(({ text, ...seed }, index) => ({ ...seed, id: text, en: english[index].text }));
