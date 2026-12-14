import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
  as?: 'p' | 'span' | 'div' | 'li';
}

function renderInlineMathOnly(input: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let buf = '';
  let segIdx = 0;

  const flushText = () => {
    if (!buf) return;
    const lines = buf.split('\n');
    lines.forEach((line, lIdx) => {
      if (lIdx > 0) nodes.push(<br key={`${keyPrefix}-br-${segIdx}-${lIdx}`} />);
      if (line) nodes.push(<React.Fragment key={`${keyPrefix}-t-${segIdx}-${lIdx}`}>{line}</React.Fragment>);
    });
    buf = '';
    segIdx++;
  };

  while (i < input.length) {
    if (input[i] === '$' && input[i - 1] !== '\\' && input[i + 1] !== '$') {
      const end = input.indexOf('$', i + 1);
      if (end !== -1) {
        flushText();
        const tex = input.slice(i + 1, end).trim();
        try {
          const html = katex.renderToString(tex, {
            displayMode: false,
            throwOnError: false,
            strict: 'ignore',
            trust: false,
          });
          nodes.push(
            <span
              key={`${keyPrefix}-m-${segIdx++}`}
              className="math-inline"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        } catch {
          nodes.push(<code key={`${keyPrefix}-e-${segIdx++}`}>{tex}</code>);
        }
        i = end + 1;
        continue;
      }
    }
    buf += input[i];
    i += 1;
  }
  flushText();
  return nodes;
}

function renderInlineMarkdownAndMath(input: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let buf = '';
  let partIdx = 0;

  const flushBuf = () => {
    if (!buf) return;
    nodes.push(...renderInlineMathOnly(buf, `${keyPrefix}-p${partIdx++}`));
    buf = '';
  };

  const findClosingMarker = (start: number, marker: '**' | '*'): number => {
    let j = start;
    let inMath = false;
    while (j < input.length) {
      if (input[j] === '$' && input[j - 1] !== '\\') {
        inMath = !inMath;
        j += 1;
        continue;
      }
      if (!inMath) {
        if (marker === '**' && input[j] === '*' && input[j + 1] === '*') return j;
        if (marker === '*' && input[j] === '*' && input[j + 1] !== '*' && input[j - 1] !== '*') return j;
      }
      j += 1;
    }
    return -1;
  };

  while (i < input.length) {
    if (input[i] === '$' && input[i - 1] !== '\\') {
      const end = input.indexOf('$', i + 1);
      if (end !== -1) {
        buf += input.slice(i, end + 1);
        i = end + 1;
        continue;
      }
    }

    if (input[i] === '*' && input[i + 1] === '*') {
      const close = findClosingMarker(i + 2, '**');
      if (close !== -1) {
        flushBuf();
        const inner = input.slice(i + 2, close);
        nodes.push(
          <strong key={`${keyPrefix}-b${partIdx++}`}>
            {renderInlineMarkdownAndMath(inner, `${keyPrefix}-bi${partIdx}`)}
          </strong>
        );
        i = close + 2;
        continue;
      }
    }

    if (input[i] === '*' && input[i + 1] !== '*') {
      const close = findClosingMarker(i + 1, '*');
      if (close !== -1) {
        flushBuf();
        const inner = input.slice(i + 1, close);
        nodes.push(
          <em key={`${keyPrefix}-i${partIdx++}`}>
            {renderInlineMarkdownAndMath(inner, `${keyPrefix}-ii${partIdx}`)}
          </em>
        );
        i = close + 1;
        continue;
      }
    }

    buf += input[i];
    i += 1;
  }

  flushBuf();
  return nodes;
}

export const MathText: React.FC<MathTextProps> = ({ text, className, as = 'span' }) => {
  const rendered = useMemo(() => {
    const out: React.ReactNode[] = [];
    let i = 0;
    let blockIdx = 0;

    while (i < text.length) {
      const start = text.indexOf('$$', i);
      if (start === -1) {
        out.push(...renderInlineMarkdownAndMath(text.slice(i), `blk-${blockIdx++}`));
        break;
      }
      if (start > i) {
        const before = text.slice(i, start).replace(/\n+$/, '');
        if (before) out.push(...renderInlineMarkdownAndMath(before, `blk-${blockIdx++}`));
      }
      const end = text.indexOf('$$', start + 2);
      if (end === -1) {
        out.push(...renderInlineMarkdownAndMath(text.slice(start), `blk-${blockIdx++}`));
        break;
      }
      const tex = text.slice(start + 2, end).trim();
      try {
        const html = katex.renderToString(tex, {
          displayMode: true,
          throwOnError: false,
          strict: 'ignore',
          trust: false,
        });
        out.push(
          <span
            key={`disp-${blockIdx++}`}
            className="math-display-block"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      } catch {
        out.push(<code key={`dispe-${blockIdx++}`}>{tex}</code>);
      }
      i = end + 2;
      if (text[i] === '\n') i += 1;
    }

    return out;
  }, [text]);

  const Tag = as;
  return <Tag className={className}>{rendered}</Tag>;
};
