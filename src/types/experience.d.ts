import { TechnologyName } from './technology';

export type Experience = {
  id: ExperienceName;
  name: string;
  role: string;
  startDate: Date;
  endDate: Date | null;
  dateLabel?: string; // optional: shown instead of the start/end dates, e.g. '2025'
  stack: TechnologyName[];
  color: string;
  logo: string;
  badge: string;
  description: JSX.Element;
};

export type ExperienceName =
  | 'sig'
  | 'imc'
  | 'ttd'
  | 'da-trainee'
  | 'da-analyst';
