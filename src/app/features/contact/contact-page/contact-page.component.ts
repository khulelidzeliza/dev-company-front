import { Component } from '@angular/core';
import { ContactFormComponent } from '../components/contact-form/contact-form.component';
import { ContactInfoComponent } from '../components/contact-info/contact-info.component';

@Component({
  selector: 'app-contact-page',
  imports: [ContactFormComponent, ContactInfoComponent],
  templateUrl: './contact-page.component.html',
  styleUrl: './contact-page.component.scss'
})
export class ContactPageComponent {
  readonly steps = [
    { title: 'ვკითხულობთ', text: 'წერილს დეველოპერი კითხულობს და კითხვებს გიგზავნით.' },
    { title: 'ვხვდებით', text: 'ონლაინ ან ოფისში ვაზუსტებთ, რა გჭირდებათ.' },
    { title: 'გიგზავნით გეგმას', text: 'იღებთ ეტაპებს, ვადასა და ფასს წერილობით.' },
  ];
}