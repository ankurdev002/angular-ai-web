import { Component } from '@angular/core';

@Component({
  selector: 'app-rocket-icon',
  imports: [],
  template: `
    <svg
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="rocket-icon"
    >
      <defs>
        <linearGradient id="rocketGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="var(--theme-primary, #42b883)" />
          <stop offset="100%" stop-color="var(--theme-secondary, #35495e)" />
        </linearGradient>
      </defs>
      <path
        d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"
        stroke="url(#rocketGradient)"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
        class="icon-path"
      />
      <path
        d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"
        stroke="url(#rocketGradient)"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
        class="icon-path body"
      />
      <path
        d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"
        stroke="url(#rocketGradient)"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
        class="icon-path fins"
      />
      <circle cx="15" cy="9" r="1.5" fill="url(#rocketGradient)" class="icon-path window" />
    </svg>
  `,
  styles: [
    `
      .rocket-icon {
        display: inline-block;
        vertical-align: middle;
      }
      .icon-path {
        stroke-dasharray: 100;
        animation: tracePath 3s ease-in-out infinite;
      }
      .body {
        animation-delay: 0.1s;
      }
      .fins {
        animation-delay: 0.2s;
      }
      .window {
        animation-delay: 0.3s;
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
export class RocketIconComponent {}
