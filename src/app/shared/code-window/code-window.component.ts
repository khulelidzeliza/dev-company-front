import { afterNextRender, Component, computed, DestroyRef, inject, input, NgZone, signal } from '@angular/core';
import { CodeSnippet, CodeToken } from '../../core/code-window/models/code.model';

const START_DELAY = 700;
const LETTER_DELAY = 45;
const LINE_DELAY = 220;
const READ_DELAY = 3500;
const TOKENS = /(?<comment>#.*)|(?<string>'[^']*'?|"[^"]*"?)|(?<keyword>\b(?:const|await|return|var|new|git|ng)\b)/g;

@Component({
  selector: 'app-code-window',
  imports: [],
  templateUrl: './code-window.component.html',
  styleUrl: './code-window.component.scss'
})
export class CodeWindowComponent {
  private readonly zone = inject(NgZone);
  private timer?: ReturnType<typeof setTimeout>;

  readonly snippets = input.required<CodeSnippet[]>();

  private readonly index = signal(0);
  private readonly typed = signal(0);

  readonly snippet = computed(() => this.snippets()[this.index() % this.snippets().length]);
  readonly lines = computed(() =>
    this.snippet().code.slice(0, this.typed()).split('\n').map(line => this.colorize(line)),
  );

  readonly rows = computed(() => Math.max(...this.snippets().map(({ code }) => code.split('\n').length)));

  constructor() {
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.typed.set(this.snippet().code.length);
        return;
      }
      this.zone.runOutsideAngular(() => this.wait(START_DELAY));
    });
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  private wait(delay: number): void {
    this.timer = setTimeout(() => this.type(), delay);
  }

  private type(): void {
    const { code } = this.snippet();

    if (this.typed() >= code.length) {
      this.typed.set(0);
      this.index.update(index => index + 1);
      this.wait(START_DELAY);
      return;
    }

    this.typed.update(typed => typed + 1);
    const isFinished = this.typed() >= code.length;
    const isLineEnd = code[this.typed() - 1] === '\n';
    this.wait(isFinished ? READ_DELAY : isLineEnd ? LINE_DELAY : LETTER_DELAY * (0.5 + Math.random()));
  }

  private colorize(line: string): CodeToken[] {
    const tokens: CodeToken[] = [];
    let position = 0;

    for (const match of line.matchAll(TOKENS)) {
      const { comment, string } = match.groups!;
      tokens.push({ text: line.slice(position, match.index), kind: 'plain' });
      tokens.push({ text: match[0], kind: comment ? 'comment' : string ? 'string' : 'keyword' });
      position = match.index + match[0].length;
    }
    tokens.push({ text: line.slice(position), kind: 'plain' });
    return tokens;
  }
}