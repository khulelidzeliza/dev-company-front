import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { ContactRequest } from '../../layout/features/contact/models/contact.model';

export const ContactActions = createActionGroup({
  source: 'Contact',
  events: {
    'Send': props<{ request: ContactRequest }>(),
    'Send Success': emptyProps(),
    'Send Failure': emptyProps(),
    'Reset': emptyProps(),
  },
});