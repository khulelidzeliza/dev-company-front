import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-services-grid',
  imports: [TranslatePipe],
  templateUrl: './services-grid.component.html',
  styleUrl: './services-grid.component.scss'
})
export class ServicesGridComponent {
  readonly services = ['web', 'mobile', 'backend', 'design', 'devops', 'consulting'] as const;
}
