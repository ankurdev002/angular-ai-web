import { Injectable, signal, computed, effect } from '@angular/core';

export interface ThemePalette {
  name: string;
  primary: string;
  secondary: string;
  gradient: string;
}

export const themePresets: ThemePalette[] = [
  {
    name: 'Vue',
    primary: '#42b883',
    secondary: '#35495e',
    gradient: 'linear-gradient(135deg, #42b883 0%, #35495e 100%)',
  },
  {
    name: 'Ocean',
    primary: '#0ea5e9',
    secondary: '#0284c7',
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
  },
  {
    name: 'Sunset',
    primary: '#f97316',
    secondary: '#dc2626',
    gradient: 'linear-gradient(135deg, #f97316 0%, #dc2626 100%)',
  },
  {
    name: 'Purple',
    primary: '#a855f7',
    secondary: '#7c3aed',
    gradient: 'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)',
  },
  {
    name: 'Forest',
    primary: '#10b981',
    secondary: '#059669',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  },
  {
    name: 'Rose',
    primary: '#f43f5e',
    secondary: '#e11d48',
    gradient: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
  },
];

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  isDark = signal<boolean>(false);
  currentTheme = signal<ThemePalette>(themePresets[0]);
  customPrimary = signal<string>('#42b883');
  customSecondary = signal<string>('#35495e');

  constructor() {
    this.loadTheme();

    effect(() => {
      this.applyTheme();
    });
  }

  private loadTheme(): void {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return;
    }

    const savedDark = localStorage.getItem('theme-dark');
    const savedTheme = localStorage.getItem('theme-palette');
    const savedCustomPrimary = localStorage.getItem('theme-custom-primary');
    const savedCustomSecondary = localStorage.getItem('theme-custom-secondary');

    if (savedDark !== null) {
      this.isDark.set(savedDark === 'true');
    }

    if (savedTheme) {
      if (savedTheme === 'Custom' && savedCustomPrimary && savedCustomSecondary) {
        this.customPrimary.set(savedCustomPrimary);
        this.customSecondary.set(savedCustomSecondary);
        this.currentTheme.set({
          name: 'Custom',
          primary: savedCustomPrimary,
          secondary: savedCustomSecondary,
          gradient: `linear-gradient(135deg, ${savedCustomPrimary} 0%, ${savedCustomSecondary} 100%)`,
        });
      } else {
        const theme = themePresets.find((t) => t.name === savedTheme);
        if (theme) {
          this.currentTheme.set(theme);
        }
      }
    }
  }

  private applyTheme(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const root = document.documentElement;
    const body = document.body;

    if (this.isDark()) {
      body.classList.add('dark');
    } else {
      body.classList.remove('dark');
    }

    const theme = this.currentTheme();
    root.style.setProperty('--theme-primary', theme.primary);
    root.style.setProperty('--theme-secondary', theme.secondary);
    root.style.setProperty('--theme-gradient', theme.gradient);
  }

  toggleDark(): void {
    this.isDark.update((v) => !v);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('theme-dark', this.isDark().toString());
    }
  }

  setTheme(theme: ThemePalette): void {
    this.currentTheme.set(theme);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('theme-palette', theme.name);
    }
  }

  setCustomTheme(primary: string, secondary: string): void {
    this.customPrimary.set(primary);
    this.customSecondary.set(secondary);

    this.currentTheme.set({
      name: 'Custom',
      primary,
      secondary,
      gradient: `linear-gradient(135deg, ${primary} 0%, ${secondary} 100%)`,
    });

    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('theme-custom-primary', primary);
      localStorage.setItem('theme-custom-secondary', secondary);
      localStorage.setItem('theme-palette', 'Custom');
    }
  }

  getPresets(): ThemePalette[] {
    return themePresets;
  }
}
