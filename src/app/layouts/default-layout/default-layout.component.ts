import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppHeaderComponent } from '../../components/app-header/app-header.component';
import { AppSidebarComponent } from '../../components/app-sidebar/app-sidebar.component';
import { AppFooterComponent } from '../../components/app-footer/app-footer.component';

@Component({
  selector: 'app-default-layout',
  imports: [CommonModule, AppHeaderComponent, AppSidebarComponent, AppFooterComponent],
  template: `
    <div class="layout">
      <app-header (toggleSidebar)="toggleSidebar()" />
      <app-sidebar [isOpen]="isSidebarOpen()" (close)="closeSidebar()" />

      <main class="main-content">
        <ng-content />
      </main>

      <app-footer />
    </div>
  `,
  styles: [
    `
      .layout {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
      }

      .main-content {
        flex: 1;
        padding: 7rem 2rem 2rem;
        max-width: 1400px;
        width: 100%;
        margin: 0 auto;
      }

      @media (max-width: 768px) {
        .main-content {
          padding: 6rem 1rem 1rem;
        }
      }
    `,
  ],
})
export class DefaultLayoutComponent {
  isSidebarOpen = signal(false);

  toggleSidebar(): void {
    this.isSidebarOpen.update((v) => !v);
  }

  closeSidebar(): void {
    this.isSidebarOpen.set(false);
  }
}
