import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import './styles.css';
import { registerSimulation, TutorApp } from '@tutor/core';
import { course } from './content/course';

registerSimulation('thermo-schematic', () => import('./simulations/thermo-schematic'));
registerSimulation('thermo-state-plot', () => import('./simulations/thermo-state-plot'));
registerSimulation('thermo-piston-spatial', () => import('./simulations/piston-spatial'));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TutorApp course={course} />
  </StrictMode>
);
