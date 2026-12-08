'use client';

import React, { useMemo } from 'react';
import katex from 'katex';

interface MathRendererProps {
  content: string;
  className?: string;
  inline?: boolean;
}

function sanitizeAndNormalizeHtml(raw: string): string {
  // Strip unsafe tags and event handlers
  let out = raw
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<(?:iframe|object|embed|form|style)\b[\s\S]*?<\/(?:iframe|object|embed|form|style)>/gi, '')
    .replace(/<(?:script|iframe|object|embed)\b[^>]*\/?>/gi, '')
    .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(['"])\s*javascript:[^'"]*\2/gi, '$1=$2#$2');

  // Fix any remaining ExamGoal @width image URLs using data-orsrc
  out = out.replace(/<img\b[^>]*>/gi, (tag) => {
    let fixed = tag;
    const orsrcMatch = fixed.match(/data-orsrc=["']([^"']+)["']/i);
    if (orsrcMatch && fixed.includes('@width')) {
      fixed = fixed.replace(/src=["'][^"']*@width[^"']*["']/i, `src="${orsrcMatch[1]}"`);
    } else if (fixed.includes('@width')) {
      fixed = fixed.replace('/fly/@width/', '/fly/720/');
    }
    return fixed;
  });

  return out;
}

function renderTextSegment(text: string): string {
  // If segment is an HTML tag, return it intact without turning \n into <br/>
  if (text.startsWith('<') && text.endsWith('>')) {
    return text;
  }
  return text
    .replace(/\n\n+/g, '<div class="h-2"></div>')
    .replace(/\n/g, '<br/>')
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-100 font-semibold">$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="bg-slate-800 text-amber-300 px-1 py-0.5 rounded text-xs font-mono">$1</code>');
}

export const MathRenderer: React.FC<MathRendererProps> = ({
  content,
  className = '',
  inline = false,
}) => {
  const renderedHtml = useMemo(() => {
    if (!content) return '';

    const safeContent = sanitizeAndNormalizeHtml(content);

    // Collapse newlines inside <table>...</table> so table markup stays clean
    const tableNormalized = safeContent.replace(
      /<table\b[\s\S]*?<\/table>/gi,
      (tbl) => tbl.replace(/\r?\n+/g, ' ')
    );

    // Split by display math ($$...$$) first
    const displayParts = tableNormalized.split(/(\$\$[\s\S]*?\$\$)/g);

    return displayParts
      .map((part) => {
        if (part.startsWith('$$') && part.endsWith('$$')) {
          const math = part.slice(2, -2).trim();
          try {
            return `<div class="my-3 overflow-x-auto py-1 text-center font-sans text-jee-cyan">${katex.renderToString(
              math,
              {
                displayMode: true,
                throwOnError: false,
              }
            )}</div>`;
          } catch {
            return `<div class="text-rose-500 font-mono text-xs my-2">${part}</div>`;
          }
        }

        // Split by inline math ($...$)
        const inlineParts = part.split(/(\$[^$\n]+?\$)/g);
        return inlineParts
          .map((subPart) => {
            if (subPart.startsWith('$') && subPart.endsWith('$')) {
              const math = subPart.slice(1, -1).trim();
              try {
                return katex.renderToString(math, {
                  displayMode: false,
                  throwOnError: false,
                });
              } catch {
                return `<span class="text-rose-400 font-mono">${subPart}</span>`;
              }
            }

            // Protect HTML tags from newline->br replacement inside tag attributes
            const tagTokens = subPart.split(/(<[^>]+>)/g);
            return tagTokens.map(renderTextSegment).join('');
          })
          .join('');
      })
      .join('');
  }, [content]);

  if (inline) {
    return (
      <span
        className={`math-content inline ${className}`}
        dangerouslySetInnerHTML={{ __html: renderedHtml }}
      />
    );
  }

  return (
    <div
      className={`math-content leading-relaxed text-slate-300 ${className}`}
      dangerouslySetInnerHTML={{ __html: renderedHtml }}
    />
  );
};
