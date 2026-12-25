import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideState, provideStore } from '@ngrx/store';
import { provideTranslateLoader, provideTranslateService } from '@ngx-translate/core';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
// import { JsonTranslateLoader } from './core/i18n/json-translate.loader';
import { JsonTranslateLoader } from '../app/core/i18n/models/json-translate.loader';
import { languageFeature } from '../app/store/language-store/language.reducer';
import * as languageEffects from '../app/store/language-store/language.effects';
import { contactFeature } from '../app/store/contact-store/contact.reducer';
import * as contactEffects from '../app/store/contact-store/contact.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
    provideTranslateService({ loader: provideTranslateLoader(JsonTranslateLoader) }),
    provideStore(),
    provideState(languageFeature),
    provideState(contactFeature),
    provideEffects(languageEffects, contactEffects),
  ]
};