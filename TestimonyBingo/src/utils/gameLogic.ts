export type WinningLine = {
  type: 'row' | 'column' | 'diagonal';
  index: number;
  positions: number[];
};

// Check if there's a winning line on the board
// Returns the winning line info if found, null otherwise
export function checkWin(markedTiles: boolean[]): WinningLine | null {
  // Check rows
  for (let row = 0; row < 5; row++) {
    const positions = [row * 5, row * 5 + 1, row * 5 + 2, row * 5 + 3, row * 5 + 4];
    if (positions.every(pos => markedTiles[pos])) {
      return { type: 'row', index: row, positions };
    }
  }

  // Check columns
  for (let col = 0; col < 5; col++) {
    const positions = [col, col + 5, col + 10, col + 15, col + 20];
    if (positions.every(pos => markedTiles[pos])) {
      return { type: 'column', index: col, positions };
    }
  }

  // Check diagonal (top-left to bottom-right)
  const diag1Positions = [0, 6, 12, 18, 24];
  if (diag1Positions.every(pos => markedTiles[pos])) {
    return { type: 'diagonal', index: 0, positions: diag1Positions };
  }

  // Check diagonal (top-right to bottom-left)
  const diag2Positions = [4, 8, 12, 16, 20];
  if (diag2Positions.every(pos => markedTiles[pos])) {
    return { type: 'diagonal', index: 1, positions: diag2Positions };
  }

  return null;
}

// Generate emoji grid for sharing (NYT Wordle-style)
export function generateShareGrid(markedTiles: boolean[], winningLine: WinningLine): string {
  const grid: string[] = [];

  for (let row = 0; row < 5; row++) {
    let rowStr = '';
    for (let col = 0; col < 5; col++) {
      const index = row * 5 + col;
      const isWinningTile = winningLine.positions.includes(index);
      const isMarked = markedTiles[index];

      if (isWinningTile) {
        rowStr += '🟩'; // Winning tile
      } else if (isMarked) {
        rowStr += '🟦'; // Marked but not winning
      } else {
        rowStr += '⬜'; // Unmarked
      }
    }
    grid.push(rowStr);
  }

  return grid.join('\n');
}
