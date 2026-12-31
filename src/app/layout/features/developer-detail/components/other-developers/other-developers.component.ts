import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { TeamMember } from '../../../../../core/team/models/team-member.model';
import { DeveloperAvatarComponent } from '../../../../../shared/developer-avatar/developer-avatar.component';

@Component({
  selector: 'app-other-developers',
  imports: [RouterLink, TranslatePipe, DeveloperAvatarComponent],
  templateUrl: './other-developers.component.html',
  styleUrl: './other-developers.component.scss'
})
export class OtherDevelopersComponent {
  readonly developers = input.required<readonly TeamMember[]>();
}
