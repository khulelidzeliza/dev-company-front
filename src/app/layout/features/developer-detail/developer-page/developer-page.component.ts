import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { map } from 'rxjs';
import { DevelopersService } from '../../developers/services/developers.service';
import { ExperienceTimelineComponent } from '../components/experience-timeline/experience-timeline.component';
import { FactsCardComponent } from '../components/facts-card/facts-card.component';
import { OtherDevelopersComponent } from '../components/other-developers/other-developers.component';
import { ProfileHeaderComponent } from '../components/profile-header/profile-header.component';
import { ProjectCardComponent } from '../components/project-card/project-card.component';
import { SkillsCardComponent } from '../components/skills-card/skills-card.component';

@Component({
  selector: 'app-developer-page',
  imports: [
    RouterLink,
    TranslatePipe,
    ProfileHeaderComponent,
    ExperienceTimelineComponent,
    FactsCardComponent,
    OtherDevelopersComponent,
    ProjectCardComponent,
    SkillsCardComponent
  ],
  templateUrl: './developer-page.component.html',
  styleUrl: './developer-page.component.scss'
})
export class DeveloperPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly developersService = inject(DevelopersService);

  readonly developerId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id') ?? '')),
    { initialValue: '' }
  );

  readonly developer = computed(() => this.developersService.findById(this.developerId()));
  readonly others = computed(() => this.developersService.related(this.developerId(), 3));
}
