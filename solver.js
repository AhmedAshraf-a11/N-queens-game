function isSafe(board, row, col, n) {
  for (let i = 0; i < n; i++) {
    if (board[i] === col) return false;

    if (board[i] !== -1 && Math.abs(i - row) === Math.abs(board[i] - col))
      return false;
  }

  return true;
}

function solveStep(board, row, n, steps) {
  if (row === n) {
    steps.push([...board]);

    return true;
  }

  for (let col = 0; col < n; col++) {
    steps.push([...board]);

    if (isSafe(board, row, col, n)) {
      board[row] = col;

      steps.push([...board]);

      if (solveStep(board, row + 1, n, steps)) return true;

      board[row] = -1;

      steps.push([...board]);
    }
  }

  return false;
}

function solveInstant(board, row, n) {
  if (row === n) return true;

  for (let col = 0; col < n; col++) {
    if (isSafe(board, row, col, n)) {
      board[row] = col;

      if (solveInstant(board, row + 1, n)) return true;

      board[row] = -1;
    }
  }

  return false;
}
