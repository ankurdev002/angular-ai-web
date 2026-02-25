import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EnergyIconComponent } from '../icons/energy-icon/energy-icon.component';

@Component({
  selector: 'app-footer',
  imports: [CommonModule, RouterModule, EnergyIconComponent],
  templateUrl: './app-footer.component.html',
  styleUrl: './app-footer.component.css',
})
export class AppFooterComponent {}
