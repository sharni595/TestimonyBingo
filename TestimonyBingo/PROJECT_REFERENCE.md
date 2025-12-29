# Testimony Bingo - Project Reference

## Project Overview
A Progressive Web App (PWA) bingo game that allows users to play bingo with custom testimony-related sayings.

## Tech Stack
- **Frontend**: Vite + React + TypeScript
- **Styling**: Tailwind CSS
- **PWA**: vite-plugin-pwa
- **Containerization**: Docker (nginx for serving static files)

## MVP Features

### 1. Home Screen
- Landing page with branding
- "Let's Play" button that navigates to the bingo card

### 2. Bingo Card
- Randomly generated each time from a dictionary of sayings
- **Size**: 5x5 grid (25 tiles)
- **Free Space**: YES - center tile is a free space (always marked)
- Each cell contains a saying from the provided dictionary
- **Uniqueness**: Each saying can only appear once per card (no duplicates)
- Users can click/tap cells to mark them
- Users cannot reset/regenerate card mid-game unless they navigate away (with confirmation)

### 3. Win Condition
- **Pattern**: One complete line of 5 marked tiles (including free space if applicable)
  - Horizontal (any row)
  - Vertical (any column)
  - Diagonal (top-left to bottom-right OR top-right to bottom-left)
- **UI Celebration**:
  - Modal popup with:
    - Win message
    - Option to share results with friends
  - Confetti animation that plays for a few seconds, then fades away
  - After celebration, user can share or start a new game

### 4. Sharing Feature
- Share results with friends via text message
- Uses Web Share API (native mobile sharing)
- **Share content**:
  - Simple message: "I just got bingo in Testimony Bingo!"
  - Grid of square emojis showing their winning pattern (NYT Wordle-style)
    - Example: ⬜⬜🟩⬜⬜ (marked vs unmarked tiles, with winning line highlighted)
  - Link to the game

### 5. PWA Requirements
- Installable on mobile devices
- Works offline
- App icon and splash screen
- Manifest file

## Dictionary of Sayings
- **Total Count**: Approximately 35 sayings
- **Management**: Admin-only (user cannot add custom sayings)
- **Status**: TO BE PROVIDED BY USER (will use placeholder data for development)
- Each saying must be unique on a single card
- Sayings can be reused across different game sessions

## Design & Styling
- **Color Scheme**: Bright, fun, complementary block colors
  - Starting point: Pink & Red, Purple & Blue
  - Final design will be refined with design agent later
- **Theme**: Playful and engaging
- **UI/UX**: Mobile-first, touch-friendly interactions

## User Flow & Navigation

### Starting a Game
1. User lands on home screen
2. Clicks "Let's Play" button
3. New 5x5 bingo card is generated with random sayings
4. Center tile is pre-marked as FREE space

### During Game
- User taps tiles to mark them
- No reset option available mid-game
- If user tries to navigate away: "This will wipe your progress, are you sure?" confirmation
  - Yes → Progress lost, return to home screen
  - No → Stay on current game

### Winning
1. User completes a line (horizontal, vertical, or diagonal)
2. Confetti animation plays
3. Modal popup appears with:
   - Congratulations message
   - Share button
4. Confetti fades after a few seconds
5. User can share or start new game

## Technical Implementation Notes

### Core Functionality
- **Random Card Generation**:
  - Shuffle algorithm to select 24 unique sayings from pool of 35
  - Center tile (position 12 in 0-indexed array) is always FREE
- **Win Detection**:
  - Check all 12 possible winning combinations (5 rows + 5 columns + 2 diagonals)
  - Trigger on first detected win
- **State Management**:
  - React state for current game board
  - LocalStorage for persistence (if user refreshes mid-game)
- **Share Functionality**:
  - Web Share API with fallback for desktop
  - Generate emoji grid representation of board state
  - Highlight winning pattern in emoji grid

### Libraries Needed
- `react-confetti` or `canvas-confetti` for celebration effect
- `react-router-dom` for navigation
- `vite-plugin-pwa` for PWA capabilities
- Tailwind CSS for styling

### PWA Configuration
- Service worker for offline functionality
- Manifest file with app icons
- Install prompt for mobile devices
- Cache strategy for static assets

## Future Enhancements (Post-MVP)
- Multiple dictionaries/themes
- Multiplayer mode
- Leaderboards
- Custom card creation by users
- Sound effects
- Statistics tracking (games played, win rate, etc.)
- Dark mode option
- Accessibility improvements (screen reader support, keyboard navigation)

## Development Status
- [x] Requirements gathered
- [ ] Project initialized
- [ ] Docker configuration
- [ ] PWA setup
- [ ] Home screen
- [ ] Bingo card component
- [ ] Win detection logic
- [ ] Celebration modal
- [ ] Share functionality
- [ ] Navigation & routing
- [ ] Styling & design
- [ ] Testing
- [ ] Deployment
