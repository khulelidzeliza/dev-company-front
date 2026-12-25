import { Component } from '@angular/core';
import { HomeHeroComponent } from '../components/home-hero/home-hero.component';
import { ProjectGraphComponent } from '../components/project-graph/project-graph.component';

@Component({
  selector: 'app-home-page',
  imports: [HomeHeroComponent , ProjectGraphComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {

  
}