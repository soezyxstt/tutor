import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import './styles.css';
import { TutorApp, registerSimulation } from '@tutor/core';
import { course } from './content/course';
import { applyLegacyHeatLink } from './legacy-links';

registerSimulation('heat-transfer-diagram', () => import('./simulations/heat-transfer-diagram'));
registerSimulation('heat-transfer-lab', () => import('./simulations/thermal-lab'));
registerSimulation('heat-transfer-uas-diagram', () => import('./simulations/uas-diagram'));
registerSimulation('heat-transfer-up12-diagram', () => import('./simulations/mock-up12-diagram'));
registerSimulation('heat-transfer-spatial', () => import('./simulations/thermal-spatial'));

if (!applyLegacyHeatLink(course)) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <TutorApp course={course} />
    </StrictMode>
  );
}
