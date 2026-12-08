import { findAndReplace } from 'mdast-util-find-and-replace';
import { visit } from 'unist-util-visit';

const SKIP_PARENTS = new Set(['code', 'inlineCode', 'html', 'yaml', 'toml']);

/**
 * Remark plugin that renders Pages CMS / extended Markdown `++underline++`
 * spans as HTML `<u>underline</u>` elements.
 */
export default function remarkUnderline() {
  return (tree) => {
    // Pass 1: underline spans contained within a single text node (`++text++`).
    findAndReplace(
      tree,
      [
        /\+\+((?:(?!\+\+)[^\n])+?)\+\+/g,
        (_match, text) => ({
          type: 'underline',
          data: { hName: 'u' },
          children: [{ type: 'text', value: text }],
        }),
      ],
      { ignore: ['code', 'inlineCode'] }
    );

    // Pass 2: underline spans wrapping inline formatting (`++**bold**++`).
    visit(tree, (node) => {
      if (!Array.isArray(node.children) || SKIP_PARENTS.has(node.type)) return;

      const out = [];
      let i = 0;

      while (i < node.children.length) {
        const child = node.children[i];
        if (child.type !== 'text') {
          out.push(child);
          i += 1;
          continue;
        }

        const openIdx = child.value.indexOf('++');
        if (openIdx === -1) {
          out.push(child);
          i += 1;
          continue;
        }

        // Look ahead for a closing `++` in a subsequent sibling text node.
        let closeNodeIdx = -1;
        let closeCharIdx = -1;
        for (let j = i + 1; j < node.children.length; j += 1) {
          const candidate = node.children[j];
          if (candidate.type === 'text') {
            const idx = candidate.value.indexOf('++');
            if (idx !== -1) {
              closeNodeIdx = j;
              closeCharIdx = idx;
              break;
            }
          }
        }

        if (closeNodeIdx === -1) {
          out.push(child);
          i += 1;
          continue;
        }

        const before = child.value.slice(0, openIdx);
        const openTail = child.value.slice(openIdx + 2);
        const closeHead = node.children[closeNodeIdx].value.slice(0, closeCharIdx);
        const after = node.children[closeNodeIdx].value.slice(closeCharIdx + 2);

        if (before) out.push({ type: 'text', value: before });

        const inner = [];
        if (openTail) inner.push({ type: 'text', value: openTail });
        for (let k = i + 1; k < closeNodeIdx; k += 1) {
          inner.push(node.children[k]);
        }
        if (closeHead) inner.push({ type: 'text', value: closeHead });

        out.push({
          type: 'underline',
          data: { hName: 'u' },
          children: inner,
        });

        if (after) {
          // Re-process remainder in case another `++...++` starts in `after`.
          node.children[closeNodeIdx] = { type: 'text', value: after };
          i = closeNodeIdx;
        } else {
          i = closeNodeIdx + 1;
        }
      }

      node.children = out;
    });
  };
}
