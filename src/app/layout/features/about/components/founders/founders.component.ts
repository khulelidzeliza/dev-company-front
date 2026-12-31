import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-founders',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './founders.component.html',
  styleUrl: './founders.component.scss'
})
export class FoundersComponent {
  readonly founders = [
    { key: 'ceo', developerId: '1' },
    { key: 'cto', developerId: '2' }
  ] as const;
}
