import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ContactFormComponent } from '../components/contact-form/contact-form.component';
import { ContactInfoComponent } from '../components/contact-info/contact-info.component';

@Component({
  selector: 'app-contact-page',
  imports: [ContactFormComponent, ContactInfoComponent, TranslatePipe],
  templateUrl: './contact-page.component.html',
  styleUrl: './contact-page.component.scss'
})
export class ContactPageComponent {
  readonly steps = ['read', 'meet', 'plan'];
}