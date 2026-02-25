import { Component, Output, EventEmitter, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EnergyIconComponent } from '../icons/energy-icon/energy-icon.component';
import { ThemeSwitcherComponent } from '../theme-switcher/theme-switcher.component';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterModule, EnergyIconComponent, ThemeSwitcherComponent],
  templateUrl: './app-header.component.html',
  styleUrl: './app-header.component.css',
})
export class AppHeaderComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
  isScrolled = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 20);
  }

  onToggleSidebar(): void {
    this.toggleSidebar.emit();
  }
}
