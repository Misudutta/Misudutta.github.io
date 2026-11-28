import { Project } from '../types/project';
import { Game2048 } from './game-2048';
import { Citadels } from './citadels';
import { PointerPro } from './pointerpro';
import { PointerProServer } from './pointerpro-server';
import { Codeforces } from './codeforces';

// Project tiles appear in this order (numbered 001, 002, ...).
const projectsOrder: Project[] = [
  Game2048,
  Citadels,
  PointerPro,
  PointerProServer,
  Codeforces,
];

export const projects: {[name: string]: Project} = projectsOrder.reduce((a, proj, idx) => ({
  ...a,
  [proj.name]: {
    ...proj,
    id: idx + 1,
  },
}), {} as {[name: string]: Project});
