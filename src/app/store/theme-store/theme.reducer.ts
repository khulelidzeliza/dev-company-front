import { createFeature, createReducer, on } from '@ngrx/store';
import { ThemeState } from '../../core/theme/models/theme.model';
import { ThemeActions } from './theme.actions';

const initialState: ThemeState = { theme: 'dark' };

export const themeFeature = createFeature({
  name: 'theme',
  reducer: createReducer(
    initialState,
    on(ThemeActions.set, (state, { theme }): ThemeState => ({ ...state, theme })),
    on(ThemeActions.toggle, (state): ThemeState => ({
      ...state,
      theme: state.theme === 'dark' ? 'light' : 'dark',
    })),
  ),
});