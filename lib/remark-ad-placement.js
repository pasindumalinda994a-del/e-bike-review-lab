/**
 * Remark plugin that inserts one <InPostAd /> before the H2 that closes
 * the first content section. Only top-level blocks are considered.
 */

const MIN_PARAGRAPHS_BEFORE = 3;
const MIN_WORDS_BEFORE = 120;
const MIN_WORDS_AFTER = 500;

const isH2 = (node) => node.type === "heading" && node.depth === 2;

function countWords(node) {
  if (node.name === "svg") return 0;
  if (node.type === "text" || node.type === "inlineCode") {
    return node.value.split(/\s+/).filter(Boolean).length;
  }
  return (node.children ?? []).reduce((sum, child) => sum + countWords(child), 0);
}

export function findInPostAdIndex(nodes) {
  const words = nodes.map(countWords);
  const total = words.reduce((sum, count) => sum + count, 0);

  let seenSection = false;
  let paragraphs = 0;
  let before = 0;

  for (let i = 0; i < nodes.length; i += 1) {
    const node = nodes[i];

    if (isH2(node)) {
      if (
        seenSection &&
        paragraphs >= MIN_PARAGRAPHS_BEFORE &&
        before >= MIN_WORDS_BEFORE
      ) {
        return total - before >= MIN_WORDS_AFTER ? i : -1;
      }
      seenSection = true;
    } else if (node.type === "paragraph") {
      paragraphs += 1;
    }

    before += words[i];
  }

  return -1;
}

export default function remarkAdPlacement() {
  return (tree) => {
    const index = findInPostAdIndex(tree.children);
    if (index === -1) return;

    tree.children.splice(index, 0, {
      type: "mdxJsxFlowElement",
      name: "InPostAd",
      attributes: [],
      children: [],
    });
  };
}
