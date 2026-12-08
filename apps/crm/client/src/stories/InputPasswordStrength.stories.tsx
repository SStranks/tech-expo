/* eslint-disable perfectionist/sort-objects */
import type { Decorator } from '@storybook/react-vite';

import type { InputPasswordStrengthProps } from '@Components/react-hook-form/input-password/InputPasswordStrength';

import preview from '#.storybook/preview';
import { expect } from 'storybook/test';

import InputPasswordStrength from '@Components/react-hook-form/input-password/InputPasswordStrength';

import { WithFormProvider } from './helpers/withFormProvider';

const withFormProvider: Decorator<InputPasswordStrengthProps<{ newPassword: string }>> = (Story, { args }) => {
  const { name, defaultValue } = args;

  return (
    <WithFormProvider
      key={String(defaultValue) + String(name)}
      defaultValues={{ [name]: defaultValue }}
      mode="onSubmit">
      <Story />
      <button type="submit" aria-label="submit form" />
    </WithFormProvider>
  );
};

const meta = preview.meta({
  title: 'Components/react-hook-form/InputPasswordStrength',
  component: InputPasswordStrength,
  args: {
    name: 'newPassword',
    label: 'Password',
    defaultValue: '',
    reveal: false,
  },
  argTypes: {
    name: { control: false },
    label: { control: 'text' },
    defaultValue: { control: 'text' },
    reveal: { control: 'boolean' },
  },
  decorators: [
    (Story) => {
      // NOTE: <div>: InputUX label requires parent background colour to 'inherit'
      return (
        <div style={{ backgroundColor: 'var(--thm-background-screen)', transition: 'background 1s' }}>
          <Story />
        </div>
      );
    },
    withFormProvider,
  ],
  globals: { backgrounds: { value: 'default' } },
  render: ({ ...args }) => {
    return <InputPasswordStrength {...args} />;
  },
});

export const Default = meta.story({
  play: async ({ canvas, args, step }) => {
    const component = canvas.getByLabelText(args.label).parentElement;

    await step('InputUX exists in document', async () => {
      await expect(component).not.toBeNull();
      await expect(component).toBeInTheDocument();
    });
  },
});
