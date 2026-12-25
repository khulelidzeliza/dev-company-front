import { Component, computed, input, signal } from '@angular/core';

@Component({
  selector: 'app-word-reveal',
  imports: [],
  templateUrl: './word-reveal.component.html',
  styleUrl: './word-reveal.component.scss'
})
export class WordRevealComponent {
  readonly revealed = signal(false);
  readonly text = input.required<string>();
  readonly words = computed(() => this.text().split(' '));
}