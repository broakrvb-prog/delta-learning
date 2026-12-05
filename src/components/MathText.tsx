import { useMemo } from 'react';
import katex from 'katex';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderMath(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex, { displayMode, throwOnError: false, strict: false, output: 'html' });
  } catch {
    return escapeHtml(displayMode ? `$$${tex}$$` : `$${tex}$`);
  }
}

function renderText(text: string): string {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br/>');
}

/** Affiche un texte contenant du LaTeX délimité par $…$ ou $$…$$. */
export function MathText({ text, className }: { text: string; className?: string }) {
  const html = useMemo(() => {
    const segments = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
    return segments
      .map((segment) => {
        if (segment.startsWith('$$') && segment.endsWith('$$') && segment.length > 4) {
          return `<span class="math-display">${renderMath(segment.slice(2, -2), true)}</span>`;
        }
        if (segment.startsWith('$') && segment.endsWith('$') && segment.length > 2) {
          return renderMath(segment.slice(1, -1), false);
        }
        return renderText(segment);
      })
      .join('');
  }, [text]);

  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
