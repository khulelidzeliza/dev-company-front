import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { CodeWindowComponent } from '../../../../../shared/code-window/code-window.component';
import { DecodeTitleComponent } from '../../../../../shared/decode-title/decode-title.component';
import { HERO_SNIPPETS } from '../../data/hero-snippets';

@Component({
  selector: 'app-home-hero',
  imports: [RouterLink, TranslatePipe, CodeWindowComponent, DecodeTitleComponent],
  templateUrl: './home-hero.component.html',
  styleUrl: './home-hero.component.scss'
})
export class HomeHeroComponent {
  readonly snippets = HERO_SNIPPETS;
}