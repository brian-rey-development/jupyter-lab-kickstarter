import { snippet } from "@codemirror/autocomplete";

// Type a trigger such as /fig at the end of a word in a markdown cell and press Tab. The text is
// replaced by a template, and Tab then moves through the fields. In a template ${N:text} is a field.
const CALLOUT_KINDS = [
  "note", "info", "tip", "success", "question", "warning", "danger", "bug", "example", "quote",
];

let currentPath = () => null;

export function setPathProvider(provider) {
  currentPath = provider;
}

// The images of notebooks/a/b.ipynb live in notebooks/images/a/b, see jupyter_config.py. This
// returns that folder relative to the notebook, so "images/01_x" for a notebook in notebooks/.
function imagesFolder() {
  const path = currentPath();
  if (!path) return "images/notebook";
  const parts = path.replace(/\.ipynb$/, "").split("/");
  const root = parts.indexOf("notebooks");
  const target =
    root < 0 ? [...parts.slice(0, -1), "images", parts.at(-1)] : [...parts.slice(0, root + 1), "images", ...parts.slice(root + 1)];
  const folder = parts.slice(0, -1);
  let shared = 0;
  while (shared < folder.length && folder[shared] === target[shared]) shared += 1;
  return [...Array(folder.length - shared).fill(".."), ...target.slice(shared)].join("/");
}

function templates() {
  const images = imagesFolder();
  const callouts = Object.fromEntries(
    CALLOUT_KINDS.map((kind) => [`/${kind}`, `> [!${kind}] \${1:Title}\n> \${2:Text}`]),
  );
  return {
    "/fig": [
      "<figure>",
      `    <img src="${images}/\${1:file.png}" alt="\${2:what the image shows}" width="\${3:520}">`,
      "    <figcaption>${4:What to look at.} <small>Image by ${5:author}, ${6:CC BY-SA 3.0}, via Wikimedia Commons.</small></figcaption>",
      "</figure>",
    ].join("\n"),
    "/img": `![\${1:what the image shows}](${images}/\${2:file.png}){width=\${3:520}}`,
    "/center": "-> ${1:text} <-",
    "/words": "**Words from part ${1:N}**\n\n| Word | Meaning |\n|---|---|\n| ${2:term} | ${3:one line meaning} |",
    ...callouts,
  };
}

export function expandSnippet(view) {
  if (!view.dom.closest(".jp-MarkdownCell")) return false;
  const { from, to } = view.state.selection.main;
  if (from !== to) return false;
  const line = view.state.doc.lineAt(from);
  const before = line.text.slice(0, from - line.from);
  const match = /(?:^|\s)(\/\w+)$/.exec(before);
  const template = match && templates()[match[1]];
  if (!template) return false;
  snippet(template)(view, { label: match[1] }, from - match[1].length, from);
  return true;
}
