import { createHighlighter } from 'shiki';

let highlighterPromise: ReturnType<typeof createHighlighter> | null = null;

function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ['github-dark'],
      langs: ['javascript', 'typescript'],
    });
  }
  return highlighterPromise;
}

export async function highlightCode(code: string, lang: 'js' | 'ts' = 'js'): Promise<string> {
  const h = await getHighlighter();
  return h.codeToHtml(code, {
    lang: lang === 'js' ? 'javascript' : 'typescript',
    theme: 'github-dark',
  });
}
