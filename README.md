# IAG Luggage Sorting Game

A browser-based drag-and-drop game where players sort luggage by airline on a moving conveyor belt.

## 🎮 How to Play

1. Open `index.html` in a web browser
2. Drag luggage from the conveyor belt to the correct airline container
3. Match the luggage tag (BA, AL, IB, VY) to the right drop zone
4. Earn +100 points for correct placements
5. Lose 1 life for incorrect placements
6. Game ends when you run out of lives (starts with 3)

## 🎯 Game Features

- **Dynamic Difficulty**: Belt speed increases by 10% every 10 seconds (capped at 3x speed)
- **Random Spawning**: Luggage appears at random intervals (0.5-2 seconds)
- **Capacity Limit**: Maximum 6 luggage items on belt simultaneously
- **Cross-Platform**: Works on desktop (drag & drop) and mobile (touch events)
- **Audio Feedback**: Sound effects for correct, wrong, and game over events

## 🛠 Technical Stack

- **HTML5**: Structure and drag-and-drop API
- **CSS3**: Animations (conveyor belt, shake effect, celebrations)
- **Vanilla JavaScript**: Game logic, touch events, scoring system

## 📁 Project Structure

```
IAG Game/
├── index.html          # Main game page
├── styles.css          # All styling and animations
├── game.js            # Game logic and mechanics
├── plan.md            # Development plan
├── README.md          # This file
├── assets/            # Visual assets
│   ├── ba-logo.svg           # British Airways logo
│   ├── aer-lingus-logo.svg   # Aer Lingus logo
│   ├── iberia-logo.svg       # Iberia logo
│   ├── vueling-logo.svg      # Vueling logo
│   └── luggage.svg           # Luggage sprite
└── sounds/            # Audio files
    ├── correct.mp3    # Success sound
    ├── wrong.mp3      # Error sound
    └── gameover.mp3   # Game over sound
```

## 🎨 Airlines

- **British Airways** (BA) - Blue/Red theme
- **Aer Lingus** (AL) - Green theme  
- **Iberia** (IB) - Red/Yellow theme
- **Vueling** (VY) - Yellow/Black theme

## 🔧 Setup & Running

1. No installation required - just open `index.html` in a modern browser
2. For best experience, use Chrome, Firefox, Safari, or Edge
3. Supports both desktop and mobile devices

## 📝 Game Mechanics

### Scoring
- Correct placement: **+100 points**
- Incorrect placement: **-1 life** (with shake animation)

### Speed Progression
- Base speed: 3 seconds per belt cycle
- Increases by 10% every 10 seconds
- Maximum speed: 3x original (1 second per cycle)

### Spawning
- Random intervals: 0.5 to 2 seconds
- Maximum luggage on screen: 6 items
- Auto-removal after traveling across belt

## 🎵 Sound Assets

The `sounds/` folder contains placeholder MP3 files. Replace them with actual sound effects for better experience:
- Download free sounds from freesound.org or zapsplat.com
- Or record/create your own audio files

## 🌐 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Mobile Controls

The game automatically detects touch devices and enables touch-based drag-and-drop with visual feedback.

## 🚀 Future Enhancements

Potential features to add:
- High score tracking with localStorage
- Difficulty levels (Easy/Normal/Hard)
- Combo multipliers for consecutive correct placements
- Bonus items or power-ups
- Leaderboard system
- More visual effects and animations

## 📄 License

Free to use and modify for educational and personal projects.

---

**Made with ❤️ for IAG**
