// Game State
const gameState = {
    score: 0,
    lives: 3,
    baseSpeed: 3, // seconds for belt animation
    currentSpeed: 3,
    speedMultiplier: 1,
    maxSpeedMultiplier: 3,
    isGameOver: false,
    luggageOnBelt: 0,
    maxLuggage: 6,
    spawnIntervalId: null,
    speedIntervalId: null
};

// Airlines configuration
const airlines = [
    { id: 'british-airways', name: 'British Airways', abbr: 'BA' },
    { id: 'aer-lingus', name: 'Aer Lingus', abbr: 'AL' },
    { id: 'iberia', name: 'Iberia', abbr: 'IB' },
    { id: 'vueling', name: 'Vueling', abbr: 'VY' }
];

// DOM Elements
const scoreEl = document.getElementById('score');
const livesEl = document.getElementById('lives');
const conveyorBelt = document.getElementById('conveyorBelt');
const gameOverModal = document.getElementById('gameOverModal');
const finalScoreEl = document.getElementById('finalScore');
const restartBtn = document.getElementById('restartBtn');
const dropZones = document.querySelectorAll('.drop-zone');
const beltSurface = document.querySelector('.belt-surface');

// Audio Setup
let audioContext;
let audioInitialized = false;

// Simple audio using HTML5 Audio with better compatibility
const sounds = {
    correct: null,
    wrong: null,
    gameover: null
};

// Initialize audio system
function initAudio() {
    if (audioInitialized) return;
    
    try {
        // Create audio elements
        sounds.correct = new Audio('sounds/correct.mp3');
        sounds.wrong = new Audio('sounds/wrong.mp3');
        sounds.gameover = new Audio('sounds/gameover.mp3');
        
        // Set properties
        Object.values(sounds).forEach(sound => {
            if (sound) {
                sound.volume = 0.7;
                sound.preload = 'auto';
            }
        });
        
        audioInitialized = true;
        console.log('Audio initialized successfully');
    } catch (e) {
        console.error('Audio initialization failed:', e);
    }
}

// Initialize on first interaction
let interactionInitialized = false;
function handleFirstInteraction() {
    if (!interactionInitialized) {
        initAudio();
        interactionInitialized = true;
    }
}

document.addEventListener('click', handleFirstInteraction);
document.addEventListener('touchstart', handleFirstInteraction);
document.addEventListener('keydown', handleFirstInteraction);

// Initialize Game
function initGame() {
    gameState.score = 0;
    gameState.lives = 3;
    gameState.speedMultiplier = 1;
    gameState.currentSpeed = gameState.baseSpeed;
    gameState.isGameOver = false;
    gameState.luggageOnBelt = 0;
    
    updateUI();
    gameOverModal.classList.add('hidden');
    
    // Clear any existing luggage
    document.querySelectorAll('.luggage').forEach(luggage => luggage.remove());
    
    // Start spawning luggage
    startSpawning();
    
    // Start speed progression
    startSpeedProgression();
}

// Update UI
function updateUI() {
    scoreEl.textContent = gameState.score;
    livesEl.textContent = gameState.lives;
    
    // Update belt speed
    beltSurface.style.animationDuration = `${gameState.currentSpeed}s`;
}

// Create Luggage Element
function createLuggage() {
    if (gameState.luggageOnBelt >= gameState.maxLuggage || gameState.isGameOver) {
        return;
    }
    
    const luggage = document.createElement('div');
    luggage.className = 'luggage moving';
    luggage.draggable = true;
    
    // Random airline
    const airline = airlines[Math.floor(Math.random() * airlines.length)];
    luggage.dataset.airline = airline.id;
    
    // Luggage image
    const img = document.createElement('img');
    img.src = 'assets/luggage.svg';
    img.alt = 'Luggage';
    luggage.appendChild(img);
    
    // Airline tag
    const tag = document.createElement('div');
    tag.className = `luggage-tag ${airline.id}`;
    tag.textContent = airline.abbr;
    luggage.appendChild(tag);
    
    // Center vertically on belt (belt is at 30% top, 150px height)
    // Position luggage in the middle of the belt
    const beltTopPercent = 30;
    const beltHeightPx = 150;
    const luggageHeightPx = 160;
    
    // Calculate centered position - move significantly higher
    luggage.style.top = `calc(${beltTopPercent}% + ${(beltHeightPx - luggageHeightPx) / 2 - 30}px)`;
    luggage.style.left = '-200px'; // Start off-screen left
    
    // Calculate animation duration based on current speed
    const travelTime = gameState.currentSpeed * 4; // Adjust multiplier for desired travel time
    luggage.style.animationDuration = `${travelTime}s`;
    
    // Mark as not sorted
    luggage.dataset.sorted = 'false';
    
    // Add event listeners
    setupDragAndDrop(luggage);
    
    conveyorBelt.appendChild(luggage);
    gameState.luggageOnBelt++;
    
    // Auto-remove after traveling across belt - penalize if not sorted
    setTimeout(() => {
        if (luggage.parentElement && luggage.dataset.sorted === 'false') {
            // Missed luggage - lose a life
            gameState.lives--;
            updateUI();
            playSound('wrong');
            
            luggage.remove();
            gameState.luggageOnBelt--;
            
            // Check game over
            if (gameState.lives <= 0) {
                endGame();
            }
        } else if (luggage.parentElement) {
            luggage.remove();
            gameState.luggageOnBelt--;
        }
    }, travelTime * 1000 + 1000);
}

// Drag and Drop for Desktop
function setupDragAndDrop(luggage) {
    let touchIdentifier = null;
    let currentDropZone = null;
    
    // Desktop Drag Events
    luggage.addEventListener('dragstart', (e) => {
        luggage.classList.add('dragging');
        luggage.style.animationPlayState = 'paused';
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', luggage.dataset.airline);
    });
    
    luggage.addEventListener('dragend', () => {
        luggage.classList.remove('dragging');
        luggage.style.animationPlayState = 'running';
    });
    
    // Touch Events for Mobile
    luggage.addEventListener('touchstart', (e) => {
        e.preventDefault();
        touchIdentifier = e.changedTouches[0].identifier;
        luggage.classList.add('dragging');
        
        // Pause animation and store current position
        const computedStyle = window.getComputedStyle(luggage);
        const currentLeft = computedStyle.left;
        const currentTop = computedStyle.top;
        
        luggage.style.animationPlayState = 'paused';
        luggage.dataset.pausedLeft = currentLeft;
        luggage.dataset.pausedTop = currentTop;
    });
    
    luggage.addEventListener('touchmove', (e) => {
        e.preventDefault();
        const touch = Array.from(e.changedTouches).find(t => t.identifier === touchIdentifier);
        if (!touch) return;
        
        // Move luggage with touch
        luggage.style.position = 'fixed';
        luggage.style.left = `${touch.clientX - 80}px`;
        luggage.style.top = `${touch.clientY - 80}px`;
        luggage.style.zIndex = '1000';
        
        // Check if over drop zone
        const elementBelow = document.elementFromPoint(touch.clientX, touch.clientY);
        const dropZone = elementBelow?.closest('.drop-zone');
        
        if (dropZone !== currentDropZone) {
            currentDropZone?.classList.remove('drag-over');
            currentDropZone = dropZone;
            currentDropZone?.classList.add('drag-over');
        }
    });
    
    luggage.addEventListener('touchend', (e) => {
        e.preventDefault();
        const touch = Array.from(e.changedTouches).find(t => t.identifier === touchIdentifier);
        if (!touch) return;
        
        luggage.classList.remove('dragging');
        currentDropZone?.classList.remove('drag-over');
        
        if (currentDropZone) {
            checkDrop(luggage, currentDropZone);
        } else {
            // Reset position and resume animation
            luggage.style.position = 'absolute';
            luggage.style.left = luggage.dataset.pausedLeft;
            luggage.style.top = luggage.dataset.pausedTop;
            luggage.style.animationPlayState = 'running';
        }
        
        currentDropZone = null;
        touchIdentifier = null;
    });
}

// Drop Zone Events
dropZones.forEach(zone => {
    zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('drag-over');
    });
    
    zone.addEventListener('dragleave', () => {
        zone.classList.remove('drag-over');
    });
    
    zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('drag-over');
        
        const draggedLuggage = document.querySelector('.luggage.dragging');
        if (draggedLuggage) {
            checkDrop(draggedLuggage, zone);
        }
    });
});

// Check if drop is correct
function checkDrop(luggage, dropZone) {
    const luggageAirline = luggage.dataset.airline;
    const zoneAirline = dropZone.dataset.airline;
    
    if (luggageAirline === zoneAirline) {
        // Correct!
        handleCorrectDrop(luggage, dropZone);
    } else {
        // Wrong!
        handleWrongDrop(luggage);
    }
}

// Handle Correct Drop
function handleCorrectDrop(luggage, dropZone) {
    // Mark as sorted
    luggage.dataset.sorted = 'true';
    
    gameState.score += 100;
    updateUI();
    
    // Play sound
    playSound('correct');
    
    // Celebration animation
    dropZone.classList.add('correct');
    setTimeout(() => dropZone.classList.remove('correct'), 500);
    
    // Remove luggage
    luggage.remove();
    gameState.luggageOnBelt--;
}

// Handle Wrong Drop
function handleWrongDrop(luggage) {
    gameState.lives--;
    updateUI();
    
    // Play sound
    playSound('wrong');
    
    // Shake animation
    luggage.classList.add('error');
    setTimeout(() => {
        luggage.classList.remove('error');
        
        // Reset position for mobile
        if (luggage.dataset.originalLeft) {
            luggage.style.position = 'absolute';
            luggage.style.left = luggage.dataset.originalLeft;
            luggage.style.top = luggage.dataset.originalTop;
        }
    }, 500);
    
    // Check game over
    if (gameState.lives <= 0) {
        endGame();
    }
}

// Play Sound
function playSound(soundName) {
    if (!audioInitialized || !sounds[soundName]) {
        console.log('Audio not ready or sound not found:', soundName);
        return;
    }
    
    try {
        const sound = sounds[soundName];
        sound.currentTime = 0;
        const playPromise = sound.play();
        
        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    console.log(`Playing ${soundName} sound`);
                })
                .catch(error => {
                    console.log(`Audio play prevented for ${soundName}:`, error.message);
                });
        }
    } catch (e) {
        console.error('Audio playback error:', e);
    }
}

// Start Spawning Luggage
function startSpawning() {
    if (gameState.spawnIntervalId) {
        clearInterval(gameState.spawnIntervalId);
    }
    
    const spawn = () => {
        if (!gameState.isGameOver) {
            createLuggage();
            
            // Random interval between 1 and 4 seconds (reduced frequency)
            const nextSpawn = 1000 + Math.random() * 3000;
            gameState.spawnIntervalId = setTimeout(spawn, nextSpawn);
        }
    };
    
    spawn();
}

// Start Speed Progression
function startSpeedProgression() {
    if (gameState.speedIntervalId) {
        clearInterval(gameState.speedIntervalId);
    }
    
    gameState.speedIntervalId = setInterval(() => {
        if (!gameState.isGameOver && gameState.speedMultiplier < gameState.maxSpeedMultiplier) {
            // Increase by 10% every 10 seconds
            gameState.speedMultiplier += 0.1;
            
            // Cap at 3x
            if (gameState.speedMultiplier > gameState.maxSpeedMultiplier) {
                gameState.speedMultiplier = gameState.maxSpeedMultiplier;
            }
            
            // Update speed (faster = lower duration)
            gameState.currentSpeed = gameState.baseSpeed / gameState.speedMultiplier;
            updateUI();
        }
    }, 10000); // Every 10 seconds
}

// End Game
function endGame() {
    gameState.isGameOver = true;
    
    // Clear intervals
    if (gameState.spawnIntervalId) {
        clearTimeout(gameState.spawnIntervalId);
    }
    if (gameState.speedIntervalId) {
        clearInterval(gameState.speedIntervalId);
    }
    
    // Play game over sound
    playSound('gameover');
    
    // Show modal
    finalScoreEl.textContent = gameState.score;
    gameOverModal.classList.remove('hidden');
}

// Restart Game
restartBtn.addEventListener('click', () => {
    initGame();
});

// Start game on load
window.addEventListener('load', () => {
    initGame();
});
