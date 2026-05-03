/**
 * Optimized N-Queens Solver using Forward Checking
 * This approach maintains a 'domains' matrix to track available columns for each row.
 */

function solveForwardChecking(row, n, board, domains) {
  // Goal state: all rows filled
  if (row === n) return true;

  // Try each available column in the current row's domain
  for (let col = 0; col < n; col++) {
    if (domains[row][col]) {
      // Place queen
      board[row] = col;

      // Forward Checking: Create a copy of domains to prune for future rows
      let nextDomains = domains.map(r => [...r]);
      let possible = true;

      // Prune domains for all subsequent rows
      for (let nextRow = row + 1; nextRow < n; nextRow++) {
        // Remove same column
        nextDomains[nextRow][col] = false;

        // Remove diagonals
        let diff = nextRow - row;
        if (col - diff >= 0) nextDomains[nextRow][col - diff] = false;
        if (col + diff < n) nextDomains[nextRow][col + diff] = false;

        // Check if the future row still has any valid moves
        if (!nextDomains[nextRow].some(val => val === true)) {
          possible = false;
          break;
        }
      }

      // If forward checking confirms this path is still possible, recurse
      if (possible) {
        if (solveForwardChecking(row + 1, n, board, nextDomains)) {
          return true;
        }
      }

      // Backtrack
      board[row] = -1;
    }
  }

  return false;
}
