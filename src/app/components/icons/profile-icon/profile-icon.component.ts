import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile-icon',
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
        <linearGradient id="profileGradient" x1="0%" y1="0%" x2="100%" y2="100%">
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
        cy="8"
        r="4"
        [attr.stroke]="isActive ? 'url(#profileGradient)' : '#94a3b8'"
        stroke-width="2"
        fill="none"
        [class.active]="isActive"
        class="icon-path head-circle"
      />
      <path
        d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"
        [attr.stroke]="isActive ? 'url(#profileGradient)' : '#94a3b8'"
        stroke-width="2"
        stroke-linecap="round"
        fill="none"
        [class.active]="isActive"
        class="icon-path body-path"
      />
    </svg>
  `,
  styles: [
    `
      .icon-path {
        stroke-dasharray: 60;
        animation: tracePath 3s ease-in-out infinite;
      }

      .body-path {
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
          stroke-dashoffset: 60;
        }
      }
    `,
  ],
})
export class ProfileIconComponent {
  @Input() isActive: boolean = false;
}
