import React from 'react';
import IMCLogo from '../assets/experiences/imc-logo.png';
import IMCBadge from '../assets/experiences/imc-badge.png';
import { Experience } from '../types/experience';

export const IMC: Experience = {
  id: 'imc',
  name: 'IMC Trading',
  role: 'QR Masterclass',
  startDate: new Date('2025-06-01'),
  endDate: new Date('2025-06-30'),
  stack: [],
  color: '#0B2A5B',
  logo: IMCLogo,
  badge: IMCBadge,
  description: (
    <>
      <ul>
        <li>
          One of 30 students invited to IMC{'\''}s Sydney office.
        </li>
        <li>
          Explored model-based pricing, volatility forecasting and mathematical intuition to
          predict option prices through lectures and talks with QRs at IMC.
        </li>
      </ul>
    </>
  ),
};
