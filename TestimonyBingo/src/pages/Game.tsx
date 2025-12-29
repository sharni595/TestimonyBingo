import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import confetti from 'canvas-confetti'
import BingoCard from '../components/BingoCard'
import WinModal from '../components/WinModal'
import { generateBingoCard } from '../data/sayings'
import { checkWin, WinningLine } from '../utils/gameLogic'

function Game() {
  const navigate = useNavigate()
  const [tiles, setTiles] = useState<string[]>([])
  const [markedTiles, setMarkedTiles] = useState<boolean[]>(Array(25).fill(false))
  const [winningLine, setWinningLine] = useState<WinningLine | null>(null)
  const [showModal, setShowModal] = useState(false)

  // Initialize game on mount
  useEffect(() => {
    startNewGame()
  }, [])

  // Check for win whenever marked tiles change
  useEffect(() => {
    if (markedTiles.some(m => m)) {
      const win = checkWin(markedTiles)
      if (win && !winningLine) {
        setWinningLine(win)
        triggerConfetti()
        setTimeout(() => {
          setShowModal(true)
        }, 1000) // Show modal after confetti starts
      }
    }
  }, [markedTiles, winningLine])

  const startNewGame = () => {
    const newTiles = generateBingoCard()
    setTiles(newTiles)
    const newMarkedTiles = Array(25).fill(false)
    // Pre-mark the FREE space (center tile at index 12)
    newMarkedTiles[12] = true
    setMarkedTiles(newMarkedTiles)
    setWinningLine(null)
    setShowModal(false)
  }

  const handleTileClick = (index: number) => {
    if (winningLine) return // Don't allow clicks after winning

    const newMarkedTiles = [...markedTiles]
    newMarkedTiles[index] = !newMarkedTiles[index]
    setMarkedTiles(newMarkedTiles)
  }

  const triggerConfetti = () => {
    const duration = 3000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff0000', '#ff69b4', '#9370db', '#4169e1']
      })
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff0000', '#ff69b4', '#9370db', '#4169e1']
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }

    frame()
  }

  const handleGoBack = () => {
    if (!winningLine && markedTiles.some((marked, idx) => marked && idx !== 12)) {
      const confirmed = window.confirm(
        'This will wipe your progress. Are you sure?'
      )
      if (!confirmed) return
    }
    navigate('/')
  }

  const styles = {
    container: {
      minHeight: 'calc(var(--vh, 1vh) * 100)',
      padding: 'var(--spacing-md)',
      paddingBottom: 'max(var(--spacing-md), var(--safe-area-inset-bottom))',
      display: 'flex',
      flexDirection: 'column' as const,
      gap: 'var(--spacing-md)'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      maxWidth: '600px',
      width: '100%',
      margin: '0 auto',
      gap: 'var(--spacing-sm)'
    },
    backButton: {
      padding: 'var(--spacing-sm) var(--spacing-md)',
      minHeight: 'var(--touch-target-min)',
      cursor: 'pointer',
      border: '2px solid var(--border-color)',
      borderRadius: 'var(--radius-sm)',
      backgroundColor: 'var(--primary-bg)',
      fontSize: 'clamp(0.875rem, 3.5vw, 1rem)',
      fontWeight: 500,
      touchAction: 'manipulation' as const,
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--spacing-xs)',
      whiteSpace: 'nowrap' as const
    } as React.CSSProperties,
    title: {
      fontSize: 'clamp(1rem, 4.5vw, 1.5rem)',
      fontWeight: 600,
      margin: 0,
      color: 'var(--text-primary)',
      textAlign: 'center' as const,
      flex: 1
    },
    spacer: {
      width: '44px',
      minWidth: '44px'
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button
          onClick={handleGoBack}
          style={styles.backButton}
          aria-label="Go back to home"
        >
          <span aria-hidden="true">←</span>
          <span>Back</span>
        </button>
        <h2 style={styles.title}>Testimony Bingo</h2>
        <div style={styles.spacer} aria-hidden="true" />
      </div>

      <BingoCard
        tiles={tiles}
        markedTiles={markedTiles}
        onTileClick={handleTileClick}
        winningPositions={winningLine?.positions || []}
      />

      {showModal && winningLine && (
        <WinModal
          markedTiles={markedTiles}
          winningLine={winningLine}
          onNewGame={startNewGame}
        />
      )}
    </div>
  )
}

export default Game
