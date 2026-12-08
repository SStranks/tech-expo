import type { HTMLAttributes, PropsWithChildren } from 'react';

import type { ValidationRules } from './validationRules';

import clsx from 'clsx';
import { useFormContext, useFormState } from 'react-hook-form';

import styles from './InputUX.module.scss';

export interface InputUXProps extends HTMLAttributes<HTMLDivElement> {
  id: string;
  disabled: boolean;
  label: string;
  name: string;
  rules: ValidationRules | undefined;
  defaultValue?: string;
}

// Wrapper: UX presentation for state of input; valid, invalid, focused, disabled, etc
function InputUx(props: PropsWithChildren<InputUXProps>): React.JSX.Element {
  const { children, disabled, id, label, name, rules, ...rest } = props;
  const { control, formState, getFieldState } = useFormContext();
  const { isSubmitted } = useFormState({ control, name });
  const { error, invalid, isDirty } = getFieldState(name, formState);

  const isInputRequired = rules?.required && !isDirty && isSubmitted;
  const isErrorState = error && isSubmitted;
  const isSuccessState = !invalid && isDirty;

  return (
    <div
      {...rest}
      className={clsx(
        `${styles.inputUX}`,
        `${isSuccessState ? styles.success : ''}`,
        `${isInputRequired ? styles.inputUX__required : ''}`,
        `${isErrorState ? styles.error : ''}`
      )}
      aria-disabled={disabled}
      inert={disabled}>
      {children}
      <label htmlFor={id} className={styles.inputUX__label} data-is-dirty={isDirty}>
        {label}
      </label>
      {isErrorState && (
        <span id={`${id}-error`} className={styles.inputUX__errorMessage} role="alert">
          {error.message as string}
        </span>
      )}
    </div>
  );
}

export default InputUx;
