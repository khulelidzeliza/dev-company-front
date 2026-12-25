import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Theme } from '../theme/models/theme.model';

const STORAGE_KEY = 'theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  getSaved(): Theme {
    return this.isBrowser && localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
  }

  apply(theme: Theme): void {
    this.document.documentElement.setAttribute('data-theme', theme);
    if (this.isBrowser) localStorage.setItem(STORAGE_KEY, theme);
  }
}