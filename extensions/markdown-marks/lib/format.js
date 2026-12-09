import { INotebookTracker } from "@jupyterlab/notebook";
import { BOLD, ITALIC, toggleMarker } from "./toggle.js";

// Ctrl/Cmd+B and Ctrl/Cmd+I toggle ** and * around the selection in a markdown cell. They are
// JupyterLab commands with their own selector, which is what lets them win over the shortcut
// that toggles the left sidebar.
const COMMANDS = [
  { id: "rd-marks:bold", label: "Bold", keys: ["Accel B"], rule: BOLD },
  { id: "rd-marks:italic", label: "Italic", keys: ["Accel I"], rule: ITALIC },
];
const SELECTOR = ".jp-Notebook .jp-MarkdownCell .cm-content";

export const formatPlugin = {
  id: "rd-markdown-marks:format",
  autoStart: true,
  requires: [INotebookTracker],
  activate: (app, tracker) => {
    for (const { id, label, keys, rule } of COMMANDS) {
      app.commands.addCommand(id, {
        label,
        isEnabled: () => tracker.activeCell?.model.type === "markdown",
        execute: () => {
          const view = tracker.activeCell?.editor?.editor;
          if (view) toggleMarker(view, rule);
        },
      });
      app.commands.addKeyBinding({ command: id, keys, selector: SELECTOR });
    }
  },
};
