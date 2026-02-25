import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-camera-icon',
  imports: [],
  template: `
    <svg
      [attr.width]="size"
      [attr.height]="size"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="camera-icon"
    >
      <defs>
        <linearGradient id="cameraGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="var(--theme-primary, #42b883)" />
          <stop offset="100%" stop-color="var(--theme-secondary, #35495e)" />
        </linearGradient>
      </defs>
      <path
        d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
        stroke="url(#cameraGradient)"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
        class="icon-path"
      />
      <circle
        cx="12"
        cy="13"
        r="4"
        stroke="url(#cameraGradient)"
        stroke-width="2"
        fill="none"
        class="icon-path circle-path"
      />
    </svg>
  `,
  styles: [
    `
      .camera-icon {
        display: inline-block;
        vertical-align: middle;
      }
      .icon-path {
        stroke-dasharray: 100;
        animation: tracePath 3s ease-in-out infinite;
      }
      .circle-path {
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
    `,
  ],
})
export class CameraIconComponent {
  @Input() size: number = 48;
}
