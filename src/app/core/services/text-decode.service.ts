import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { afterNextRender, inject, Injectable, Injector, NgZone, PLATFORM_ID } from '@angular/core';
import { DecodeItem } from '../text-decode/models/decode-item.model';

const DURATION = 1000;
const FRAME = 45;
const SKIP = 'script, style, noscript, option, textarea, .sr-only , .code-window';
const LOCKED = ['width', 'height', 'white-space', 'overflow'];
const GEORGIAN = 'აბგდევზთიკლმნოპრსტუფქღყშჩცძწჭხჯჰ';
const LATIN = 'abcdefghijklmnopqrstuvwxyz';
const SYMBOLS = '<>:"?{}!@#$%^&*()_';

@Injectable({ providedIn: 'root' })
export class TextDecodeService {
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly zone = inject(NgZone);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly widthCache = new Map<string, Map<string, number>>();

  private items: DecodeItem[] = [];
  private frameId = 0;

  run(change: () => void): void {
    if (!this.isBrowser || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      change();
      return;
    }

    this.finish();
    const before = new Map(this.textNodes().map(node => [node, node.data]));
    change();
  afterNextRender(() => this.start(this.textNodes().filter(node => before.get(node) !== node.data)), {
      injector: this.injector,
    });
    }
  reveal(root: HTMLElement): void {
    if (!this.isBrowser || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.document.fonts.ready.then(() => {
      this.finish();
      this.start(this.textNodes(root));
    });
  }

  private start(changed: Text[]): void {
    const nodes = changed.filter(node => this.isOnScreen(node));
    this.items = nodes.map(node => this.createItem(node));
    const boxes = this.items.map(item => item.element.getBoundingClientRect());
    this.items.forEach((item, index) => this.lock(item.element, boxes[index]));

    const startedAt = performance.now();
    let lastFrame = -FRAME;

    const tick = (now: number) => {
      const elapsed = Math.max(0, now - startedAt);
      if (elapsed >= DURATION) {
        this.finish();
        return;
      }
      if (elapsed - lastFrame >= FRAME) {
        lastFrame = elapsed;
        this.items = this.items.filter(item => this.draw(item, elapsed / DURATION));
      }
      this.frameId = requestAnimationFrame(tick);
    };
    this.zone.runOutsideAngular(() => tick(startedAt));
    }

  private createItem(node: Text): DecodeItem {
    const element = node.parentElement!;
    return {
      node,
      element,
      finalText: node.data,
      template: this.withFixedLines(node),
      shownText: node.data,
      widths: this.measureLetters(getComputedStyle(element).font),
    };
  }

  private draw(item: DecodeItem, progress: number): boolean {
    if (item.node.data !== item.shownText) {
      this.unlock(item.element);
      return false;
    }

    const ready = Math.floor(item.template.length * progress);
    let drift = 0;
    item.shownText = [...item.template]
      .map((letter, index) => {
        if (index < ready || !/\p{L}/u.test(letter)) return letter;
        const random = this.randomLetter(letter, item.widths, drift);
        drift += item.widths.get(random)! - (item.widths.get(letter) ?? item.widths.get(random)!);
        return random;
      })
      .join('');
    item.node.data = item.shownText;
    return true;
  }

  private finish(): void {
    cancelAnimationFrame(this.frameId);
    this.items.forEach(item => {
      if (item.node.data === item.shownText) item.node.data = item.finalText;
      this.unlock(item.element);
    });
    this.items = [];
  }

  private randomLetter(letter: string, widths: Map<string, number>, drift: number): string {
    const isUpper = /\p{Lu}/u.test(letter);
    const alphabet = (/[ა-ჿ]/.test(letter) ? GEORGIAN : isUpper ? LATIN.toUpperCase() : LATIN) + SYMBOLS;
    const target = widths.get(letter) ?? 0;

    let best = '';
    let bestError = Infinity;
    for (let attempt = 0; attempt < 5; attempt++) {
      const candidate = alphabet[Math.floor(Math.random() * alphabet.length)];
      const error = Math.abs(drift + widths.get(candidate)! - target);
      if (error < bestError) {
        best = candidate;
        bestError = error;
      }
    }
    return best;
  }

  private measureLetters(font: string): Map<string, number> {
    const cached = this.widthCache.get(font);
    if (cached) return cached;

    const context = this.document.createElement('canvas').getContext('2d')!;
    context.font = font;
    const letters = [...GEORGIAN + LATIN + LATIN.toUpperCase() + SYMBOLS];
    const widths = new Map(letters.map(letter => [letter, context.measureText(letter).width]));
    this.widthCache.set(font, widths);
    return widths;
  }

  private withFixedLines(node: Text): string {
    const range = this.document.createRange();
    let lineBottom: number | null = null;
    let result = '';

    for (const word of node.data.matchAll(/\S+/g)) {
      range.setStart(node, word.index);
      range.setEnd(node, word.index + 1);
      const box = range.getBoundingClientRect();
      if (lineBottom !== null) result += box.top >= lineBottom - 2 ? '\n' : ' ';
      lineBottom = box.bottom;
      result += word[0];
    }
    return result;
  }

  private lock(element: HTMLElement, box: DOMRect): void {
    element.style.setProperty('width', `${box.width}px`);
    element.style.setProperty('height', `${box.height}px`);
    element.style.setProperty('white-space', 'pre-wrap');
    element.style.setProperty('overflow', 'clip');
  }

  private unlock(element: HTMLElement): void {
    LOCKED.forEach(property => element.style.removeProperty(property));
  }

    private textNodes(root: HTMLElement = this.document.body): Text[] {
    const walker = this.document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    
    const nodes: Text[] = [];
    while (walker.nextNode()) {
      const node = walker.currentNode as Text;
      if (node.data.trim() && !node.parentElement?.closest(SKIP)) nodes.push(node);
    }
    return nodes;
  }

  private isOnScreen(node: Text): boolean {
    const box = node.parentElement!.getBoundingClientRect();
    return box.width > 0 && box.bottom > 0 && box.top < innerHeight;
  }
}