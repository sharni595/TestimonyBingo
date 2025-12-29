interface BingoCardProps {
  tiles: string[]
  markedTiles: boolean[]
  onTileClick: (index: number) => void
  winningPositions: number[]
}

function BingoCard({ tiles, markedTiles, onTileClick, winningPositions }: BingoCardProps) {
  const styles = {
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 1fr)',
      gap: 'clamp(4px, 1.5vw, 8px)',
      maxWidth: '600px',
      width: '100%',
      margin: '0 auto',
      // Ensure grid fits on screen with padding
      padding: '0 var(--spacing-xs)'
    },
    tile: (isMarked: boolean, isFree: boolean, isWinning: boolean) => ({
      aspectRatio: '1',
      padding: 'clamp(4px, 2vw, 8px)',
      fontSize: 'clamp(0.65rem, 2.2vw, 0.85rem)',
      fontWeight: isMarked ? 600 : 500,
      lineHeight: 1.2,
      cursor: isFree ? 'default' : 'pointer',
      border: `2px solid ${isWinning ? '#22c55e' : 'var(--border-color)'}`,
      borderRadius: 'var(--radius-sm)',
      backgroundColor: isWinning
        ? 'var(--winning-tile)'
        : isMarked
          ? 'var(--marked-tile)'
          : 'var(--primary-bg)',
      color: isMarked ? '#ffffff' : 'var(--text-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center' as const,
      wordWrap: 'break-word' as const,
      transition: 'all 0.15s ease',
      // Mobile touch optimizations
      touchAction: 'manipulation' as const,
      WebkitTapHighlightColor: 'transparent',
      userSelect: 'none' as const,
      // Improve text rendering on small tiles
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      // Minimum touch target
      minHeight: '48px',
      minWidth: '48px',
      // Add subtle shadow for depth
      boxShadow: isMarked
        ? '0 2px 4px rgba(0, 0, 0, 0.2)'
        : '0 1px 2px rgba(0, 0, 0, 0.1)',
      // Scale animation on active
      transform: isWinning ? 'scale(1.05)' : 'scale(1)',
      // Free space styling
      opacity: isFree ? 0.8 : 1
    } as React.CSSProperties)
  }

  return (
    <div
      style={styles.grid}
      role="grid"
      aria-label="Bingo card with 5x5 grid of tiles"
    >
      {tiles.map((tile, index) => {
        const isMarked = markedTiles[index]
        const isFree = tile === 'FREE'
        const isWinning = winningPositions.includes(index)

        return (
          <button
            key={index}
            onClick={() => !isFree && onTileClick(index)}
            disabled={isFree}
            style={styles.tile(isMarked, isFree, isWinning)}
            aria-label={`${tile}${isMarked ? ', marked' : ', unmarked'}${isFree ? ', free space' : ''}`}
            aria-pressed={isMarked}
            role="gridcell"
          >
            {tile}
          </button>
        )
      })}
    </div>
  )
}

export default BingoCard
