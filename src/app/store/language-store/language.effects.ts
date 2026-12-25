import { inject } from '@angular/core';
import { Actions, createEffect, ofType, ROOT_EFFECTS_INIT } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { map, tap, withLatestFrom } from 'rxjs';
import { LanguageService } from '../../core/services/language.service';
import { LanguageActions } from './language.actions';
import { languageFeature } from './language.reducer';
import { TextDecodeService } from '../../core/services/text-decode.service';

export const loadLanguage = createEffect(
  (actions$ = inject(Actions), languageService = inject(LanguageService)) =>
    actions$.pipe(
      ofType(ROOT_EFFECTS_INIT),
      map(() => LanguageActions.set({ language: languageService.getSaved() })),
    ),
  { functional: true },
);


export const applyLanguage = createEffect(
  (
    actions$ = inject(Actions),
    store = inject(Store),
    languageService = inject(LanguageService),
    textDecode = inject(TextDecodeService),
  ) =>
    actions$.pipe(
      ofType(LanguageActions.set, LanguageActions.toggle),
      withLatestFrom(store.select(languageFeature.selectLanguage)),
      tap(([action, language]) => {
        const apply = () => languageService.apply(language);
        action.type === LanguageActions.toggle.type ? textDecode.run(apply) : apply();
      }),
    ),
  { functional: true, dispatch: false },
);