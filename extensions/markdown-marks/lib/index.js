// Extra markdown syntax for rendered cells, applied on screen only. The saved .ipynb keeps the
// plain markers. ==text== is a yellow mark, ++text++ a green one and --text-- white on red,
// all of which may span bold or italic. An image followed by {width=300 center} gets those
// attributes, see imageProps.js. A paragraph written as "-> text <-" is centered, and
// a quote that starts with "[!warning] Title" becomes an Obsidian style callout. Typing a
// trigger such as /fig and pressing Tab inserts a snippet, see snippets.js.
import { EditorExtensionRegistry, IEditorExtensionRegistry } from "@jupyterlab/codemirror";
import { Prec } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { applyImageProps } from "./imageProps.js";
import { expandSnippet, setPathProvider } from "./snippets.js";
import { formatPlugin } from "./format.js";
import { wrapSelection } from "./wrap.js";

const RULES = [
  { marker: "==", pattern: /==(?=\S)([\s\S]*?\S)==/g, className: "rd-yellow" },
  { marker: "++", pattern: /\+\+(?=\S)([\s\S]*?\S)\+\+/g, className: "rd-green" },
  { marker: "--", pattern: /--(?=\S)([\s\S]*?\S)--/g, className: "rd-red" },
];
const SKIP = "code, pre, script, style, .rd-yellow, .rd-green, .rd-red";
const BLOCK = "p, li, td, th, h1, h2, h3, h4, h5, h6, dt, dd";

const CALLOUT = /^\s*\[!(\w+)\][+-]?[ \t]*/;
const CALLOUT_ALIASES = {
  abstract: "note", summary: "note", todo: "note", hint: "tip", important: "tip",
  check: "success", done: "success", help: "question", faq: "question",
  caution: "warning", attention: "warning", failure: "danger", fail: "danger",
  missing: "danger", error: "danger", cite: "quote",
};
const CALLOUT_TYPES = new Set([
  "note", "info", "tip", "success", "question", "warning", "danger", "bug", "example", "quote",
]);
const CENTER_OPEN = /^\s*->\s?/;
const CENTER_CLOSE = /\s?<-\s*$/;

function textNodesOf(block) {
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  const nodes = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.parentElement.closest(SKIP)) nodes.push(node);
  }
  return nodes;
}

function locate(nodes, offset) {
  let start = 0;
  for (const node of nodes) {
    const end = start + node.nodeValue.length;
    if (offset < end) return { node, offset: offset - start };
    start = end;
  }
  return null;
}

function wrapFirst(block, rule) {
  const nodes = textNodesOf(block);
  const text = nodes.map((node) => node.nodeValue).join("");
  rule.pattern.lastIndex = 0;
  const match = rule.pattern.exec(text);
  if (!match) return false;
  const size = rule.marker.length;
  const open = locate(nodes, match.index);
  const close = locate(nodes, match.index + match[0].length - size);
  if (!open || !close) return false;
  // Remove the later marker first so the earlier offsets stay valid, then wrap what is left.
  close.node.deleteData(close.offset, size);
  open.node.deleteData(open.offset, size);
  const range = document.createRange();
  range.setStart(open.node, open.offset);
  range.setEnd(close.node, close.offset - (close.node === open.node ? size : 0));
  const span = document.createElement("span");
  span.className = rule.className;
  try {
    range.surroundContents(span);
  } catch {
    open.node.insertData(open.offset, rule.marker);
    close.node.insertData(close.offset, rule.marker);
    return false;
  }
  return true;
}

// Everything on the marker line is the title, including bold, code and links, as in Obsidian.
// The lines after it stay in the paragraph as the body.
function takeTitle(paragraph, title) {
  while (paragraph.firstChild) {
    const node = paragraph.firstChild;
    if (node.nodeType !== Node.TEXT_NODE || !node.nodeValue.includes("\n")) {
      title.append(node);
      if (node.nodeName === "BR") break;
      continue;
    }
    const [head, ...rest] = node.nodeValue.split("\n");
    title.append(head);
    node.nodeValue = rest.join("\n");
    break;
  }
}

function markCallout(quote) {
  const first = quote.firstElementChild;
  const node = first && first.tagName === "P" ? first.firstChild : null;
  const match = node && node.nodeType === Node.TEXT_NODE ? CALLOUT.exec(node.nodeValue) : null;
  if (!match) return;
  const kind = CALLOUT_ALIASES[match[1].toLowerCase()] ?? match[1].toLowerCase();
  if (!CALLOUT_TYPES.has(kind)) return;
  node.nodeValue = node.nodeValue.slice(match[0].length);
  const title = document.createElement("div");
  title.className = "rd-callout-title";
  takeTitle(first, title);
  if (!first.textContent.trim() && !first.children.length) first.remove();
  if (!title.textContent.trim() && !title.children.length) {
    title.textContent = kind[0].toUpperCase() + kind.slice(1);
  }
  quote.prepend(title);
  quote.classList.add("rd-callout", `rd-callout-${kind}`);
}

function markCenter(paragraph) {
  const whole = paragraph.textContent.trim();
  if (!whole.startsWith("->") || !whole.endsWith("<-")) return;
  const nodes = textNodesOf(paragraph);
  nodes[0].nodeValue = nodes[0].nodeValue.replace(CENTER_OPEN, "");
  const last = nodes[nodes.length - 1];
  last.nodeValue = last.nodeValue.replace(CENTER_CLOSE, "");
  paragraph.classList.add("rd-center");
}

function markRendered(root) {
  root.querySelectorAll("img").forEach(applyImageProps);
  root.querySelectorAll("blockquote:not(.rd-callout)").forEach(markCallout);
  root.querySelectorAll("p:not(.rd-center)").forEach(markCenter);
  const blocks = root.querySelectorAll(BLOCK);
  for (const block of blocks.length ? blocks : [root]) {
    for (const rule of RULES) {
      while (wrapFirst(block, rule));
    }
  }
}

function activate() {
  let queued = false;
  const run = () => {
    queued = false;
    document.querySelectorAll(".jp-RenderedMarkdown").forEach(markRendered);
  };
  new MutationObserver(() => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(run);
    }
  }).observe(document.body, { childList: true, subtree: true });
  run();
}

const renderPlugin = {
  id: "rd-markdown-marks:render",
  autoStart: true,
  activate,
};

const wrapPlugin = {
  id: "rd-markdown-marks:wrap",
  autoStart: true,
  requires: [IEditorExtensionRegistry],
  activate: (app, registry) => {
    setPathProvider(() => app.shell.currentWidget?.context?.path ?? null);
    registry.addExtension(
      Object.freeze({
        name: "rd-wrap-marks",
        factory: () =>
          EditorExtensionRegistry.createImmutableExtension([
            Prec.high(EditorView.inputHandler.of(wrapSelection)),
            Prec.high(keymap.of([{ key: "Tab", run: expandSnippet }])),
          ]),
      }),
    );
  },
};

export default [renderPlugin, wrapPlugin, formatPlugin];
