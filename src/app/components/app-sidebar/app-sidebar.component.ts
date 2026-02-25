import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EnergyIconComponent } from '../icons/energy-icon/energy-icon.component';
import { HomeIconComponent } from '../icons/home-icon/home-icon.component';
import { DashboardIconComponent } from '../icons/dashboard-icon/dashboard-icon.component';
import { SettingsIconComponent } from '../icons/settings-icon/settings-icon.component';
import { ProfileIconComponent } from '../icons/profile-icon/profile-icon.component';
import { MessagesIconComponent } from '../icons/messages-icon/messages-icon.component';
import { AnalyticsIconComponent } from '../icons/analytics-icon/analytics-icon.component';

@Component({
  selector: 'app-sidebar',
  imports: [
    CommonModule,
    RouterModule,
    EnergyIconComponent,
    HomeIconComponent,
    DashboardIconComponent,
    SettingsIconComponent,
    ProfileIconComponent,
    MessagesIconComponent,
    AnalyticsIconComponent,
  ],
  templateUrl: './app-sidebar.component.html',
  styleUrl: './app-sidebar.component.css',
})
export class AppSidebarComponent {
  @Input() isOpen: boolean = false;
  @Output() close = new EventEmitter<void>();

  menuItems = [
    { icon: 'home', label: 'Home', path: '/' },
    { icon: 'dashboard', label: 'Dashboard', path: '/home' },
    { icon: 'settings', label: 'Settings', path: '/home' },
    { icon: 'profile', label: 'Profile', path: '/home' },
    { icon: 'messages', label: 'Messages', path: '/home' },
    { icon: 'analytics', label: 'Analytics', path: '/home' },
  ];

  onClose(): void {
    this.close.emit();
  }
}
