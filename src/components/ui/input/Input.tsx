'use client';
import { forwardRef, InputHTMLAttributes } from 'react';
import styles from './Input.module.scss';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, Props>(function Input(
  { label, error, ...rest },
  ref
) {
  return (
    <div className={styles.inputGroup}>
      {label && <label>{label}</label>}
      <input ref={ref} {...rest} className={styles.input} />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
});