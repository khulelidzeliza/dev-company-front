import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-company-timeline',
  imports: [TranslatePipe],
  templateUrl: './company-timeline.component.html',
  styleUrl: './company-timeline.component.scss'
})
export class CompanyTimelineComponent {
  readonly steps = ['founded', 'firstClient', 'growth', 'today'] as const;
}
