import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings-icon',
  imports: [CommonModule],
  template: `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="settingsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop
            offset="0%"
            [attr.stop-color]="isActive ? 'var(--theme-primary, #42b883)' : '#94a3b8'"
          />
          <stop
            offset="100%"
            [attr.stop-color]="isActive ? 'var(--theme-secondary, #35495e)' : '#64748b'"
          />
        </linearGradient>
      </defs>
      <circle
        cx="12"
        cy="12"
        r="3"
        [attr.stroke]="isActive ? 'url(#settingsGradient)' : '#94a3b8'"
        stroke-width="2"
        fill="none"
        [class.active]="isActive"
        class="icon-path center-circle"
      />
      <path
        d="M12 1v6m0 6v6M23 12h-6m-6 0H1"
        [attr.stroke]="isActive ? 'url(#settingsGradient)' : '#94a3b8'"
        stroke-width="2"
        stroke-linecap="round"
        fill="none"
        [class.active]="isActive"
        class="icon-path cross-path"
      />
    </svg>
  `,
  styles: [
    `
      .icon-path {
        stroke-dasharray: 80;
        animation: tracePath 3s ease-in-out infinite;
      }

      .center-circle {
        animation-delay: 0.3s;
      }

      .icon-path.active {
        filter: drop-shadow(0 0 4px var(--theme-primary, #42b883));
      }

      @keyframes tracePath {
        0%,
        100% {
          stroke-dashoffset: 0;
        }
        50% {
          stroke-dashoffset: 80;
        }
      }
    `,
  ],
})
export class SettingsIconComponent {
  @Input() isActive: boolean = false;
}
