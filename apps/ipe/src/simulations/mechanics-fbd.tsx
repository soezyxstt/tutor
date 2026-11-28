import type { Locale } from './types';
import { text } from '../lib/i18n';
import { Svg } from './common';
import { Formula, InlineMathText, SvgMath } from './math';

const force = 'var(--primary)', inertia = 'var(--warning)', ink = 'var(--muted-foreground)';

/** Symbolic realization of the supplied unity-DC force-sensor transfer model.
 * No mass, stiffness, damping, or geometric dimensions are invented. */
export function ForceSensorFbd({ locale }: { locale: Locale }) {
  return <div data-ipe-fbd="force-sensor">
    <Svg viewBox="0 0 500 205" label={text(locale, 'Diagram benda bebas model ekuivalen sensor gaya', 'Equivalent force-sensor free-body diagram')}>
      <rect x="200" y="72" width="90" height="60" rx="3" fill="var(--surface-subtle)" stroke={ink} />
      <SvgMath x="245" y="108" textAnchor="middle">{'m'}</SvgMath>
      <path d="M290 87H428" stroke={force} strokeWidth="2" markerEnd="url(#arrow-green)" />
      <SvgMath x="360" y="69" textAnchor="middle">{'F(t)'}</SvgMath>
      <path d="M200 81H65M200 105H65" stroke={force} strokeWidth="2" markerEnd="url(#arrow-green)" />
      <SvgMath x="130" y="62" textAnchor="middle">{'kq'}</SvgMath>
      <SvgMath x="130" y="99" textAnchor="middle">{String.raw`c\dot q`}</SvgMath>
      <path d="M200 129H65" stroke={inertia} strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#arrow-orange)" />
      <SvgMath x="130" y="156" textAnchor="middle">{String.raw`m\ddot q`}</SvgMath>
      <path d="M336 159H420" stroke={ink} markerEnd="url(#arrow-ink)" />
      <SvgMath x="378" y="183" textAnchor="middle">{'+q'}</SvgMath>
    </Svg>
    <Formula>{String.raw`F-kq-c\dot q-m\ddot q=0,\qquad F_{\mathrm{out,norm}}=kq`}</Formula>
    <Formula>{String.raw`\frac{F_{\mathrm{out,norm}}(s)}{F(s)}=\frac{k}{ms^2+cs+k},\quad \frac{k}{m}=(2\pi f_n)^2,\quad\frac{c}{m}=2\zeta(2\pi f_n)`}</Formula>
    <p className="visual-note"><InlineMathText>{text(locale,
      String.raw`Ini model mekanik ekuivalen untuk fungsi alih soal. $q$ positif ke kanan dari setimbang statik; panah pegas, redaman, dan inersia memakai acuan $q,\dot q,\ddot q>0$. Inersia putus-putus bukan gaya kontak. Soal tidak memberi $m$, $k$, $c$, atau geometri alat secara terpisah.`,
      String.raw`This is a mechanical realization of the supplied transfer function. Positive $q$ points right from static equilibrium; spring, damping, and inertia arrows use the reference $q,\dot q,\ddot q>0$. Dashed inertia is not a contact force. The source gives no separate $m$, $k$, $c$, or instrument geometry.`,
    )}</InlineMathText></p>
  </div>;
}

/** A qualitative proof-mass balance explains mechanical resonance only.
 * Electrical low-frequency roll-off still comes from the source curve. */
export function PiezoProofMassFbd({ locale }: { locale: Locale }) {
  return <div data-ipe-fbd="piezo-proof-mass">
    <Svg viewBox="0 0 500 245" label={text(locale, 'Diagram benda bebas simbolik massa seismik akselerometer piezo', 'Symbolic piezoelectric accelerometer proof-mass free-body diagram')}>
      <SvgMath x="250" y="31" textAnchor="middle">{'z=x-y'}</SvgMath>
      <rect x="195" y="75" width="110" height="55" rx="3" fill="var(--surface-subtle)" stroke={ink} />
      <SvgMath x="250" y="108" textAnchor="middle">{'m_p'}</SvgMath>
      <path d="M220 130V190M280 130V190" stroke={force} strokeWidth="2" markerEnd="url(#arrow-green)" />
      <SvgMath x="214" y="220" textAnchor="middle">{'-k_pz'}</SvgMath>
      <SvgMath x="291" y="220" textAnchor="middle">{String.raw`-c_p\dot z`}</SvgMath>
      <path d="M305 99H356V177" stroke={inertia} strokeWidth="2" strokeDasharray="5 4" fill="none" markerEnd="url(#arrow-orange)" />
      <SvgMath x="378" y="157">{String.raw`-m_p\ddot x`}</SvgMath>
      <path d="M114 157V70" stroke={ink} markerEnd="url(#arrow-ink)" />
      <SvgMath x="114" y="52" textAnchor="middle">{'+z'}</SvgMath>
      <SvgMath x="53" y="204">{String.raw`a=\ddot y`}</SvgMath>
    </Svg>
    <Formula>{String.raw`-k_pz-c_p\dot z-m_p\ddot x=0\quad\Rightarrow\quad m_p\ddot z+c_p\dot z+k_pz=-m_pa`}</Formula>
    <p className="visual-note"><InlineMathText>{text(locale,
      String.raw`Posisi massa $x$ dan rumah $y$ positif ke atas. Panah memakai acuan $z,\dot z,\ddot x>0$; berat sudah masuk setimbang statik. Kekakuan piezo dan massa seismik dapat menimbulkan resonansi mekanik. Nilai $m_p,k_p,c_p$ serta frekuensi resonansi tidak tersedia. Model ini tidak menghitung penurunan elektrik pada frekuensi rendah atau sensitivitas silang. Kurva dan rentang nominal tetap mengikuti sumber.`,
      String.raw`Mass position $x$ and housing position $y$ are positive upward. Arrows use the reference $z,\dot z,\ddot x>0$; gravity is included in static equilibrium. Piezoelectric stiffness and proof mass can produce mechanical resonance. The source supplies no $m_p,k_p,c_p$ values or resonance frequency. This model does not calculate electrical low-frequency roll-off or cross-axis sensitivity. The curve and nominal range retain the source data.`,
    )}</InlineMathText></p>
  </div>;
}
