import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Language } from '../i18n/models/language.model';

const STORAGE_KEY = 'lang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly translate = inject(TranslateService);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  getSaved(): Language {
    return this.isBrowser && localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'ka';
  }

  apply(language: Language): void {
    this.translate.use(language);
    this.document.documentElement.lang = language;
    if (this.isBrowser) localStorage.setItem(STORAGE_KEY, language);
  }
}