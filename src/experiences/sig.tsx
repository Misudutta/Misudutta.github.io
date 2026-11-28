import React from 'react';
import SIGLogo from '../assets/experiences/sig-logo.png';
import SIGBadge from '../assets/experiences/sig-badge.png';
import { Experience } from '../types/experience';

export const SIG: Experience = {
  id: 'sig',
  name: 'Susquehanna International Group',
  role: 'Trading Ops Discovery',
  startDate: new Date('2026-04-01'),
  endDate: new Date('2026-04-30'),
  stack: [],
  color: '#1E56A0',
  logo: SIGLogo,
  badge: SIGBadge,
  description: (
    <>
      <ul>
        <li>
          1 of 40 students invited to SIG{'\''}s Sydney office.
        </li>
        <li>
          Learned trade monitoring, P&amp;L, risk tracking and reconciliation.
        </li>
        <li>
          3rd of 20 teams: built a Python maze bot (BFS, DP, trajectory estimation).
        </li>
      </ul>
    </>
  ),
};
