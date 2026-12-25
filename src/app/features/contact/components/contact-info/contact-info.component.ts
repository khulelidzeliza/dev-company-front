import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-info',
  imports: [],
  templateUrl: './contact-info.component.html',
  styleUrl: './contact-info.component.scss'
})
export class ContactInfoComponent {
  readonly items = [
    { label: 'ელფოსტა', value: '[ელფოსტა]' },
    { label: 'ტელეფონი', value: '[ტელეფონი]' },
    { label: 'მისამართი', value: '[ქუჩა, ქალაქი]' },
    { label: 'სამუშაო საათები', value: '[დღეები და საათები]' },
  ];

  readonly links = [
    { label: 'GitHub', url: 'https://github.com' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com' },
  ];
}