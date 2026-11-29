import { memo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import { cn } from '@tutor/ui';
import { remarkTemperatureUnits } from './remark-temperature-units';
import { remarkLatexDelimiters } from './remark-latex-delimiters';
import { remarkDollarDisplay } from './remark-dollar-display';

// A streamed answer updates its thread often. Reuse completed prose and tool
// explanations while their text stays the same instead of parsing them again.
export const MathMarkdown = memo(function MathMarkdown({
  content,
  className,
}: {
  content: string;
  className?: string;
}) {
  return (
    <div className={cn('tutor-prose', className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath, remarkLatexDelimiters, remarkDollarDisplay, remarkTemperatureUnits]}
        rehypePlugins={[[rehypeKatex, { strict: false }]]}
        components={{
          table: ({ children }) => (
            <div className="tutor-table-scroll"><table>{children}</table></div>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
});
