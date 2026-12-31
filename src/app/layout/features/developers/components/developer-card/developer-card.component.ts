import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { TeamMember } from '../../../../../core/team/models/team-member.model';

@Component({
  selector: 'app-developer-card',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './developer-card.component.html',
  styleUrl: './developer-card.component.scss'
})
export class DeveloperCardComponent {
  readonly developer = input.required<TeamMember>();
}
