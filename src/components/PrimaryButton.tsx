import type { ButtonHTMLAttributes } from 'react';
import { CogoTextStyle } from '../styles/typography';

export function PrimaryButton(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { disabled, style, ...buttonProps } = props;

  return (
    <button
      {...buttonProps}
      disabled={disabled}
      style={{
        ...CogoTextStyle.body16,
        color: 'var(--cogo-white50)',
        background: disabled ? 'var(--cogo-gray-03)' : 'var(--cogo-main)',
        border: 'none',
        borderRadius: 12,
        width: '100%',
        padding: '16px 0',
        cursor: disabled ? 'not-allowed' : 'pointer',
        ...style,
      }}
    />
  );
}
