import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, exhaustMap, map, of } from 'rxjs';
import { ContactService } from '../../layout/features/contact/services/contact.service';
import { ContactActions } from './contact.actions';

export const sendContact = createEffect(
  (actions$ = inject(Actions), contactService = inject(ContactService)) =>
    actions$.pipe(
      ofType(ContactActions.send),
      exhaustMap(({ request }) =>
        contactService.send(request).pipe(
          map(() => ContactActions.sendSuccess()),
          catchError(() => of(ContactActions.sendFailure())),
        ),
      ),
    ),
  { functional: true },
);