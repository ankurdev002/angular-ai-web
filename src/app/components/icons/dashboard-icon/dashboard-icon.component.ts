import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard-icon',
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
        <linearGradient id="dashGradient" x1="0%" y1="0%" x2="100%" y2="100%">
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
      <rect
        x="3"
        y="3"
        width="7"
        height="7"
        rx="1"
        [attr.stroke]="isActive ? 'url(#dashGradient)' : '#94a3b8'"
        stroke-width="2"
        fill="none"
        [class.active]="isActive"
        class="icon-path"
      />
      <rect
        x="14"
        y="3"
        width="7"
        height="7"
        rx="1"
        [attr.stroke]="isActive ? 'url(#dashGradient)' : '#94a3b8'"
        stroke-width="2"
        fill="none"
        [class.active]="isActive"
        class="icon-path path-2"
      />
      <rect
        x="3"
        y="14"
        width="7"
        height="7"
        rx="1"
        [attr.stroke]="isActive ? 'url(#dashGradient)' : '#94a3b8'"
        stroke-width="2"
        fill="none"
        [class.active]="isActive"
        class="icon-path path-3"
      />
      <rect
        x="14"
        y="14"
        width="7"
        height="7"
        rx="1"
        [attr.stroke]="isActive ? 'url(#dashGradient)' : '#94a3b8'"
        stroke-width="2"
        fill="none"
        [class.active]="isActive"
        class="icon-path path-4"
      />
    </svg>
  `,
  styles: [
    `
      .icon-path {
        stroke-dasharray: 50;
        animation: tracePath 3s ease-in-out infinite;
      }
      .path-2 {
        animation-delay: 0.2s;
      }
      .path-3 {
        animation-delay: 0.4s;
      }
      .path-4 {
        animation-delay: 0.6s;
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
          stroke-dashoffset: 50;
        }
      }
    `,
  ],
})
export class DashboardIconComponent {
  @Input() isActive: boolean = false;
}
