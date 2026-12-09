<p align="center">
  <img src="docs/logo.svg" alt="Red spider emblem" width="96">
</p>

<h1 align="center">WEB Laboratory</h1>

<p align="center">
  A JupyterLab starter with a midnight and a ceramic theme, extra markdown for notebook cells,<br>
  and a Python toolchain that works after a single <code>uv sync</code>.
</p>

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/ceramic.jpg" alt="Ceramic theme showing marks and callouts"></td>
    <td width="50%"><img src="docs/screenshots/midnight.jpg" alt="Midnight theme showing marks and callouts"></td>
  </tr>
  <tr>
    <td align="center"><b>Ceramic</b>, the light mode</td>
    <td align="center"><b>Midnight</b>, the dark mode</td>
  </tr>
</table>

This repository keeps the setup that every notebook project ends up needing, so it is written once. It holds a JupyterLab theme, a markdown extension, jupytext pairing between notebooks and plain Python files, and a uv environment with ruff, mypy and pytest already configured. Use it as a GitHub template and the first notebook opens in the theme, with every shortcut below working.

## Start a project

```sh
make init NAME=my-new-project
make lab
```

`make init` renames the placeholder package `my-project` in `pyproject.toml`, in `tests/` and in the sample notebook, then runs `uv sync`. `make lab` starts JupyterLab with this repository's own settings folder, so the theme is selected without touching your global configuration.

## What is inside

| | Piece | What it does |
| --- | --- | --- |
| <img src="docs/icons/palette.svg" width="20"> | **Theme** | Ceramic and Midnight, built from one set of tokens, with the Lucide icon set swapped in while either is active. |
| <img src="docs/icons/keyboard.svg" width="20"> | **Marks and shortcuts** | Highlights written as `==text==`, callouts, centered paragraphs, and Ctrl+B and Ctrl+I in markdown cells. |
| <img src="docs/icons/file-code.svg" width="20"> | **Notebook pairing** | Every `.ipynb` is paired with a `.py` file in percent format through jupytext, so a diff reads as code. |
| <img src="docs/icons/puzzle.svg" width="20"> | **Extensions** | The theme, the marks extension and the VS Code file icons install from the dev group, with no manual build. |
| <img src="docs/icons/terminal.svg" width="20"> | **Tooling** | Strict mypy, ruff with a broad rule set, and pytest, all run by `make check`. |
| <img src="docs/icons/layers.svg" width="20"> | **Layout** | Library code in `src/` and tests in `tests/`, so notebooks import it the same way a script would. |

## The theme

Both modes share one geometry and differ only in the token files under `theme/style/tokens/`. Red marks the places where you can act, which are the active tab, the bar beside the active cell, the new-launcher button and a selection. Everything else stays in navy and slate, and code keeps its own syntax colors so reading it never depends on the brand.

Notebook content sits in a centered column 960 pixels wide, set by `--web-column`, which keeps prose at a comfortable line length even on a wide monitor. Inter and JetBrains Mono are embedded in the theme as variable fonts, so nothing has to be installed on the machine.

| | Ceramic | Midnight |
| --- | --- | --- |
| Workspace | `#FAFBFD` | `#111C30` |
| Text | `#15253C` | `#E6EDF7` |
| Accent | `#C9233D` | `#E5384F` |
| Code blue | `#245EB0` | `#6CB2F0` |

The icons come from Lucide. They replace JupyterLab's own only while a WEB Laboratory theme is selected, and switching to another theme restores the originals.

## Marks in markdown cells

The marks are drawn on screen only. The saved `.ipynb` keeps the plain markers, so diffs and other viewers still read cleanly.

| You write | You get |
| --- | --- |
| `==text==` | A yellow mark |
| `++text++` | A green mark |
| `--text--` | White text on red |
| `> [!warning] Title` | A callout, with the body on the lines that follow |
| `-> text <-` | A centered paragraph |
| `![alt](a.png){width=300 center}` | An image with attributes, where `left`, `right`, `center` and `inline` are shortcuts and any `name=value` sets that CSS property |

The callout types are `note`, `info`, `tip`, `success`, `question`, `warning`, `danger`, `bug`, `example` and `quote`, and aliases such as `caution`, `todo` and `error` map onto them.

## Typing and shortcuts

Select a word and type `=`, `+` or `-` to wrap it, then type the same key again to double the marker. Typing a backtick over a selection wraps it as code. Ctrl+B and Ctrl+I, or Cmd on a Mac, toggle `**` and `*` around the selection, so pressing the same shortcut twice removes the formatting. Nesting works the way a writer expects, which means italic on bold text adds a single star and italic on bold italic text removes one.

Those two shortcuts are registered as JupyterLab commands bound to the editor of a markdown cell. That specific selector is what lets Ctrl+B format text there while it still toggles the sidebar everywhere else.

Typing a trigger at the end of a word and pressing Tab expands a template.

| Trigger | Result |
| --- | --- |
| `/note`, `/tip`, `/warning`, `/danger` and the other callout types | A callout with fields for the title and text |
| `/img` | An image with a width attribute |
| `/center` | A centered paragraph |
| `/fig` | A figure with a caption and a credit line |
| `/words` | A two column vocabulary table |

## Layout

```
.
├── theme/                     the WEB Laboratory theme, a Python package with its built extension
├── extensions/markdown-marks/ marks, callouts, snippets and Ctrl+B, with its built extension
├── .jupyter/settings/         project settings, including the default theme
├── notebooks/                 notebooks paired with .py files
├── src/my_project/            importable code
├── tests/
├── jupytext.toml
└── Makefile
```

## Commands

| Command | What it does |
| --- | --- |
| `make setup` | Creates the environment with `uv sync`. |
| `make lab` | Runs JupyterLab with this repository's settings. |
| `make check` | Runs ruff, mypy and pytest. |
| `make pair` | Syncs every notebook with its paired `.py` file. |
| `make theme` | Rebuilds the theme with pnpm and reinstalls it. Needs Node and pnpm. |
| `make extensions` | Rebuilds the marks extension and reinstalls it. Needs Node and pnpm. |
| `make test-js` | Runs the tests of the Ctrl+B and Ctrl+I logic. |

## Changing things

Both built extensions are committed, so a fresh clone does not need Node. To change colors or layout, edit the files in `theme/style/` and run `make theme`, then hard reload the browser tab. To change which icon replaces which, edit `theme/scripts/icon-map.mjs`, which maps JupyterLab icon names to Lucide names.

To pick the dark mode by default, change the theme name in `.jupyter/settings/@jupyterlab/apputils-extension/themes.jupyterlab-settings` to `WEB Laboratory Midnight`. Another JupyterLab extension installs like any dev dependency and takes effect after a restart.

```sh
uv add --dev jupyterlab-some-extension
```

## About the emblem

The spider emblem in the top bar and in this README belongs to Marvel and appears here as a personal tribute. Before making a copy of this repository public, replace `docs/logo.svg` and `theme/assets/logo.svg`, then run `make theme`.
