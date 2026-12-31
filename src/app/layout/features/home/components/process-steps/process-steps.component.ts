import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-process-steps',
  imports: [TranslatePipe],
  templateUrl: './process-steps.component.html',
  styleUrl: './process-steps.component.scss'
})
export class ProcessStepsComponent {
  readonly steps = ['discovery', 'design', 'development', 'launch'] as const;
}
