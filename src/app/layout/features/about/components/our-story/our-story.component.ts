import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-our-story',
  imports: [TranslatePipe],
  templateUrl: './our-story.component.html',
  styleUrl: './our-story.component.scss'
})
export class OurStoryComponent {
  readonly paragraphs = ['founding', 'problem', 'today'] as const;
}
