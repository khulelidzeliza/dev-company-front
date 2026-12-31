import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { DeveloperExperience, TeamRole } from '../../../../../core/team/models/team-member.model';

@Component({
  selector: 'app-experience-timeline',
  imports: [TranslatePipe],
  templateUrl: './experience-timeline.component.html',
  styleUrl: './experience-timeline.component.scss'
})
export class ExperienceTimelineComponent {
  readonly items = input.required<readonly DeveloperExperience[]>();
  readonly role = input.required<TeamRole>();
}
