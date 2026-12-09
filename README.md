<p align="center">
  <img src="docs/logo.svg" alt="" width="80">
</p>

<h1 align="center">Jupyter Lab Kickstarter</h1>

<p align="center">A template for notebook projects. uv, jupytext, two themes, extra markdown, lint and tests, ready on the first <code>uv sync</code>.</p>

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/ceramic.jpg" alt="Ceramic, the light theme"></td>
    <td width="50%"><img src="docs/screenshots/midnight.jpg" alt="Midnight, the dark theme"></td>
  </tr>
</table>

## Use it

Click "Use this template" on GitHub, clone your copy, then

```sh
make init NAME=my-project
make lab
```

`make init` renames the placeholder package and runs `uv sync`. `make lab` opens JupyterLab with the project's own settings, so the theme is already selected.

## What you get

| | |
| --- | --- |
| <img src="docs/icons/palette.svg" width="20"> | **Themes** called Kickstarter Ceramic and Kickstarter Midnight, with Lucide icons and a centered 960 px notebook column. Red appears only where you can act. |
| <img src="docs/icons/keyboard.svg" width="20"> | **Markdown marks, callouts and shortcuts** for markdown cells, listed below. |
| <img src="docs/icons/file-code.svg" width="20"> | **jupytext pairing**, so every `.ipynb` has a `.py` twin and diffs read as code. |
| <img src="docs/icons/puzzle.svg" width="20"> | **Extensions** installed from the dev group, with VS Code file icons. No manual build. |
| <img src="docs/icons/terminal.svg" width="20"> | **ruff, mypy (strict) and pytest**, run together by `make check`. |

## Markdown cells

Marks are drawn on screen only. The saved `.ipynb` keeps the plain text.

| Write | Get |
| --- | --- |
| `==text==` | yellow mark |
| `++text++` | green mark |
| `--text--` | white on red |
| `> [!warning] Title` | callout (note, info, tip, success, question, warning, danger, bug, example, quote) |
| `-> text <-` | centered paragraph |
| `![alt](a.png){width=300 center}` | image with attributes |

| Shortcut | Does |
| --- | --- |
| Ctrl/Cmd+B, Ctrl/Cmd+I | toggles `**` and `*` around the selection |
| Select text, type `=` `+` `-` or a backtick | wraps it, type again for the double marker |
| `/note`, `/warning`, `/img`, `/center` and Tab | expands a template |

## Commands

| | |
| --- | --- |
| `make check` | ruff, mypy, pytest |
| `make pair` | sync notebooks with their `.py` files |
| `make theme` | rebuild the theme (needs Node and pnpm) |
| `make extensions` | rebuild the markdown extension (needs Node and pnpm) |
| `make test-js` | test the Ctrl+B and Ctrl+I logic |

Both built extensions are committed, so a fresh clone needs no Node. Colors live in `theme/style/tokens/`, and the icon mapping in `theme/scripts/icon-map.mjs`. For dark by default, set the theme in `.jupyter/settings/@jupyterlab/apputils-extension/themes.jupyterlab-settings` to `Kickstarter Midnight`. Add other extensions with `uv add --dev <package>`.
