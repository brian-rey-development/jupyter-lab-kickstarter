import { JupyterFrontEnd, JupyterFrontEndPlugin } from '@jupyterlab/application';
import { IThemeManager } from '@jupyterlab/apputils';
import { LabIcon } from '@jupyterlab/ui-components';
import { ICONS } from './icons.generated';

const PACKAGE = 'jupyterlab-web-laboratory';

interface ThemeSpec {
  readonly name: string;
  readonly file: string;
  readonly isLight: boolean;
}

const THEMES: readonly ThemeSpec[] = [
  { name: 'Kickstarter Midnight', file: 'midnight.css', isLight: false },
  { name: 'Kickstarter Ceramic', file: 'ceramic.css', isLight: true }
];

const originalSvgs = new Map<string, string>();

function applyIcons(): void {
  for (const [name, svgstr] of Object.entries(ICONS)) {
    const icon = LabIcon.resolve({ icon: name });
    if (icon.name !== name) {
      continue;
    }
    if (!originalSvgs.has(name)) {
      originalSvgs.set(name, icon.svgstr);
    }
    icon.svgstr = svgstr;
  }
}

function restoreIcons(): void {
  for (const [name, svgstr] of originalSvgs) {
    LabIcon.resolve({ icon: name }).svgstr = svgstr;
  }
}

const plugin: JupyterFrontEndPlugin<void> = {
  id: `${PACKAGE}:plugin`,
  description: 'Registers the Kickstarter themes and swaps in the Lucide icon set while they are active.',
  requires: [IThemeManager],
  autoStart: true,
  activate: (_app: JupyterFrontEnd, manager: IThemeManager): void => {
    for (const { name, file, isLight } of THEMES) {
      const href = `${PACKAGE}/${file}`;
      manager.register({
        name,
        isLight,
        themeScrollbars: true,
        load: async () => {
          applyIcons();
          await manager.loadCSS(href);
        },
        unload: async () => {
          restoreIcons();
        }
      });
    }
  }
};

export default plugin;
