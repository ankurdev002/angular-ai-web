import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-energy-icon',
  imports: [CommonModule],
  template: `
    <svg
      [attr.width]="size"
      [attr.height]="size"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="energy-icon"
    >
      <defs>
        <linearGradient id="energyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" class="gradient-start">
            <animate
              attributeName="stop-color"
              values="var(--theme-primary, #42b883); var(--theme-secondary, #35495e); var(--theme-primary, #42b883)"
              dur="3s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="100%" class="gradient-end">
            <animate
              attributeName="stop-color"
              values="var(--theme-secondary, #35495e); var(--theme-primary, #42b883); var(--theme-secondary, #35495e)"
              dur="3s"
              repeatCount="indefinite"
            />
          </stop>
        </linearGradient>

        <linearGradient id="trailGradient" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--theme-primary, #42b883)" stop-opacity="0" />
          <stop offset="50%" stop-color="var(--theme-primary, #42b883)" stop-opacity="1" />
          <stop offset="100%" stop-color="var(--theme-secondary, #35495e)" stop-opacity="1" />
          <animate attributeName="x1" values="0%;0%;100%" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="y1" values="0%;0%;100%" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="x2" values="0%;100%;100%" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="y2" values="0%;100%;100%" dur="2.5s" repeatCount="indefinite" />
        </linearGradient>

        <mask id="trailMask">
          <path
            d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"
            stroke="white"
            stroke-width="2.5"
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="mask-path"
            transform="translate(12, 12) scale(0.6) translate(-12, -12)"
          />
        </mask>

        <filter id="glow">
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle
        cx="12"
        cy="12"
        r="11"
        stroke="url(#energyGradient)"
        stroke-width="1.5"
        fill="none"
        opacity="0.2"
        class="circle-bg"
      />

      <circle
        cx="12"
        cy="12"
        r="11"
        stroke="url(#energyGradient)"
        stroke-width="2"
        fill="none"
        filter="url(#glow)"
        class="circle-path"
      />

      <path
        d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"
        stroke="url(#energyGradient)"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
        opacity="0.3"
        transform="translate(12, 12) scale(0.6) translate(-12, -12)"
      />

      <g mask="url(#trailMask)" transform="translate(12, 12) scale(0.6) translate(-12, -12)">
        <rect x="0" y="0" width="24" height="24" fill="url(#trailGradient)" filter="url(#glow)">
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.5s" repeatCount="indefinite" />
        </rect>
      </g>

      <path
        d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"
        stroke="url(#energyGradient)"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
        class="outline-path"
        transform="translate(12, 12) scale(0.6) translate(-12, -12)"
      />
    </svg>
  `,
  styles: [
    `
      .energy-icon {
        display: inline-block;
        vertical-align: middle;
      }

      .outline-path {
        filter: drop-shadow(0 0 4px var(--theme-primary, #42b883));
      }

      .circle-path {
        stroke-dasharray: 20 49;
        animation: rotateTrail 3s linear infinite;
        transform-origin: center;
        stroke-linecap: round;
      }

      .circle-bg {
        animation: rotate 8s linear infinite;
        transform-origin: center;
      }

      @keyframes rotateTrail {
        from {
          stroke-dashoffset: 0;
        }
        to {
          stroke-dashoffset: -69;
        }
      }

      @keyframes rotate {
        from {
          transform: rotate(0deg);
        }
        to {
          transform: rotate(360deg);
        }
      }

      .gradient-start {
        stop-color: var(--theme-primary, #42b883);
      }

      .gradient-end {
        stop-color: var(--theme-secondary, #35495e);
      }
    `,
  ],
})
export class EnergyIconComponent {
  @Input() size: number = 32;
}
