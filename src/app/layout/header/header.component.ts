import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { TranslatePipe } from '@ngx-translate/core';
import { languageFeature } from '../../store/language-store/language.reducer';
import { LanguageActions } from '../../store/language-store/language.actions';
import { ThemeActions } from '../../store/theme-store/theme.actions';
import { themeFeature } from '../../store/theme-store/theme.reducer';

@Component({
  selector: 'app-header',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  private readonly store = inject(Store);

  readonly language = this.store.selectSignal(languageFeature.selectLanguage);
  readonly theme = this.store.selectSignal(themeFeature.selectTheme);
  menuOpen = false;

  toggleLanguage(): void {
    this.store.dispatch(LanguageActions.toggle());
  }

  toggleTheme(): void {
    this.store.dispatch(ThemeActions.toggle());
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}