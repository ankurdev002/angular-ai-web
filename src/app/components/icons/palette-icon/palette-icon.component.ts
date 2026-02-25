import { Component } from '@angular/core';

@Component({
  selector: 'app-palette-icon',
  imports: [],
  template: `
    <svg
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="palette-icon"
    >
      <defs>
        <linearGradient id="paletteGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="var(--theme-primary, #42b883)" />
          <stop offset="100%" stop-color="var(--theme-secondary, #35495e)" />
        </linearGradient>
      </defs>
      <path
        d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 2-.5 2-2 0-.5-.2-.9-.5-1.3-.3-.3-.5-.7-.5-1.2 0-.8.7-1.5 1.5-1.5H16c3.3 0 6-2.7 6-6 0-5-4.5-8-10-8z"
        stroke="url(#paletteGradient)"
        stroke-width="2"
        fill="none"
        class="icon-path"
      />
      <circle cx="6.5" cy="11.5" r="1.5" fill="url(#paletteGradient)" class="icon-path dot-1" />
      <circle cx="9.5" cy="7.5" r="1.5" fill="url(#paletteGradient)" class="icon-path dot-2" />
      <circle cx="14.5" cy="7.5" r="1.5" fill="url(#paletteGradient)" class="icon-path dot-3" />
      <circle cx="17.5" cy="11.5" r="1.5" fill="url(#paletteGradient)" class="icon-path dot-4" />
    </svg>
  `,
  styles: [
    `
      .palette-icon {
        display: inline-block;
        vertical-align: middle;
      }
      .icon-path {
        stroke-dasharray: 100;
        animation: tracePath 3s ease-in-out infinite;
      }
      .dot-1 {
        animation-delay: 0.1s;
      }
      .dot-2 {
        animation-delay: 0.2s;
      }
      .dot-3 {
        animation-delay: 0.3s;
      }
      .dot-4 {
        animation-delay: 0.4s;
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
export class PaletteIconComponent {}
