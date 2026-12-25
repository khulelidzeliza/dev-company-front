import { createFeature, createReducer, on } from '@ngrx/store';
import { LanguageState } from '../../core/i18n/models/language.model';
import { LanguageActions } from './language.actions';

const initialState: LanguageState = { language: 'ka' };

export const languageFeature = createFeature({
  name: 'language',
  reducer: createReducer(
    initialState,
    on(LanguageActions.set, (state, { language }): LanguageState => ({ ...state, language })),
    on(LanguageActions.toggle, (state): LanguageState => ({
      ...state,
      language: state.language === 'ka' ? 'en' : 'ka',
    })),
  ),
});