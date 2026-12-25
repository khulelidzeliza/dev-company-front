import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Language } from '../../core/i18n/models/language.model';

export const LanguageActions = createActionGroup({
  source: 'Language',
  events: {
    'Set': props<{ language: Language }>(),
    'Toggle': emptyProps(),
  },
});