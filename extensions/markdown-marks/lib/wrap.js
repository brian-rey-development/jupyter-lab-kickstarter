import { EditorSelection } from "@codemirror/state";

// Typing one of these with text selected wraps the selection instead of replacing it, and a
// second press wraps again, so "=" gives =text= and "==" gives ==text==.
const WRAP_KEYS = new Set(["=", "+", "-", "`"]);
const MAX_REPEAT = 2;

function repeatsAround(doc, range, key) {
  let count = 0;
  while (
    count < MAX_REPEAT &&
    doc.sliceString(range.from - count - 1, range.from - count) === key &&
    doc.sliceString(range.to + count, range.to + count + 1) === key
  ) {
    count += 1;
  }
  return count;
}

export function wrapSelection(view, _from, _to, text) {
  const { state } = view;
  const inMarkdownCell = view.dom.closest(".jp-MarkdownCell");
  const ranges = state.selection.ranges;
  if (!inMarkdownCell || !WRAP_KEYS.has(text) || ranges.some((range) => range.empty)) return false;
  if (ranges.some((range) => repeatsAround(state.doc, range, text) >= MAX_REPEAT)) return true;
  view.dispatch(
    state.update(
      state.changeByRange((range) => ({
        changes: [
          { from: range.from, insert: text },
          { from: range.to, insert: text },
        ],
        range: EditorSelection.range(range.from + 1, range.to + 1),
      })),
      { userEvent: "input.type", scrollIntoView: true },
    ),
  );
  return true;
}
