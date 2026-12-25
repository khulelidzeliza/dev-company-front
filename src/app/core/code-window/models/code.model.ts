export interface CodeSnippet {
  file: string;
  code: string;
}

export interface CodeToken {
  text: string;
  kind: 'plain' | 'keyword' | 'string' | 'comment';
}