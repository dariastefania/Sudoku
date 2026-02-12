import React from 'react';
import Cell from './Cell';
import './style.css';

export default function SudokuBoard({ board, conflicts, onChange, isFixed }) {
  return (
    <table>
      <tbody>
        {board.map((rowArr, r) => (
          <tr
            key={r}
            className={(r + 1) % 3 === 0 && r !== 8 ? 'rBorder' : ''}
          >
            {rowArr.map((val, c) => (
              <td
                key={c}
                className={(c + 1) % 3 === 0 && c !== 8 ? 'cBorder' : ''}
              >
                <Cell
                  value={val}
                  conflict={conflicts[r][c]}
                  fixed={isFixed(r, c)}
                  row={r}
                  col={c}
                  onChange={onChange}
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}