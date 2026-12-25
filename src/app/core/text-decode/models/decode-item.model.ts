export interface DecodeItem {
  node: Text;
  element: HTMLElement;
  finalText: string;
  template: string;
  shownText: string;
  widths: Map<string, number>;
}