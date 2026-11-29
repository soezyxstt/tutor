import { registerSimulation } from '@tutor/core';
import {beam,mohr,shaft} from './models';
registerSimulation('mekmat-beam',()=>import('./lab'),(_s,p)=>({...beam(p.P??12,p.a??1.5,p.x??2),units:'kN, kN m, mm'}));
registerSimulation('mekmat-mohr',()=>import('./lab'),(_s,p)=>({...mohr(p.sx??60,p.sy??-20,p.txy??30,p.theta??25),units:'MPa'}));
registerSimulation('mekmat-shaft',()=>import('./lab'),(_s,p)=>({...shaft(p.P??20,p.T??250,p.d??40,p.rho??.75),units:'MPa, microstrain'}));
