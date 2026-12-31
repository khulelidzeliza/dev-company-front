import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { DeveloperProfile } from '../../../../../core/team/models/team-member.model';

@Component({
  selector: 'app-skills-card',
  imports: [TranslatePipe],
  templateUrl: './skills-card.component.html',
  styleUrl: './skills-card.component.scss'
})
export class SkillsCardComponent {
  readonly profile = input<DeveloperProfile>();
}
