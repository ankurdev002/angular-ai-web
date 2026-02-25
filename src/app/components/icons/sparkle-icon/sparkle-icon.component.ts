import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-sparkle-icon',
  imports: [],
  template: `
    <svg
      [attr.width]="size"
      [attr.height]="size"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="sparkle-icon"
    >
      <defs>
        <linearGradient id="sparkleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="var(--theme-primary, #42b883)" />
          <stop offset="100%" stop-color="var(--theme-secondary, #35495e)" />
        </linearGradient>
      </defs>
      <path
        d="M12 2L14 8L20 10L14 12L12 18L10 12L4 10L10 8L12 2Z"
        stroke="url(#sparkleGradient)"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
        class="icon-path"
      />
      <path
        d="M19 4L20 6L22 7L20 8L19 10L18 8L16 7L18 6L19 4Z"
        stroke="url(#sparkleGradient)"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
        class="icon-path small-sparkle"
      />
    </svg>
  `,
  styles: [
    `
      .sparkle-icon {
        display: inline-block;
        vertical-align: middle;
      }
      .icon-path {
        stroke-dasharray: 100;
        animation: tracePath 3s ease-in-out infinite;
      }
      .small-sparkle {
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
export class SparkleIconComponent {
  @Input() size: number = 48;
}
