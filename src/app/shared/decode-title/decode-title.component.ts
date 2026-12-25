import { afterNextRender, Component, computed, ElementRef, inject, input } from '@angular/core';
import { TextDecodeService } from '../../core/services/text-decode.service';
import { TitleWord } from '../../core/text-decode/models/title-word.model';

@Component({
  selector: 'app-decode-title',
  imports: [],
  templateUrl: './decode-title.component.html',
  styleUrl: './decode-title.component.scss'
})
export class DecodeTitleComponent {
  readonly text = input.required<string>();
  readonly mark = input('');

  readonly words = computed<TitleWord[]>(() =>
    this.text().split(' ').map(word => {
      const text = word.replace(/[,.!?]$/, '');
      return { text, tail: word.slice(text.length), marked: text === this.mark() };
    }),
  );

  constructor() {
    const textDecode = inject(TextDecodeService);
    const host = inject<ElementRef<HTMLElement>>(ElementRef);
    afterNextRender(() => textDecode.reveal(host.nativeElement));
  }
}