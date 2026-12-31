import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-about-teaser',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './about-teaser.component.html',
  styleUrl: './about-teaser.component.scss'
})
export class AboutTeaserComponent {
  readonly values = ['code', 'transparency', 'partnership'] as const;
}
