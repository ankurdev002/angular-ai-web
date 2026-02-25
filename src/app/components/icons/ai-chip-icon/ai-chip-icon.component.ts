import { Component } from '@angular/core';

@Component({
  selector: 'app-ai-chip-icon',
  imports: [],
  template: `
    <svg
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="ai-chip-icon"
    >
      <defs>
        <linearGradient id="aiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="var(--theme-primary, #42b883)" />
          <stop offset="100%" stop-color="var(--theme-secondary, #35495e)" />
        </linearGradient>
      </defs>
      <rect
        x="4"
        y="4"
        width="16"
        height="16"
        rx="2"
        stroke="url(#aiGradient)"
        stroke-width="2"
        fill="none"
        class="chip-core"
      />
      <path
        d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3"
        stroke="url(#aiGradient)"
        stroke-width="2"
        stroke-linecap="round"
        class="icon-path pins"
      />
      <circle
        cx="12"
        cy="12"
        r="3"
        stroke="url(#aiGradient)"
        stroke-width="2"
        fill="none"
        class="chip-center"
      />
    </svg>
  `,
  styles: [
    `
      .ai-chip-icon {
        display: inline-block;
        vertical-align: middle;
      }
      .chip-core {
        stroke-dasharray: 100;
        animation: tracePath 3s ease-in-out infinite;
      }
      .chip-center {
        animation: pulse 2s ease-in-out infinite;
      }
      .icon-path {
        stroke-dasharray: 100;
        animation: tracePath 3s ease-in-out infinite;
      }
      .pins {
        animation-delay: 0.2s;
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
      @keyframes pulse {
        0%,
        100% {
          opacity: 1;
          transform: scale(1);
        }
        50% {
          opacity: 0.6;
          transform: scale(1.1);
        }
      }
    `,
  ],
})
export class AiChipIconComponent {}
