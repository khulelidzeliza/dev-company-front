import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ContactFormComponent } from '../components/contact-form/contact-form.component';
import { ContactInfoComponent } from '../components/contact-info/contact-info.component';
import { WordRevealComponent } from '../../../../shared/word-reveal/word-reveal.component';

@Component({
  selector: 'app-contact-page',
  imports: [ContactFormComponent, ContactInfoComponent, TranslatePipe , WordRevealComponent],
  templateUrl: './contact-page.component.html',
  styleUrl: './contact-page.component.scss'
})
export class ContactPageComponent {
  readonly steps = ['read', 'meet', 'plan'];
}