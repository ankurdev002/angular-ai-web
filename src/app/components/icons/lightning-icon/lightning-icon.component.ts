import { Component } from '@angular/core';

@Component({
  selector: 'app-lightning-icon',
  imports: [],
  template: `
    <svg
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="lightning-icon"
    >
      <defs>
        <linearGradient id="lightningGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="var(--theme-primary, #42b883)" />
          <stop offset="100%" stop-color="var(--theme-secondary, #35495e)" />
        </linearGradient>
      </defs>
      <path
        d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"
        stroke="url(#lightningGradient)"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
        class="icon-path"
      />
    </svg>
  `,
  styles: [
    `
      .lightning-icon {
        display: inline-block;
        vertical-align: middle;
      }
      .icon-path {
        stroke-dasharray: 100;
        animation: tracePath 3s ease-in-out infinite;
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
export class LightningIconComponent {}
