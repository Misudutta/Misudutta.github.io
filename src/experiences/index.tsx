import { Experience } from '../types/experience';
import { IMC } from './imc';
import { TheTradeDesk } from './ttd';
import { SIG } from './sig';
import { DATrainee, DAAnalyst } from './da-strategies';

// Badges appear in this order on the Developer Card (oldest first).
export const experiencesList: Experience[] = [
  IMC,
  TheTradeDesk,
  SIG,
  DATrainee,
  DAAnalyst,
];
