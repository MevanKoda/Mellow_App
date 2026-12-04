import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useRef, useState, type PropsWithChildren } from 'react';

const STORAGE_KEY = 'mellow.color-mode.v1';

export type ColorMode = 'light' | 'dark';
export type ThemeColors = {
  background: string;
  paper: string;
  paperAlt: string;
  ink: string;
  muted: string;
  accent: string;
  accentSoft: string;
  border: string;
  rule: string;
  margin: string;
  chip: string;
  chipSelected: string;
  button: string;
  saved: string;
};

const palettes: Record<ColorMode, ThemeColors> = {
  light: {
    background: '#F5F0E6', paper: '#FFFCF5', paperAlt: '#EAEBDD', ink: '#39382F', muted: '#827B6D',
    accent: '#687451', accentSoft: '#D9DDC7', border: '#E7DECB', rule: '#EAE2D3', margin: '#E7BDB3',
    chip: '#FFFCF5', chipSelected: '#E7E9D8', button: '#F1EEE3', saved: '#E7E9D8',
  },
  dark: {
    background: '#252720', paper: '#303229', paperAlt: '#393B31', ink: '#F1EBDD', muted: '#B9B3A4',
    accent: '#C2CA9F', accentSoft: '#454A39', border: '#4A4C40', rule: '#47483E', margin: '#79534D',
    chip: '#303229', chipSelected: '#444A38', button: '#414438', saved: '#444A38',
  },
};

type ThemeContextValue = {
  mode: ColorMode;
  colors: ThemeColors;
  toggleMode: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: PropsWithChildren) {
  const [mode, setMode] = useState<ColorMode>('light');
  const changedByUser = useRef(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (!changedByUser.current && (stored === 'light' || stored === 'dark')) setMode(stored);
      })
      .catch(() => undefined)
  }, []);

  const toggleMode = () => {
    const next = mode === 'light' ? 'dark' : 'light';
    changedByUser.current = true;
    setMode(next);
    AsyncStorage.setItem(STORAGE_KEY, next).catch(() => undefined);
  };

  const value = useMemo(() => ({ mode, colors: palettes[mode], toggleMode }), [mode]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useMellowTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useMellowTheme must be used inside ThemeProvider');
  return value;
}
