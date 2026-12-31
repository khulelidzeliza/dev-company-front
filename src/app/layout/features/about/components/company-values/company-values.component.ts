import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-company-values',
  imports: [TranslatePipe],
  templateUrl: './company-values.component.html',
  styleUrl: './company-values.component.scss'
})
export class CompanyValuesComponent {
  readonly values = ['quality', 'transparency', 'partnership', 'learning'] as const;
}
