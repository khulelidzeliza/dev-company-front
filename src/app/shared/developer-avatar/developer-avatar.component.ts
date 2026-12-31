import { Component, input } from '@angular/core';

@Component({
  selector: 'app-developer-avatar',
  host: { class: 'avatar', 'aria-hidden': 'true' },
  templateUrl: './developer-avatar.component.html',
  styleUrl: './developer-avatar.component.scss'
})
export class DeveloperAvatarComponent {
  readonly avatarUrl = input<string>();
}
