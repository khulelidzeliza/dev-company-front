import { afterNextRender, Component, computed, DestroyRef, ElementRef, inject, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { GraphBranch, ProjectBranch } from '../../../../../core/project-graph/models/project-branch.model';
import { PROJECT_BRANCHES } from '../../data/project-branches';

const MAIN = 240;
const CURVE = 92;

@Component({
  selector: 'app-project-graph',
  imports: [TranslatePipe],
  templateUrl: './project-graph.component.html',
  styleUrl: './project-graph.component.scss'
})
export class ProjectGraphComponent {
  readonly branches = PROJECT_BRANCHES.map(branch => this.toGraph(branch));

  /** wait: ჯერ არ ჩანს ეკრანზე, play: იხატება */
  readonly state = signal<'still' | 'wait' | 'play'>('still');
  readonly active = signal<string | null>(null);
  readonly hint = computed(() => (this.active() ? `home.path.branches.${this.active()}.text` : 'home.path.hint'));

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          this.state.set(entry.isIntersecting ? 'play' : 'wait');
          if (entry.isIntersecting) observer.disconnect();
        },
        { threshold: 0.35 },
      );
      observer.observe(host.nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  private toGraph({ key, from, to, lane, commits }: ProjectBranch): GraphBranch {
    const start = from + CURVE;
    const end = to - CURVE;
    const path =
      `M${from} ${MAIN}C${from + 46} ${MAIN} ${from + 36} ${lane} ${start} ${lane}` +
      `H${end}C${to - 36} ${lane} ${to - 46} ${MAIN} ${to} ${MAIN}`;

    return {
      key,
      path,
      lane,
      dots: Array.from({ length: commits }, (_, index) => start + ((end - start) * index) / (commits - 1)),
      labelX: start - 6,
      labelY: lane < MAIN ? lane - 24 : lane + 40,
    };
  }
}