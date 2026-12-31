import { Component, input, output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { DeveloperFilter } from '../../../../../core/team/models/team-member.model';

export interface RoleFilterOption {
  value: DeveloperFilter;
  labelKey: string;
  count: number;
}

@Component({
  selector: 'app-role-filter',
  imports: [TranslatePipe],
  templateUrl: './role-filter.component.html',
  styleUrl: './role-filter.component.scss'
})
export class RoleFilterComponent {
  readonly options = input.required<readonly RoleFilterOption[]>();
  readonly active = input.required<DeveloperFilter>();
  readonly select = output<DeveloperFilter>();
}
