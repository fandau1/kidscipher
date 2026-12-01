import React, { useEffect, useRef, useState } from 'react';
import styles from '../FormField.module.css';

interface ArrayFieldProps {
  label: string;
  values: string[];
  onChange: (vals: string[]) => void;
}

export const ArrayField: React.FC<ArrayFieldProps> = ({
  label,
  values,
  onChange,
}) => {
  const [text, setText] = useState(() => JSON.stringify(values));
  const internalChange = useRef(false);

  useEffect(() => {
    if (internalChange.current) {
      internalChange.current = false;
      return;
    }
    setText(JSON.stringify(values));
  }, [values]);

  const handleChange = (next: string) => {
    setText(next);
    try {
      const parsed = JSON.parse(next);
      if (Array.isArray(parsed) && parsed.every((i) => typeof i === 'string')) {
        internalChange.current = true;
        onChange(parsed);
      }
    } catch {
      // keep editing invalid input
    }
  };

  return (
    <div className={styles.formField}>
      <label className={styles.formLabel}>{label}</label>
      <input
        type="text"
        value={text}
        spellCheck={false}
        className={styles.input}
        onChange={(e) => handleChange(e.target.value)}
      />
    </div>
  );
};