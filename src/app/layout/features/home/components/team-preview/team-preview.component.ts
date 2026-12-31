import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { DevelopersService } from '../../../developers/services/developers.service';

@Component({
  selector: 'app-team-preview',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './team-preview.component.html',
  styleUrl: './team-preview.component.scss'
})
export class TeamPreviewComponent {
  private readonly developersService = inject(DevelopersService);
  readonly members = computed(() => this.developersService.featured());
}
