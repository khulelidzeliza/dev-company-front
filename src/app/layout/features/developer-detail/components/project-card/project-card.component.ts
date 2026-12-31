import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { DeveloperProject } from '../../../../../core/team/models/team-member.model';

@Component({
  selector: 'app-project-card',
  imports: [TranslatePipe],
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss'
})
export class ProjectCardComponent {
  readonly project = input.required<DeveloperProject>();
}
