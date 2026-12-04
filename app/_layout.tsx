import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider, useMellowTheme } from '../src/theme/theme';

export default function RootLayout() {
  return <ThemeProvider><ThemedStack /></ThemeProvider>;
}

function ThemedStack() {
  const { mode, colors } = useMellowTheme();
  return <><StatusBar style={mode === 'dark' ? 'light' : 'dark'} /><Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }} /></>;
}
