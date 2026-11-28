import * as React from 'react';
import { AgentButton, MathExpression, SvgMathLabel, useLanguage, type SimulationRendererProps } from '@tutor/core';
import { determinant, homogeneousState, quadraticValue, transform, type Matrix, type Vector } from './models';

const fmt = (value: number) => Math.abs(value) < 0.00005 ? '0' : Number(value.toFixed(4)).toString();
const px = (x: number) => 180 + x * 32;
const py = (y: number) => 180 - y * 32;
const points = (vectors: readonly Vector[]) => vectors.map(([x, y]) => `${px(x)},${py(y)}`).join(' ');
const frame = 'mx-auto block w-full text-foreground';
const frameStyle: React.CSSProperties = { maxWidth: 'var(--simulation-viewport-height, 440px)' };

function Plane({ children, label }: { children: React.ReactNode; label: string }) {
  return <svg viewBox="0 0 360 360" className={frame} style={frameStyle} role="img" aria-label={label}>
    <title>{label}</title>
    {Array.from({ length: 9 }, (_, i) => i - 4).map((v) => <g key={v} stroke="var(--border)" strokeWidth="0.6">
      <line x1={px(v)} x2={px(v)} y1="34" y2="326" />
      <line y1={py(v)} y2={py(v)} x1="34" x2="326" />
    </g>)}
    <path d="M34 180H326M180 326V34" stroke="var(--muted-foreground)" strokeWidth="1" />
    <SvgMathLabel latex="x_1" x={328} y={195} width={28} />
    <SvgMathLabel latex="x_2" x={187} y={28} width={30} />
    {[-4, 0, 4].map((v) => <text key={v} x={px(v)} y={198} textAnchor="middle" fontSize="11" fill="var(--muted-foreground)">{v}</text>)}
    {children}
  </svg>;
}

function MatrixPlot({ params, setParam, spec }: SimulationRendererProps) {
  const { t } = useLanguage();
  const uid = React.useId().replaceAll(':', '');
  const matrix: Matrix = [params.a ?? 1, params.b ?? 1, params.c ?? 0, params.d ?? 1];
  const e1 = transform(matrix, [1, 0]), e2 = transform(matrix, [0, 1]);
  const det = determinant(matrix);
  const preset = (values: Matrix) => ['a', 'b', 'c', 'd'].forEach((key, i) => setParam?.(key, values[i]));
  return <>
    <div className="flex flex-wrap gap-1">
      <AgentButton variant="ghost" size="xs" aria-label={`${spec?.title}: ${t('Coba geser', 'Try shear')}`} onClick={() => preset([1, 1, 0, 1])}>{t('Geser', 'Shear')}</AgentButton>
      <AgentButton variant="ghost" size="xs" aria-label={`${spec?.title}: ${t('Coba rotasi 90 derajat', 'Try 90 degree rotation')}`} onClick={() => preset([0, -1, 1, 0])}>{t('Rotasi 90°', '90° rotation')}</AgentButton>
      <AgentButton variant="ghost" size="xs" aria-label={`${spec?.title}: ${t('Coba matriks singular', 'Try singular matrix')}`} onClick={() => preset([1, 1, 1, 1])}>{t('Matriks singular', 'Singular matrix')}</AgentButton>
    </div>
    <Plane label={t('Kotak satuan dan citranya oleh matriks A. Kedua sumbu memakai skala sama.', 'Unit square and its image under A. Both axes have the same scale.')}>
      <defs><marker id={uid} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke" /></marker></defs>
      {[-1, -0.5, 0, 0.5, 1].map((v) => <g key={v} stroke="var(--primary)" strokeWidth="0.8" opacity="0.28">
        <polyline points={points([transform(matrix, [v, -1]), transform(matrix, [v, 1])])} fill="none" />
        <polyline points={points([transform(matrix, [-1, v]), transform(matrix, [1, v])])} fill="none" />
      </g>)}
      <polygon points={points([[0, 0], [1, 0], [1, 1], [0, 1]])} fill="none" stroke="var(--foreground)" strokeDasharray="4 3" strokeWidth="1.5" />
      <polygon points={points([[0, 0], e1, transform(matrix, [1, 1]), e2])} fill="var(--primary)" fillOpacity="0.14" stroke="var(--primary)" strokeWidth="2" />
      {[e1, e2].map((v, i) => <g key={i}>
        {Math.hypot(...v) > 1e-8 && <line x1={180} y1={180} x2={px(v[0])} y2={py(v[1])} stroke={i ? 'var(--foreground)' : 'var(--primary)'} strokeWidth="2" strokeDasharray={i ? '5 2' : undefined} markerEnd={`url(#${uid})`} />}
        <SvgMathLabel latex={`A\\mathbf e_${i + 1}`} x={px(v[0]) + 6} y={py(v[1]) + (i ? 17 : -17)} width={50} />
      </g>)}
    </Plane>
    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm" data-alpd-matrix-result="">
      <MathExpression latex={`A=\\begin{bmatrix}${matrix.map(fmt).slice(0, 2).join('&')}\\\\${matrix.map(fmt).slice(2).join('&')}\\end{bmatrix}`} />
      <MathExpression latex={`\\det A=${fmt(det)},\\quad |\\det A|=${fmt(Math.abs(det))}`} />
    </div>
    <p className="mt-2 text-center text-xs text-muted-foreground" role="status">{Math.abs(det) < 1e-10
      ? t('Luas citra nol. Matriks singular tidak memiliki invers.', 'The image has zero area. A singular matrix has no inverse.')
      : det < 0 ? t('Orientasi terbalik. Matriks memiliki invers.', 'Orientation is reversed. The matrix is invertible.')
        : t('Orientasi tetap. Matriks memiliki invers.', 'Orientation is preserved. The matrix is invertible.')}</p>
  </>;
}

function QuadraticPlot({ params }: SimulationRendererProps) {
  const { t } = useLanguage();
  const rotation = params.rotation ?? 30, lambda = params.lambda ?? 1, angle = params.angle ?? 60;
  const value = quadraticValue(angle, rotation, lambda);
  const x = (theta: number) => 38 + theta * 1.65;
  const y = (q: number) => 128 - q * 29;
  const path = Array.from({ length: 181 }, (_, theta) => `${theta ? 'L' : 'M'}${x(theta)},${y(quadraticValue(theta, rotation, lambda))}`).join(' ');
  return <>
    <div className="overflow-x-auto text-center text-sm"><MathExpression latex={String.raw`Q(\mathbf v)=3\cos^2(\theta-\alpha)+\lambda_2\sin^2(\theta-\alpha)`} /></div>
    <svg viewBox="0 0 360 260" className={frame} style={frameStyle} role="img" aria-label={t('Nilai bentuk kuadrat untuk vektor satuan pada tiap arah', 'Quadratic form value for a unit vector in each direction')}>
      {[-3, 0, 3].map(q => <g key={q}><line x1="38" x2="335" y1={y(q)} y2={y(q)} stroke="var(--border)" /><text x="30" y={y(q) + 4} textAnchor="end" fontSize="12" fill="var(--muted-foreground)">{q}</text></g>)}
      <path d="M38 20V230H335" fill="none" stroke="var(--muted-foreground)" />
      {[0, 90, 180].map(theta => <text key={theta} x={x(theta)} y="249" fontSize="12" textAnchor="middle" fill="var(--muted-foreground)">{theta}°</text>)}
      <path d={path} fill="none" stroke="var(--primary)" strokeWidth="2.4" />
      <line x1={x(angle)} x2={x(angle)} y1={y(0)} y2={y(value)} stroke="var(--foreground)" strokeDasharray="3 3" />
      <circle cx={x(angle)} cy={y(value)} r="5" fill="var(--foreground)" />
      <SvgMathLabel latex={String.raw`Q(\mathbf v)`} x={48} y={14} width={80} />
      <SvgMathLabel latex={String.raw`\theta`} x={340} y={249} width={20} />
    </svg>
    <div className="text-center text-sm" data-alpd-quadratic-result=""><MathExpression latex={`Q(\\mathbf v)=${fmt(value)}`} /></div>
    <p className="mt-2 text-center text-xs text-muted-foreground">{lambda > 0
      ? t('Definit positif: setiap vektor tak nol memberi nilai positif.', 'Positive definite: every nonzero vector gives a positive value.')
      : lambda < 0 ? t('Tak definit: tanda nilai berubah menurut arah.', 'Indefinite: the sign changes with direction.')
        : t('Semidefinit positif: ada arah tak nol dengan nilai nol.', 'Positive semidefinite: a nonzero direction gives zero.')}</p>
  </>;
}

function OdePlot({ params, playing, resetSignal, setParam, setPlaying }: SimulationRendererProps) {
  const { t } = useLanguage();
  const dot = React.useRef<SVGCircleElement>(null);
  const timeText = React.useRef<HTMLOutputElement>(null);
  const firstText = React.useRef<HTMLOutputElement>(null);
  const secondText = React.useRef<HTMLOutputElement>(null);
  const live = React.useRef({ time: params.time ?? 0, published: params.time ?? 0, epsilon: params.epsilon ?? 0, playing, setParam, setPlaying });
  Object.assign(live.current, { epsilon: params.epsilon ?? 0, playing, setParam, setPlaying });
  const paint = React.useRef(() => {});
  const epsilon = params.epsilon ?? 0;
  const trajectory = Array.from({ length: 101 }, (_, i) => homogeneousState(i / 100, epsilon));
  const publish = () => {
    const current = live.current;
    current.published = Number(current.time.toFixed(4));
    current.setParam?.('time', current.published);
  };
  React.useEffect(() => {
    const value = Math.max(0, Math.min(1, params.time ?? 0));
    if (value !== live.current.published) {
      live.current.time = value;
      live.current.published = value;
      live.current.setPlaying?.(false);
    }
    paint.current();
  }, [params.time]);
  React.useEffect(() => {
    if (resetSignal) {
      live.current.time = 0;
      live.current.published = 0;
      live.current.setPlaying?.(false);
      paint.current();
    }
  }, [resetSignal]);
  React.useEffect(() => {
    let request = 0, last = 0, lastPublished = 0;
    const current = live.current;
    if (playing && current.time >= 1) { current.time = 0; publish(); }
    if (!playing) publish();
    const draw = () => {
      const [first, second] = homogeneousState(current.time, current.epsilon);
      dot.current?.setAttribute('cx', String(px(first)));
      dot.current?.setAttribute('cy', String(py(second)));
      if (timeText.current) timeText.current.textContent = current.time.toFixed(3);
      if (firstText.current) firstText.current.textContent = first.toFixed(3);
      if (secondText.current) secondText.current.textContent = second.toFixed(3);
    };
    paint.current = draw;
    const tick = (now: number) => {
      if (current.playing && !document.hidden) {
        current.time = Math.min(1, current.time + (last ? Math.min((now - last) / 1000, 0.1) : 0) * 0.25);
        last = now;
      } else last = 0;
      draw();
      if (current.playing && now - lastPublished > 250) { publish(); lastPublished = now; }
      if (current.time >= 1 && current.playing) { current.playing = false; publish(); current.setPlaying?.(false); }
      if (current.playing) request = requestAnimationFrame(tick);
    };
    draw();
    if (playing) request = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(request); paint.current = () => {}; };
  }, [playing, epsilon, resetSignal]);
  const initial = homogeneousState(0, epsilon);
  return <>
    <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
      <MathExpression latex={String.raw`\dot{\mathbf x}=\begin{bmatrix}3&2\\2&3\end{bmatrix}\mathbf x`} />
      <MathExpression latex={String.raw`\mathbf x(0)=\begin{bmatrix}-1+\varepsilon\\1+\varepsilon\end{bmatrix}`} />
    </div>
    <Plane label={t('Lintasan solusi homogen pada bidang x1 dan x2, dengan titik waktu yang bergerak.', 'Homogeneous solution path in the x1 and x2 plane, with an animated time marker.')}>
      <path d="M36 324L324 36M36 36L324 324" stroke="var(--muted-foreground)" strokeDasharray="4 5" opacity="0.5" />
      <polyline points={points(trajectory)} fill="none" stroke="var(--primary)" strokeWidth="2.5" />
      <circle cx={px(initial[0])} cy={py(initial[1])} r="4" fill="var(--background)" stroke="var(--primary)" strokeWidth="2" />
      <circle ref={dot} data-alpd-ode-point="" cx={px(initial[0])} cy={py(initial[1])} r="5" fill="var(--foreground)" />
      <SvgMathLabel latex={String.raw`\lambda=1`} x={36} y={30} width={90} />
      <SvgMathLabel latex={String.raw`\lambda=5`} x={245} y={30} width={90} />
    </Plane>
    <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm" aria-live="off">
      <span><MathExpression latex="t=" /> <output ref={timeText}>0.000</output></span>
      <span><MathExpression latex="x_1=" /> <output ref={firstText}>{initial[0].toFixed(3)}</output></span>
      <span><MathExpression latex="x_2=" /> <output ref={secondText}>{initial[1].toFixed(3)}</output></span>
    </div>
  </>;
}

function LaplaceSource() {
  const { t } = useLanguage();
  return <svg viewBox="0 0 360 230" className={frame} style={frameStyle} role="img" aria-label={t('x(t) = 5 + t dari t = 0 sampai 5, lalu x(t) = 0.', 'x(t) = 5 + t from t = 0 to 5, then x(t) = 0.')}>
    <path d="M40 18V192H337" fill="none" stroke="var(--muted-foreground)" />
    <path d="M40 112L240 32" stroke="var(--primary)" strokeWidth="3" fill="none" />
    <path d="M240 32V192" stroke="var(--muted-foreground)" strokeDasharray="4 4" fill="none" />
    <path d="M240 192H330" stroke="var(--primary)" strokeWidth="3" fill="none" />
    <circle cx="240" cy="32" r="4" fill="var(--background)" stroke="var(--primary)" strokeWidth="2" />
    <circle cx="240" cy="192" r="4" fill="var(--background)" stroke="var(--primary)" strokeWidth="2" />
    {[['0', 31, 210], ['5', 240, 212], ['5', 25, 116], ['10', 23, 36]].map(([value, x, y], index) => <text key={index} x={x} y={y} textAnchor="middle" fontSize="12" fill="var(--muted-foreground)">{value}</text>)}
    <SvgMathLabel latex="x(t)" x={45} y={16} width={60} />
    <SvgMathLabel latex="t" x={337} y={205} width={20} />
    <SvgMathLabel latex="5+t" x={121} y={60} width={60} />
  </svg>;
}

export default function MathLab(props: SimulationRendererProps) {
  switch (props.spec?.data?.model) {
    case 'matrix': return <MatrixPlot {...props} />;
    case 'quadratic': return <QuadraticPlot {...props} />;
    case 'ode': return <OdePlot {...props} />;
    default: return <LaplaceSource />;
  }
}
