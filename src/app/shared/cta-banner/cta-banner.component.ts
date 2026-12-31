import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-cta-banner',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './cta-banner.component.html',
  styleUrl: './cta-banner.component.scss'
})
export class CtaBannerComponent {
  readonly titleKey = input('home.cta.title');
  readonly textKey = input('home.cta.text');
  readonly primaryKey = input('home.cta.button');
  readonly primaryLink = input('/contact');
  readonly secondaryKey = input('');
  readonly secondaryLink = input('');
  readonly alt = input(false);
}
