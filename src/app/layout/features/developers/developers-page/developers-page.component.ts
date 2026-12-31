import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { DeveloperFilter, TeamRole } from '../../../../core/team/models/team-member.model';
import { DeveloperCardComponent } from '../components/developer-card/developer-card.component';
import { RoleFilterComponent, RoleFilterOption } from '../components/role-filter/role-filter.component';
import { DevelopersService } from '../services/developers.service';

const ROLE_ORDER: readonly TeamRole[] = ['frontend', 'backend', 'mobile', 'devops', 'design'];

@Component({
  selector: 'app-developers-page',
  imports: [RouterLink, TranslatePipe, RoleFilterComponent, DeveloperCardComponent],
  templateUrl: './developers-page.component.html',
  styleUrl: './developers-page.component.scss'
})
export class DevelopersPageComponent {
  private readonly developers = inject(DevelopersService).developers;
  readonly activeRole = signal<DeveloperFilter>('all');

  readonly filtered = computed(() => {
    const role = this.activeRole();
    const all = this.developers();
    return role === 'all' ? all : all.filter((developer) => developer.role === role);
  });

  readonly total = computed(() => this.filtered().length);

  readonly countKey = computed(() => `developers.count.${this.total() === 1 ? 'one' : 'other'}`);

  readonly roleOptions = computed<RoleFilterOption[]>(() => [
    { value: 'all', labelKey: 'developers.filters.all', count: this.developers().length },
    ...ROLE_ORDER.map((role) => ({
      value: role,
      labelKey: `developers.filters.${role}`,
      count: this.developers().filter((developer) => developer.role === role).length
    }))
  ]);
}
