import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideRouter, withInMemoryScrolling, withViewTransitions } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideState, provideStore } from '@ngrx/store';
import { provideTranslateLoader, provideTranslateService } from '@ngx-translate/core';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { JsonTranslateLoader } from '../app/core/i18n/models/json-translate.loader';
import { languageFeature } from '../app/store/language-store/language.reducer';
import * as languageEffects from '../app/store/language-store/language.effects';
import { contactFeature } from '../app/store/contact-store/contact.reducer';
import * as contactEffects from '../app/store/contact-store/contact.effects';
import { themeFeature } from '../app/store/theme-store/theme.reducer';
import * as themeEffects from '../app/store/theme-store/theme.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withViewTransitions({ skipInitialTransition: true }),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
    ),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
    provideTranslateService({ loader: provideTranslateLoader(JsonTranslateLoader) }),
    provideStore(),
    provideState(languageFeature),
    provideState(contactFeature),
    provideState(themeFeature),
    provideEffects(languageEffects, contactEffects, themeEffects),
  ]
};