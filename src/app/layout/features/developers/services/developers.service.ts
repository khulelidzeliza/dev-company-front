import { Injectable, signal } from '@angular/core';
import { DEVELOPERS } from '../../../../core/team/data/developers.data';
import { TeamMember, TeamRole } from '../../../../core/team/models/team-member.model';

const FEATURED_ROLES: readonly TeamRole[] = ['frontend', 'backend', 'mobile', 'design'];

@Injectable({ providedIn: 'root' })
export class DevelopersService {
  private readonly items = signal<TeamMember[]>(DEVELOPERS);
  readonly developers = this.items.asReadonly();

  findById(id: string): TeamMember | undefined {
    return this.developers().find((developer) => developer.id === id);
  }

  related(id: string, limit = 3): TeamMember[] {
    return this.developers().filter((developer) => developer.id !== id).slice(0, limit);
  }

  featured(): TeamMember[] {
    return FEATURED_ROLES
      .map((role) => this.developers().find((developer) => developer.role === role))
      .filter((developer): developer is TeamMember => Boolean(developer));
  }
}
