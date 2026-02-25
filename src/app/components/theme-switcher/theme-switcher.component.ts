import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ThemeService, themePresets, type ThemePalette } from '../../services/theme.service';

@Component({
  selector: 'app-theme-switcher',
  imports: [CommonModule, FormsModule],
  templateUrl: './theme-switcher.component.html',
  styleUrl: './theme-switcher.component.css',
})
export class ThemeSwitcherComponent {
  isOpen = signal(false);
  showCustom = signal(false);
  themePresets = themePresets;

  constructor(public themeService: ThemeService) {}

  togglePanel(): void {
    this.isOpen.update((v) => !v);
    this.showCustom.set(false);
  }

  selectTheme(theme: ThemePalette): void {
    this.themeService.setTheme(theme);
  }

  toggleCustom(): void {
    this.showCustom.update((v) => !v);
  }

  applyCustomTheme(): void {
    this.themeService.setCustomTheme(
      this.themeService.customPrimary(),
      this.themeService.customSecondary(),
    );
    this.showCustom.set(false);
  }
}
