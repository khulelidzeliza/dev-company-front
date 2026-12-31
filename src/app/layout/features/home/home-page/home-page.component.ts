import { Component } from '@angular/core';
import { HomeHeroComponent } from '../components/home-hero/home-hero.component';
import { ProjectGraphComponent } from '../components/project-graph/project-graph.component';
import { ServicesGridComponent } from '../components/services-grid/services-grid.component';
import { ProcessStepsComponent } from '../components/process-steps/process-steps.component';
import { AboutTeaserComponent } from '../components/about-teaser/about-teaser.component';
import { TeamPreviewComponent } from '../components/team-preview/team-preview.component';
import { CtaBannerComponent } from '../../../../shared/cta-banner/cta-banner.component';

@Component({
  selector: 'app-home-page',
  imports: [HomeHeroComponent, ProjectGraphComponent, ServicesGridComponent, ProcessStepsComponent, AboutTeaserComponent, TeamPreviewComponent, CtaBannerComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {
}
