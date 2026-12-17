import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { KeyboardRoot } from '../components/KeyboardRoot';
import { setupWeb } from '../lib/webSetup';
import { StatusBar } from 'expo-status-bar';
import { fontFiles, fontFor } from '../lib/fonts';
import { colors } from '../lib/theme';

setupWeb();

export default function RootLayout() {
  const [loaded, error] = useFonts(fontFiles);
  // Feiler skriften, vises appen med telefonens egen skrift.
  if (!loaded && !error) return null;
  return (
    <KeyboardRoot>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.header },
          headerShadowVisible: false,
          headerTintColor: colors.onHeader,
          headerTitleStyle: { fontFamily: fontFor('700') },
          headerBackTitleStyle: { fontFamily: fontFor() },
          headerBackTitle: 'Tilbake',
          contentStyle: { backgroundColor: colors.surface, borderTopWidth: 3, borderTopColor: colors.highlight },
        }}
      />
    </KeyboardRoot>
  );
}
