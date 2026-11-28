type MarkdownNode = {
  type: string;
  position?: { start: { offset?: number } };
  data?: { hProperties?: { className?: string[] } };
  children?: MarkdownNode[];
};

/** remark-math accepts two or more dollars as inline delimiters as well as
 * block fences. Tutor uses those delimiters for display math in either layout.
 * Inspect parsed math nodes, so code, escaped dollars, and URLs stay opaque. */
export function remarkDollarDisplay() {
  return (tree: MarkdownNode, file: { toString(): string }) => {
    const source = file.toString();
    const visit = (node: MarkdownNode) => {
      const offset = node.position?.start.offset;
      if (node.type === 'inlineMath' && offset !== undefined && source.startsWith('$$', offset)) {
        const properties = (node.data ??= {}).hProperties ??= {};
        properties.className = [
          ...(properties.className ?? []).filter((name) => name !== 'math-inline' && name !== 'math-display'),
          'math-display',
        ];
      }
      for (const child of node.children ?? []) visit(child);
    };
    visit(tree);
  };
}
