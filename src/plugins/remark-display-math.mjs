import { visit } from 'unist-util-visit';

/**
 * Promote standalone single-line `$$...$$` paragraphs (GitHub-style block math)
 * into display math so MathJax renders them centered in display mode.
 */
export default function remarkDisplayMath() {
  return (tree, file) => {
    const source = String(file);
    visit(tree, 'paragraph', (node, index, parent) => {
      if (!parent || index === undefined || node.children.length !== 1) return;
      const child = node.children[0];
      if (child.type !== 'inlineMath') return;

      const start = child.position?.start?.offset;
      const end = child.position?.end?.offset;
      const isDoubleDollar =
        typeof start === 'number' &&
        typeof end === 'number' &&
        source.slice(start, start + 2) === '$$' &&
        source.slice(end - 2, end) === '$$';

      if (!isDoubleDollar) return;

      parent.children[index] = {
        type: 'math',
        value: child.value,
        data: {
          hName: 'code',
          hProperties: { className: ['language-math', 'math-display'] },
          hChildren: [{ type: 'text', value: child.value }],
        },
      };
    });
  };
}
