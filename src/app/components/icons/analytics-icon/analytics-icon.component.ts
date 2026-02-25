import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-analytics-icon',
  imports: [CommonModule],
  template: `
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="animated-icon"
    >
      <defs>
        <linearGradient id="analyticsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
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
      <polyline
        points="22 12 18 12 15 21 9 3 6 12 2 12"
        [attr.stroke]="isActive ? 'url(#analyticsGradient)' : '#94a3b8'"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
        [class.active]="isActive"
        class="icon-path"
      />
    </svg>
  `,
  styles: [
    `
      .icon-path {
        stroke-dasharray: 100;
        animation: tracePath 3s ease-in-out infinite;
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
          stroke-dashoffset: 100;
        }
      }
    `,
  ],
})
export class AnalyticsIconComponent {
  @Input() isActive: boolean = false;
}
