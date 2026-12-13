import React, { useMemo } from 'react';
import katex from 'katex';

interface MathProps {
  tex: string;
  className?: string;
}

function renderKatex(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex.trim(), {
      displayMode,
      throwOnError: true,
      strict: false,
      trust: false,
    });
  } catch (err) {
    console.error('[KaTeX Error]', tex, err);
    return katex.renderToString(tex.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  }
}

export const MathInline: React.FC<MathProps> = ({ tex, className = '' }) => {
  const html = useMemo(() => renderKatex(tex, false), [tex]);
  return (
    <span
      className={`inline-block align-baseline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export const MathBlock: React.FC<MathProps & { label?: string }> = ({
  tex,
  label,
  className = '',
}) => {
  const html = useMemo(() => renderKatex(tex, true), [tex]);
  return (
    <div
      className={`formula-block my-3 rounded-xl border border-indigo-200/80 dark:border-indigo-500/25 bg-indigo-50/60 dark:bg-slate-900/90 px-4 py-3 overflow-x-auto shadow-xs ${className}`}
    >
      {label && (
        <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          {label}
        </div>
      )}
      <div
        className="text-slate-900 dark:text-slate-100 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
};

interface RichMathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders prose containing $$display$$, $inline$, and **bold** spans cleanly via KaTeX.
 * Never outputs raw '$' delimiters or unparsed LaTeX commands.
 */
export const RichMathText: React.FC<RichMathTextProps> = ({ text, className = '' }) => {
  const nodes = useMemo(() => {
    const tokens: React.ReactNode[] = [];
    // Split first on $$...$$ display math, then $...$ inline math
    const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let keyIdx = 0;

    const renderPlainWithBold = (segment: string) => {
      const boldRegex = /\*\*(.+?)\*\*/g;
      const parts: React.ReactNode[] = [];
      let bLast = 0;
      let bMatch: RegExpExecArray | null;
      while ((bMatch = boldRegex.exec(segment)) !== null) {
        if (bMatch.index > bLast) {
          parts.push(segment.slice(bLast, bMatch.index));
        }
        parts.push(
          <strong key={`b-${keyIdx++}`} className="font-semibold text-slate-900 dark:text-white">
            {bMatch[1]}
          </strong>
        );
        bLast = bMatch.index + bMatch[0].length;
      }
      if (bLast < segment.length) {
        parts.push(segment.slice(bLast));
      }
      return parts;
    };

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        tokens.push(...renderPlainWithBold(text.slice(lastIndex, match.index)));
      }
      if (match[1] !== undefined) {
        tokens.push(<MathBlock key={`dm-${keyIdx++}`} tex={match[1]} />);
      } else if (match[2] !== undefined) {
        tokens.push(<MathInline key={`im-${keyIdx++}`} tex={match[2]} />);
      }
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
      tokens.push(...renderPlainWithBold(text.slice(lastIndex)));
    }

    return tokens;
  }, [text]);

  return <span className={className}>{nodes}</span>;
};
