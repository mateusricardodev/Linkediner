'use client';

import { Eye, EyeSlash } from '@phosphor-icons/react/dist/ssr';
import { useId, useState, type ComponentProps } from 'react';
import styles from './ui.module.css';

/**
 * Campo de senha com o botão de mostrar e ocultar, como o `Field`. O botão fica dentro do campo, à
 * direita, com alvo de 44 px; o leitor de tela ouve "Mostrar senha" ou "Ocultar senha" e o estado
 * (aria-pressed). Mostrar a senha não muda o autocomplete: o gerenciador de senhas continua achando.
 */
export function PasswordField({
  label,
  hint,
  ...props
}: Omit<ComponentProps<'input'>, 'type'> & { label: string; hint?: string }) {
  const id = useId();
  const hintId = `${id}-hint`;
  const [visible, setVisible] = useState(false);
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <div className={styles.passwordWrap}>
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          className={`${styles.input} ${styles.passwordInput}`}
          aria-describedby={hint ? hintId : undefined}
          // Sem correção nem maiúscula automática: o texto visível é a senha, letra por letra.
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          {...props}
        />
        <button
          type="button"
          className={`pressable ${styles.passwordToggle}`}
          aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'}
          aria-pressed={visible}
          aria-controls={id}
          onClick={() => setVisible((v) => !v)}
        >
          {visible ? <EyeSlash size={20} aria-hidden /> : <Eye size={20} aria-hidden />}
        </button>
      </div>
      {hint ? (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}
