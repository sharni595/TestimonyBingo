import { useNavigate } from 'react-router-dom'
import { generateShareGrid, WinningLine } from '../utils/gameLogic'

interface WinModalProps {
  markedTiles: boolean[]
  winningLine: WinningLine
  onNewGame: () => void
}

function WinModal({ markedTiles, winningLine, onNewGame }: WinModalProps) {
  const navigate = useNavigate()

  const handleShare = async () => {
    const emojiGrid = generateShareGrid(markedTiles, winningLine)
    const shareText = `I just got bingo in Testimony Bingo!\n\n${emojiGrid}\n\nPlay at: ${window.location.origin}`

    // Check if Web Share API is available
    if (navigator.share) {
      try {
        await navigator.share({
          text: shareText
        })
      } catch (err) {
        console.log('Share cancelled or failed:', err)
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(shareText)
        alert('Results copied to clipboard!')
      } catch (err) {
        console.error('Failed to copy:', err)
        alert('Could not copy results. Please try again.')
      }
    }
  }

  const handleNewGame = () => {
    onNewGame()
  }

  const handleGoHome = () => {
    navigate('/')
  }

  const styles = {
    overlay: {
      position: 'fixed' as const,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.75)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: 'var(--spacing-md)',
      // Safe area support
      paddingTop: 'max(var(--spacing-md), var(--safe-area-inset-top))',
      paddingBottom: 'max(var(--spacing-md), var(--safe-area-inset-bottom))',
      // Prevent scroll on background
      overflow: 'hidden'
    },
    modal: {
      backgroundColor: 'var(--primary-bg)',
      padding: 'clamp(var(--spacing-lg), 6vw, var(--spacing-xl))',
      borderRadius: 'var(--radius-lg)',
      maxWidth: '500px',
      width: '100%',
      textAlign: 'center' as const,
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
      // Enable scrolling if content is too tall
      maxHeight: 'calc(var(--vh, 1vh) * 90)',
      overflowY: 'auto' as const
    } as React.CSSProperties,
    title: {
      fontSize: 'clamp(2rem, 8vw, 2.5rem)',
      fontWeight: 700,
      marginBottom: 'var(--spacing-md)',
      lineHeight: 1.2,
      color: 'var(--text-primary)'
    },
    message: {
      fontSize: 'clamp(1rem, 4vw, 1.25rem)',
      marginBottom: 'var(--spacing-lg)',
      color: 'var(--text-secondary)',
      lineHeight: 1.5
    },
    buttonContainer: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: 'var(--spacing-sm)'
    },
    button: (isPrimary: boolean) => ({
      fontSize: 'clamp(1rem, 4vw, 1.1rem)',
      fontWeight: 600,
      padding: 'var(--spacing-md) var(--spacing-lg)',
      minHeight: 'var(--touch-target-min)',
      cursor: 'pointer',
      border: `2px solid ${isPrimary ? 'var(--border-color)' : '#999999'}`,
      borderRadius: 'var(--radius-md)',
      backgroundColor: isPrimary ? 'var(--accent-color)' : 'var(--secondary-bg)',
      color: isPrimary ? '#ffffff' : 'var(--text-primary)',
      transition: 'transform 0.15s ease, box-shadow 0.15s ease',
      boxShadow: isPrimary
        ? '0 4px 6px rgba(0, 0, 0, 0.1)'
        : '0 2px 4px rgba(0, 0, 0, 0.05)',
      touchAction: 'manipulation' as const,
      WebkitTapHighlightColor: 'transparent'
    } as React.CSSProperties)
  }

  return (
    <div
      style={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="win-modal-title"
    >
      <div style={styles.modal}>
        <h2 id="win-modal-title" style={styles.title}>
          🎉 BINGO! 🎉
        </h2>
        <p style={styles.message}>
          Congratulations! You got a {winningLine.type}!
        </p>
        <div style={styles.buttonContainer}>
          <button
            onClick={handleShare}
            style={styles.button(true)}
            aria-label="Share your results"
          >
            Share Results
          </button>
          <button
            onClick={handleNewGame}
            style={styles.button(true)}
            aria-label="Start a new game"
          >
            New Game
          </button>
          <button
            onClick={handleGoHome}
            style={styles.button(false)}
            aria-label="Go back to home page"
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  )
}

export default WinModal
