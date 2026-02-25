import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-messages-icon',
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
        <linearGradient id="messagesGradient" x1="0%" y1="0%" x2="100%" y2="100%">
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
      <path
        d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
        [attr.stroke]="isActive ? 'url(#messagesGradient)' : '#94a3b8'"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
        [class.active]="isActive"
        class="icon-path"
      />
      <line
        x1="9"
        y1="9"
        x2="15"
        y2="9"
        [attr.stroke]="isActive ? 'url(#messagesGradient)' : '#94a3b8'"
        stroke-width="2"
        stroke-linecap="round"
        fill="none"
        [class.active]="isActive"
        class="icon-path line-1"
      />
      <line
        x1="9"
        y1="13"
        x2="15"
        y2="13"
        [attr.stroke]="isActive ? 'url(#messagesGradient)' : '#94a3b8'"
        stroke-width="2"
        stroke-linecap="round"
        fill="none"
        [class.active]="isActive"
        class="icon-path line-2"
      />
    </svg>
  `,
  styles: [
    `
      .icon-path {
        stroke-dasharray: 80;
        animation: tracePath 3s ease-in-out infinite;
      }

      .line-1 {
        animation-delay: 0.3s;
      }

      .line-2 {
        animation-delay: 0.5s;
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
export class MessagesIconComponent {
  @Input() isActive: boolean = false;
}
