import { Component, OnInit, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CameraIconComponent } from '../../components/icons/camera-icon/camera-icon.component';
import { SparkleIconComponent } from '../../components/icons/sparkle-icon/sparkle-icon.component';
import { RobotIconComponent } from '../../components/icons/robot-icon/robot-icon.component';
import { AiChipIconComponent } from '../../components/icons/ai-chip-icon/ai-chip-icon.component';
import { LightningIconComponent } from '../../components/icons/lightning-icon/lightning-icon.component';
import { PaletteIconComponent } from '../../components/icons/palette-icon/palette-icon.component';
import { RocketIconComponent } from '../../components/icons/rocket-icon/rocket-icon.component';
import { ThemeService } from '../../services/theme.service';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-root-page',
  imports: [
    CommonModule,
    CameraIconComponent,
    SparkleIconComponent,
    RobotIconComponent,
    AiChipIconComponent,
    LightningIconComponent,
    PaletteIconComponent,
    RocketIconComponent,
  ],
  templateUrl: './root.component.html',
  styleUrl: './root.component.css',
})
export class RootComponent implements OnInit {
  isLoaded = signal(false);

  features: Feature[] = [
    {
      icon: 'ai',
      title: 'AI-Powered Generation',
      description: 'Transform text into stunning videos using advanced LLM technology',
    },
    {
      icon: 'lightning',
      title: 'Lightning Fast',
      description: 'Generate professional videos in minutes, not hours',
    },
    {
      icon: 'palette',
      title: 'Customizable Styles',
      description: 'Choose from multiple visual styles and themes',
    },
    {
      icon: 'rocket',
      title: 'Export Ready',
      description: 'Download in multiple formats for any platform',
    },
  ];

  constructor(private themeService: ThemeService) {
    effect(() => {
      this.updateThemeRgb();
    });
  }

  ngOnInit(): void {
    this.updateThemeRgb();
    setTimeout(() => {
      this.isLoaded.set(true);
    }, 100);
  }

  private hexToRgb(hex: string | undefined): string {
    if (!hex) return '66, 184, 131';
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? `${parseInt(result[1]!, 16)}, ${parseInt(result[2]!, 16)}, ${parseInt(result[3]!, 16)}`
      : '66, 184, 131';
  }

  private updateThemeRgb(): void {
    if (typeof document === 'undefined') return;

    const root = document.documentElement;
    const primaryRgb = this.hexToRgb(this.themeService.currentTheme().primary);
    root.style.setProperty('--theme-primary-rgb', primaryRgb);
  }
}
