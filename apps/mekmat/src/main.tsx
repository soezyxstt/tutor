import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import './styles.css';
import './simulations/register';
import { TutorApp, registerSimulation } from '@tutor/core';
import { course } from './content/course';

registerSimulation('mekmat-midterm-fbd', () => import('./content/midterm-fbd'));
registerSimulation('mekmat-final-diagram', () => import('./content/final-diagram'));
registerSimulation('mekmat-legacy-fbd', () => import('./content/legacy-fbd'));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TutorApp course={course} />
  </StrictMode>
);
