import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Theme } from '../../core/theme/models/theme.model';

export const ThemeActions = createActionGroup({
  source: 'Theme',
  events: {
    'Set': props<{ theme: Theme }>(),
    'Toggle': emptyProps(),
  },
});