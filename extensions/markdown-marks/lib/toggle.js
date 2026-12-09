import { EditorSelection } from "@codemirror/state";

const STAR = "*";

export const BOLD = { marker: "**", unwraps: (run) => run >= 2 };
export const ITALIC = { marker: "*", unwraps: (run) => run % 2 === 1 };

function starsBefore(doc, pos) {
  let count = 0;
  while (pos - count > 0 && doc.sliceString(pos - count - 1, pos - count) === STAR) count += 1;
  return count;
}

function starsAfter(doc, pos) {
  let count = 0;
  while (pos + count < doc.length && doc.sliceString(pos + count, pos + count + 1) === STAR) count += 1;
  return count;
}

// Toggles the marker around each selection. A run of stars around the text decides whether this
// is an unwrap, so italic on **bold** adds a star and italic on ***both*** removes one.
export function toggleMarker(view, { marker, unwraps }) {
  const { state } = view;
  const size = marker.length;
  const change = (range) => {
    const around = Math.min(starsBefore(state.doc, range.from), starsAfter(state.doc, range.to));
    if (around > 0 && unwraps(around)) {
      return {
        changes: [{ from: range.from - size, to: range.from }, { from: range.to, to: range.to + size }],
        range: EditorSelection.range(range.from - size, range.to - size),
      };
    }
    return {
      changes: [{ from: range.from, insert: marker }, { from: range.to, insert: marker }],
      range: EditorSelection.range(range.from + size, range.to + size),
    };
  };
  view.dispatch(state.update(state.changeByRange(change), { userEvent: "input", scrollIntoView: true }));
}
