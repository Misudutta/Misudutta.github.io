import React from 'react';
import TTDLogo from '../assets/experiences/ttd-logo.png';
import TTDBadge from '../assets/experiences/ttd-badge.png';
import { Experience } from '../types/experience';

export const TheTradeDesk: Experience = {
  id: 'ttd',
  name: 'The Trade Desk',
  role: 'Open House',
  startDate: new Date('2025-07-01'),
  endDate: new Date('2025-07-31'),
  stack: [],
  color: '#0079C1',
  logo: TTDLogo,
  badge: TTDBadge,
  description: (
    <>
      <ul>
        <li>
          One of 30 students invited to The Trade Desk{'\''}s Sydney office.
        </li>
        <li>
          Learned about large-scale data pipelines and how SWEs process and analyze large
          amounts of advertising data at The Trade Desk.
        </li>
      </ul>
    </>
  ),
};
