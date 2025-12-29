import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  const handlePlayClick = () => {
    navigate('/game')
  }

  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 'calc(var(--vh, 1vh) * 100)',
      padding: 'var(--spacing-lg)',
      textAlign: 'center' as const,
      gap: 'var(--spacing-lg)'
    },
    title: {
      fontSize: 'clamp(2rem, 8vw, 3.5rem)',
      fontWeight: 700,
      lineHeight: 1.2,
      color: 'var(--text-primary)',
      margin: 0,
      letterSpacing: '-0.02em'
    },
    description: {
      fontSize: 'clamp(1rem, 4vw, 1.25rem)',
      lineHeight: 1.6,
      color: 'var(--text-secondary)',
      maxWidth: '500px',
      margin: 0,
      padding: '0 var(--spacing-md)'
    },
    playButton: {
      fontSize: 'clamp(1.25rem, 5vw, 1.5rem)',
      fontWeight: 600,
      padding: 'var(--spacing-md) var(--spacing-xl)',
      minHeight: 'var(--touch-target-min)',
      cursor: 'pointer',
      border: '3px solid var(--border-color)',
      borderRadius: 'var(--radius-md)',
      backgroundColor: 'var(--accent-color)',
      color: '#ffffff',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      touchAction: 'manipulation' as const,
      WebkitTapHighlightColor: 'transparent'
    } as React.CSSProperties,
    emoji: {
      fontSize: 'clamp(3rem, 15vw, 5rem)',
      margin: 0,
      userSelect: 'none' as const
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.emoji}>🎯</div>
      <h1 style={styles.title}>
        Testimony Bingo
      </h1>
      <p style={styles.description}>
        Play bingo with testimony sayings! Mark off tiles as you hear them and try to get 5 in a row.
      </p>
      <button
        onClick={handlePlayClick}
        style={styles.playButton}
        aria-label="Start playing Testimony Bingo"
      >
        Let's Play!
      </button>
    </div>
  )
}

export default Home
