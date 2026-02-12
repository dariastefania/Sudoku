import React from 'react';
import './style.css';

export default function Cell({ value, conflict, fixed, row, col, onChange }) {
  const handleChange = e => {
    const v = parseInt(e.target.value);
    if (isNaN(v) || v < 1 || v > 9) {
      onChange(0, row, col);
    } else {
      onChange(v, row, col);
    }
  };

  return (
    <input
      className={
        'cell' +
        (fixed ? ' fixed' : '') +
        (conflict ? ' conflict' : '')
      }
      value={value === 0 ? '' : value}
      onChange={handleChange}
      disabled={fixed}
    />
  );
}