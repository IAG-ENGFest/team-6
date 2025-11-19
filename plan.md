# Plan: IAG Luggage Sorting Web Game

Build a browser-based drag-and-drop luggage sorting game with a conveyor belt animation, four airline containers (British Airways, Aer Lingus, Iberia, Vueling), scoring system, lives counter, difficulty progression, and sound effects.

## Steps

1. **Create HTML structure** in `index.html` with game container, conveyor belt element, four airline drop zones (BA, Aer Lingus, Iberia, Vueling), score/lives display, and game over modal with restart button

2. **Style the game** in `styles.css` with conveyor belt CSS `@keyframes` animation, positioned airline containers around belt, luggage elements with airline tag overlays, shake animation for errors, and responsive mobile layout

3. **Implement drag-and-drop** in `game.js` using HTML5 Drag and Drop API for desktop and native touch events (touchstart, touchmove, touchend) for mobile with visual drag feedback

4. **Build game logic** in `game.js` with random luggage spawning (0.5-2s intervals, max 6 on belt), collision/drop zone detection, scoring (+100 correct with celebration, -1 life with shake animation on incorrect), linear speed increase (+10% every 10s, capped at 3x), and game over at 0 lives

5. **Add audio system** by including sound files (`correct.mp3`, `wrong.mp3`, `gameover.mp3`) in `sounds/` folder and implementing playback via Audio API on respective game events

6. **Source and integrate assets** including airline logos (BA, Aer Lingus, Iberia, Vueling) and luggage images in `assets/` folder using PNG or SVG format

## Game Specifications

### Mechanics
- **Luggage Spawn Rate**: Random intervals between 0.5-2 seconds
- **Maximum Luggage on Belt**: 6 items simultaneously
- **Speed Progression**: Linear increase of +10% every 10 seconds, capped at 3x original speed
- **Drag & Drop**: HTML5 API for desktop, native touch events for mobile

### Scoring System
- **Correct Placement**: +100 points (play celebration sound)
- **Incorrect Placement**: -1 life (play error sound + shake animation)
- **Starting Lives**: 3
- **Game Over**: When lives reach 0 (play game over sound)

### Airlines
- British Airways
- Aer Lingus
- Iberia
- Vueling

### UI Elements
- Score counter (top-left)
- Lives counter (top-right)
- Game Over screen with final score and restart button

## Further Considerations

1. **Game restart**: Should restart button reset score to 0 and lives to 3, or offer difficulty selection (Easy/Normal/Hard)? *Recommend simple reset for MVP.*

2. **High score tracking**: Implement localStorage to save and display best score across sessions? *Recommend adding this feature for replay value.*
