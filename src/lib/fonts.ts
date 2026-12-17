import type { TextStyle } from 'react-native';

// Schibsted Grotesk (SIL Open Font License, se assets/fonts/OFL.txt). Filene følger med appen og virker uten nett.
export const fontFiles = {
  'SchibstedGrotesk-Regular': require('../../assets/fonts/SchibstedGrotesk_400Regular.ttf'),
  'SchibstedGrotesk-SemiBold': require('../../assets/fonts/SchibstedGrotesk_600SemiBold.ttf'),
  'SchibstedGrotesk-Bold': require('../../assets/fonts/SchibstedGrotesk_700Bold.ttf'),
};

export function fontFor(weight?: TextStyle['fontWeight']): string {
  const w = String(weight ?? '400');
  if (w === 'bold' || w >= '700') return 'SchibstedGrotesk-Bold';
  if (w === '600' || w === '500') return 'SchibstedGrotesk-SemiBold';
  return 'SchibstedGrotesk-Regular';
}
