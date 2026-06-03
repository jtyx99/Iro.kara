import { useState, useEffect } from 'react';

const THEMES = ['system', 'light', 'dark'];

export const THEME_META = {
  system: { icon: '⊙', label: 'System' },
  light:  { icon: '☀', label: 'Light'  },
  dark:   { icon: '☽', label: 'Dark'   },
};

export function useTheme() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('iro-theme') || 'system'
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }
    localStorage.setItem('iro-theme', theme);
  }, [theme]);

  function cycleTheme() {
    setTheme(t => {
      const idx = THEMES.indexOf(t);
      return THEMES[(idx + 1) % THEMES.length];
    });
  }

  return { theme, setTheme, cycleTheme };
}
