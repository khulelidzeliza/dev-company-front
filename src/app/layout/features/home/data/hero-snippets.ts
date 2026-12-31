import { CodeSnippet } from "../../../../core/code-window/models/code.model";

export const HERO_SNIPPETS: CodeSnippet[] = [
  {
    file: 'website.ts',
    code: `const site = createWebsite({
  design: 'yours',
  languages: ['ka', 'en'],
  speed: 'fast',
});

site.launch();`,
  },
  {
    file: 'Program.cs',
    code: `app.MapGet("/orders", (Db db) =>
  db.Orders
    .Where(o => o.IsPaid)
    .ToListAsync());

app.Run();`,
  },
  {
    file: 'terminal',
    code: `ng build
git add .
git commit -m "first release"
git push

# your site is live`,
  },
];