import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { DeveloperProfile } from '../../../../../core/team/models/team-member.model';

@Component({
  selector: 'app-facts-card',
  imports: [TranslatePipe],
  templateUrl: './facts-card.component.html',
  styleUrl: './facts-card.component.scss'
})
export class FactsCardComponent {
  readonly profile = input<DeveloperProfile>();
}
