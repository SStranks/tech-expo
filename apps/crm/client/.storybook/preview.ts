import addonA11y from '@storybook/addon-a11y';
import { definePreview } from '@storybook/react-vite';
import { withTanStackRouter } from 'storybook-addon-tanstack-router';

import ThemeToggleDecorator from './helpers/ThemeToggleDecorator';

import '@Sass/global-imports.scss';

import SCSS_Exports from '@Sass/_exports.module.scss';

const { storybook_background_dark, storybook_background_light } = SCSS_Exports;

const initialGlobals = {
  theme: 'light' as 'light' | 'dark',
  themeBg: {
    dark: storybook_background_dark,
    light: storybook_background_light,
  },
};

const preview = definePreview({
  addons: [addonA11y()],
  decorators: [ThemeToggleDecorator, withTanStackRouter],
  globalTypes: {
    theme: {
      description: 'Global theme for components',
      name: 'Theme',
      toolbar: {
        dynamicTitle: true,
        icon: 'circlehollow',
        items: [
          { icon: 'sun', title: 'Light', value: 'light' },
          { icon: 'moon', title: 'Dark', value: 'dark' },
        ],
      },
    },
    themeBg: {
      description: 'Global background color for ThemeToggle',
      name: 'Theme Background',
    },
  },
  initialGlobals,
  parameters: {
    ally: {
      config: {},
      context: 'body',
      options: {},
    },
    backgrounds: {
      options: {
        default: { name: 'Default', value: 'var(--thm-background-screen)' },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});

export type StorybookGlobals = typeof initialGlobals;
export default preview;
