import { test } from "node:test";
import assert from "node:assert/strict";
import { EditorSelection, EditorState } from "@codemirror/state";
import { BOLD, ITALIC, toggleMarker } from "../lib/toggle.js";

function run(doc, from, to, rule) {
  const view = {
    state: EditorState.create({ doc, selection: EditorSelection.single(from, to), extensions: [EditorState.allowMultipleSelections.of(true)] }),
    dispatch(tr) { this.state = tr.state; },
  };
  toggleMarker(view, rule);
  const { from: f, to: t } = view.state.selection.main;
  return [view.state.doc.toString(), view.state.sliceDoc(f, t)];
}

test("bold wraps the selection and keeps it selected", () => {
  assert.deepEqual(run("a word b", 2, 6, BOLD), ["a **word** b", "word"]);
});

test("bold unwraps when already bold", () => {
  assert.deepEqual(run("a **word** b", 4, 8, BOLD), ["a word b", "word"]);
});

test("italic wraps with one star", () => {
  assert.deepEqual(run("a word b", 2, 6, ITALIC), ["a *word* b", "word"]);
});

test("italic on bold text adds a star instead of unwrapping the bold", () => {
  assert.deepEqual(run("**word**", 2, 6, ITALIC), ["***word***", "word"]);
});

test("italic on bold italic text removes one star", () => {
  assert.deepEqual(run("***word***", 3, 7, ITALIC), ["**word**", "word"]);
});

test("bold on bold italic text leaves the italic", () => {
  assert.deepEqual(run("***word***", 3, 7, BOLD), ["*word*", "word"]);
});

test("an empty selection inserts a pair around the cursor", () => {
  assert.deepEqual(run("ab", 1, 1, BOLD), ["a****b", ""]);
});
