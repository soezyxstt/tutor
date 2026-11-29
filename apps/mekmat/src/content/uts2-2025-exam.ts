/** Redaction-free transcriptions of both language blocks, question sheet page 1. */
export const uts2Originals2025: Record<number, string> = {
  1: String.raw`[40%] Sebuah tangki silinder bertekanan dengan ujung datar dibebani oleh momen puntir $T=90$ kNm dan momen lentur $M=100$ kNm, seperti ditunjukkan pada gambar di bawah. Tangki memiliki jari-jari luar $r=300$ mm dan ketebalan dinding $t=25$ mm. Berapakah nilai maksimum tekanan internal $p$ yang diizinkan jika material silinder tersebut adalah baja A-36 dengan tegangan luluh tarik $S_y=250$ MPa?

[40%] A pressurized cylindrical tank with flat ends is loaded by torques $T=90$ kNm and bending moment $M=100$ kNm, as shown in figure above. The tank has an outer radius of $r=300$ mm and wall thickness $t=25$ mm. What is the maximum permissible value of the internal pressure $p$ if the material of the cylinder is A-36 steel with tensile yield strength $S_y=250$ MPa.`,
  2: String.raw`[60%] Sebuah braket $ABCD$ berupa pipa terdiri dari lengan vertikal $AB$ ($L=2$ m), lengan horizontal $BC$ yang sejajar dengan sumbu $x_0$, dan lengan horizontal $CD$ yang sejajar dengan sumbu $z_0$ (lihat gambar). Panjang lengan $BC$ dan $CD$ masing-masing adalah $b_1=1{,}5$ m dan $b_2=1{,}5$ m. Diameter luar dan dalam braket adalah $d_2=190$ mm dan $d_1=170$ mm. Sebuah beban miring $P=10$ kN bekerja pada titik $D$ berarah $DH$.

Dengan menggunakan lingkaran Mohr, tentukan:

- a. Tentukan besar tegangan normal maksimum (tegangan utama) dan tegangan geser maksimum yg terjadi pada titik $S$ yang terdapat pada potongan $a-a$. Abaikan tegangan akibat gaya geser.
- b. Pada gambar keadaan tegangan di titik $S$ itu, gambarkan arah bidang di mana tegangan geser maksimum terjadi.

[60%] A bracket $ABCD$ having a hollow circular cross section consists of a vertical arm $AB$ ($L=2$ m), a horizontal arm $BC$ parallel to the $x_0$ axis, and a horizontal arm $CD$ parallel to the $z_0$ axis (see figure). The arms $BC$ and $CD$ have lengths $b_1=1.5$ m and $b_2=1.5$ m, respectively. The outer and inner diameters of the bracket are $d_2=190$ mm and $d_1=170$ mm. An inclined load $P=10$ kN acts at point $D$ along line $DH$. By Mohr circle, determine:

- a. At Point $S$ in section $a-a$, determine the magnitude of the maximum normal stress (principal stress) and the maximum shear stress that occurs. The stress due to shear force could be neglected.
- b. In the state of stress at Point $S$, indicate the orientation of the plane on which the maximum shear stress occurs`,
};

export const uts2Figures2025 = {
  1: { src: '/exam-figures/uts2-2025-q1.svg', alt: 'Tangki silinder tertutup pada sumbu x₀, dengan pasangan momen lentur M dan puntir T di kedua ujung. Sumbu y₀ ke atas, z₀ ke kiri bawah.', page: 1 },
  2: { src: '/exam-figures/uts2-2025-q2.svg', alt: 'Braket pipa dengan lengan AB vertikal sepanjang L, BC sepanjang b₁, CD sepanjang b₂. Beban P mengikuti garis DH; inset memperlihatkan titik S di sisi +x₀ pada penampang a–a.', page: 1 },
} as const;
