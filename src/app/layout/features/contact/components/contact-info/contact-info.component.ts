import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { COMPANY_INFO } from '../../../../../core/company/company-info';

@Component({
  selector: 'app-contact-info',
  imports: [TranslatePipe],
  templateUrl: './contact-info.component.html',
  styleUrl: './contact-info.component.scss'
})
export class ContactInfoComponent {
  readonly email = COMPANY_INFO.email;
  readonly phone = COMPANY_INFO.phone;
  readonly links = COMPANY_INFO.links;
}