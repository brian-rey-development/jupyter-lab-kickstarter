// Gives markdown images attributes, written right after them as ![alt](url){width=300 margin=auto}.
// Each word is either a shortcut (left, right, center, inline), or name=value, which sets the CSS
// property of that name, and words after it that are not shortcuts belong to its value, so
// margin=0 auto and border=1px solid red work. Numbers in width and height are pixels.
const PROPS = /^\{([^}\n]*)\}/;
const TOKEN = /([\w-]+)(?:=("[^"]*"|[^\s"]+))?/g;
const PIXEL_PROPS = new Set(["width", "height", "max-width", "max-height", "min-width", "min-height"]);
const SHORTCUTS = {
  center: { "margin-left": "auto", "margin-right": "auto" },
  left: { "margin-left": "0", "margin-right": "auto" },
  right: { "margin-left": "auto", "margin-right": "0" },
  inline: { display: "inline", margin: "0 0.3em" },
};

function cssValue(name, value) {
  const clean = value.replace(/^"|"$/g, "");
  return PIXEL_PROPS.has(name) && /^\d+(\.\d+)?$/.test(clean) ? `${clean}px` : clean;
}

function declarations(text) {
  const found = [];
  for (const [, name, value] of text.matchAll(TOKEN)) {
    const last = found[found.length - 1];
    if (value !== undefined) found.push({ name, value: cssValue(name, value) });
    else if (SHORTCUTS[name]) found.push({ rules: SHORTCUTS[name] });
    else if (last?.name) last.value += ` ${name}`;
  }
  return found.flatMap((item) => Object.entries(item.rules ?? { [item.name]: item.value }));
}

export function applyImageProps(image) {
  const next = image.nextSibling;
  const match = next && next.nodeType === Node.TEXT_NODE ? PROPS.exec(next.nodeValue) : null;
  if (!match) return;
  next.nodeValue = next.nodeValue.slice(match[0].length);
  for (const [property, setting] of declarations(match[1])) {
    image.style.setProperty(property, setting);
  }
}
