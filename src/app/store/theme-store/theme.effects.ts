import { inject } from '@angular/core';
import { Actions, createEffect, ofType, ROOT_EFFECTS_INIT } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { map, tap, withLatestFrom } from 'rxjs';
import { ThemeService } from '../../core/services/theme.service';
import { ThemeActions } from './theme.actions';
import { themeFeature } from './theme.reducer';

export const loadTheme = createEffect(
  (actions$ = inject(Actions), themeService = inject(ThemeService)) =>
    actions$.pipe(
      ofType(ROOT_EFFECTS_INIT),
      map(() => ThemeActions.set({ theme: themeService.getSaved() })),
    ),
  { functional: true },
);

export const applyTheme = createEffect(
  (actions$ = inject(Actions), store = inject(Store), themeService = inject(ThemeService)) =>
    actions$.pipe(
      ofType(ThemeActions.set, ThemeActions.toggle),
      withLatestFrom(store.select(themeFeature.selectTheme)),
      tap(([, theme]) => themeService.apply(theme)),
    ),
  { functional: true, dispatch: false },
);