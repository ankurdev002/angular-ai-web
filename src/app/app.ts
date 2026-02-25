import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DefaultLayoutComponent } from './layouts/default-layout/default-layout.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DefaultLayoutComponent],
  template: `
    <app-default-layout>
      <router-outlet />
    </app-default-layout>
  `,
  styles: [],
})
export class AppComponent {
  title = 'angular';
}

export const App = AppComponent;
