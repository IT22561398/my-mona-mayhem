// TypeScript interfaces for contribution data
export interface ContributionDay {
  date: string; // YYYY-MM-DD
  count: number;
  color: string; // GitHub color hex
}

export interface ContributionWeek {
  days: ContributionDay[];
}

export interface ContributionData {
  username: string;
  totalContributions: number;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  weeks: ContributionWeek[];
}
