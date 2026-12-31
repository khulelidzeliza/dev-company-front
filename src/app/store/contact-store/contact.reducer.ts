import { createFeature, createReducer, on } from '@ngrx/store';
import { ContactActions } from './contact.actions';
import { ContactState } from '../../layout/features/contact/models/contact.model';

const initialState: ContactState = { status: 'idle' };

export const contactFeature = createFeature({
  name: 'contact',
  reducer: createReducer(
    initialState,
    on(ContactActions.send, (state): ContactState => ({ ...state, status: 'sending' })),
    on(ContactActions.sendSuccess, (state): ContactState => ({ ...state, status: 'sent' })),
    on(ContactActions.sendFailure, (state): ContactState => ({ ...state, status: 'failed' })),
    on(ContactActions.reset, (): ContactState => initialState),
  ),
});