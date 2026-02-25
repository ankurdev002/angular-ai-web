import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-robot-icon',
  imports: [],
  template: `
    <svg
      [attr.width]="size"
      [attr.height]="size"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="robot-icon"
    >
      <defs>
        <linearGradient id="robotGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="var(--theme-primary, #42b883)" />
          <stop offset="100%" stop-color="var(--theme-secondary, #35495e)" />
        </linearGradient>
      </defs>
      <rect
        x="4"
        y="8"
        width="16"
        height="12"
        rx="2"
        stroke="url(#robotGradient)"
        stroke-width="2"
        fill="none"
        class="icon-path"
      />
      <path
        d="M12 4V8"
        stroke="url(#robotGradient)"
        stroke-width="2"
        stroke-linecap="round"
        class="icon-path antenna"
      />
      <circle cx="9" cy="13" r="1" fill="url(#robotGradient)" class="icon-path eye" />
      <circle cx="15" cy="13" r="1" fill="url(#robotGradient)" class="icon-path eye" />
      <path
        d="M9 17H15"
        stroke="url(#robotGradient)"
        stroke-width="2"
        stroke-linecap="round"
        class="icon-path mouth"
      />
    </svg>
  `,
  styles: [
    `
      .robot-icon {
        display: inline-block;
        vertical-align: middle;
      }
      .icon-path {
        stroke-dasharray: 100;
        animation: tracePath 3s ease-in-out infinite;
      }
      .antenna {
        animation-delay: 0.1s;
      }
      .eye {
        animation-delay: 0.2s;
      }
      .mouth {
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
export class RobotIconComponent {
  @Input() size: number = 48;
}
