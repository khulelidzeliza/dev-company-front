import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { TeamMember } from '../../../../../core/team/models/team-member.model';
import { DeveloperAvatarComponent } from '../../../../../shared/developer-avatar/developer-avatar.component';

@Component({
  selector: 'app-profile-header',
  imports: [RouterLink, TranslatePipe, DeveloperAvatarComponent],
  templateUrl: './profile-header.component.html',
  styleUrl: './profile-header.component.scss'
})
export class ProfileHeaderComponent {
  readonly developer = input.required<TeamMember>();
}
