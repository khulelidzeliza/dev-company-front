import { Component, inject, OnDestroy } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { ContactActions } from '../../../../../store/contact-store/contact.actions';
import { contactFeature } from '../../../../../store/contact-store/contact.reducer';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule, TranslatePipe ],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss'
})
export class ContactFormComponent implements OnDestroy {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly store = inject(Store);

  // readonly services = ['ვებსაიტები', 'ვებაპლიკაციები', 'API და backend', 'UI/UX დიზაინი', 'მხარდაჭერა'];
  readonly services = ['WEBSITE', 'WEB_APP', 'API', 'DESIGN', 'SUPPORT'];
  readonly status = this.store.selectSignal(contactFeature.selectStatus);

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
    service: [this.services[0]],
    message: ['', [Validators.required, Validators.pattern(/\S/)]],
  });

  hasError(field: 'name' | 'email' | 'message'): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.store.dispatch(ContactActions.send({ request: this.form.getRawValue() }));
  }

  writeAgain(): void {
    this.form.reset();
    this.store.dispatch(ContactActions.reset());
  }

  ngOnDestroy(): void {
    this.store.dispatch(ContactActions.reset());
  }
}