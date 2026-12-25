import { TranslateLoader, TranslationObject } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import en from '../../../../assets/i18n/en.json';
import ka from '../../../../assets/i18n/ka.json';

export class JsonTranslateLoader implements TranslateLoader {
  getTranslation(language: string): Observable<TranslationObject> {
    return of((language === 'en' ? en : ka) as TranslationObject);
  }
}