// Fargepalett (Fjærem-design) og mål. Rødt, gult og grønt brukes bare når de betyr noe.
export const colors = {
  header: '#0A2E38',
  onHeader: '#F2FBFA',
  onHeaderAccent: '#2CC4B8',
  ink: '#0D3A45',
  muted: '#4A6A73',
  placeholder: '#64808A',
  line: '#C9D8DA',
  surface: '#FFFFFF',
  tint: '#E9F2F2',
  card: '#FFFFFF',
  accent: '#0B766F',
  highlight: '#12A096',
  danger: '#B3261E',
  closed: '#2E7D32',
  neutral: '#B4C6C9',
};

export type Severity = 'stor' | 'middels' | 'liten' | 'merknad';

export const severities: { key: Severity; label: string; color: string; text: string }[] = [
  { key: 'stor', label: 'Stor', color: '#C62828', text: '#FFFFFF' },
  { key: 'middels', label: 'Middels', color: '#E07B00', text: '#FFFFFF' },
  { key: 'liten', label: 'Liten', color: '#D4A900', text: '#0D3A45' },
  { key: 'merknad', label: 'Merknad', color: '#6B7B8C', text: '#FFFFFF' },
];

export const severityOf = (key: string) => severities.find((s) => s.key === key) ?? severities[3];

export const space = { xs: 4, s: 8, m: 12, l: 16, xl: 24 };
export const touch = 48;
