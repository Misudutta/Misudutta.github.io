import React from 'react';
import DALogo from '../assets/experiences/da-logo.png';
import DABadge from '../assets/experiences/da-badge.png';
import { Experience } from '../types/experience';

const shared = {
  name: 'D+A Strategies',
  color: '#4B2A7B',
  logo: DALogo,
  badge: DABadge,
};

export const DATrainee: Experience = {
  ...shared,
  id: 'da-trainee',
  role: 'Quant Research Trainee',
  startDate: new Date('2026-07-01'),
  endDate: new Date('2026-09-30'),
  stack: [],
  description: (
    <>
      <ul>
        <li>Remote internship (Frankfurt, Germany).</li>
        <li>Learned trading essentials and market mechanics.</li>
        <li>Candlestick chart analysis and market structure.</li>
      </ul>
    </>
  ),
};

export const DAAnalyst: Experience = {
  ...shared,
  id: 'da-analyst',
  role: 'Quantitative Analyst',
  startDate: new Date('2026-09-01'),
  endDate: new Date('2026-10-31'),
  stack: [],
  description: (
    <>
      <ul>
        <li>Fundamental and macroeconomic analysis of markets.</li>
        <li>Built, backtested and forward-tested trading strategies.</li>
        <li>Applied risk management and trading discipline.</li>
      </ul>
    </>
  ),
};
