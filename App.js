import React, { useState, useEffect } from 'react';
import SudokuBoard from './SudokuBoard';
import './style.css';

const initialBoard = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9],
];

function App() {
  const [board, setBoard] = useState(initialBoard.map(r => [...r]));
  const [conflicts, setConflicts] = useState(
    Array(9).fill(null).map(() => Array(9).fill(false))
  );

  const isFixed = (r, c) => initialBoard[r][c] !== 0;

  const handleChange = (val, r, c) => {
    const b2 = board.map(row => [...row]);
    b2[r][c] = val;
    setBoard(b2);
  };

  const reset = () => setBoard(initialBoard.map(r => [...r]));

  useEffect(() => {
    const conf = Array(9).fill(null).map(() => Array(9).fill(false));
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const v = board[r][c];
        if (v === 0) continue;
        for (let i = 0; i < 9; i++) {
          if (i !== c && board[r][i] === v) conf[r][c] = conf[r][i] = true;
          if (i !== r && board[i][c] === v) conf[r][c] = conf[i][c] = true;
        }
        const sr = 3 * Math.floor(r / 3), sc = 3 * Math.floor(c / 3);
        for (let dr = 0; dr < 3; dr++) {
          for (let dc = 0; dc < 3; dc++) {
            const rr = sr + dr, cc = sc + dc;
            if ((rr !== r || cc !== c) && board[rr][cc] === v) {
              conf[r][c] = conf[rr][cc] = true;
            }
          }
        }
      }
    }
    setConflicts(conf);
  }, [board]);

  const check = () => {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] === 0 || conflicts[r][c]) {
          alert('Puzzle incomplet sau conflict!');
          return;
        }
      }
    }
    alert('Felicitări, Sudoku complet și corect!');
  };

  return (
    <div className="app">
      <h1>Sudoku</h1>
      <SudokuBoard
        board={board}
        conflicts={conflicts}
        onChange={handleChange}
        isFixed={isFixed}
      />
      <button className="button" onClick={check}>Check</button>
      <button className="button" onClick={reset}>Reset</button>
    </div>
  );
}

export default App;