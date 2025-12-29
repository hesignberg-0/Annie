
// --- DATA & CONFIGURATION ---
const playIconSVG = `
  <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd" />
  </svg>`;
const pauseIconSVG = `
  <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
    <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 00-1 1v2a1 1 0 102 0V9a1 1 0 00-1-1zm6 0a1 1 0 00-1 1v2a1 1 0 102 0V9a1 1 0 00-1-1z" clip-rule="evenodd" />
  </svg>`;

// --- STATE ---
let isPlaying = false;

// --- FUNCTIONS ---
function handlePlayPauseClick() {
  const audio = document.getElementById('music-player-audio');
  const playPauseButton = document.getElementById('play-pause-button');

  if (!audio || !playPauseButton) return;

  if (isPlaying) {
    audio.pause();
    playPauseButton.innerHTML = playIconSVG;
    playPauseButton.setAttribute('aria-label', 'Play music');
  } else {
    audio.play().catch(error => console.error("Audio play failed. User interaction might be required.", error));
    playPauseButton.innerHTML = pauseIconSVG;
    playPauseButton.setAttribute('aria-label', 'Pause music');
  }
  isPlaying = !isPlaying;
}

function createBackgroundElements() {
  const backgroundContainer = document.getElementById('background-animations');
  if (!backgroundContainer) return;

  const petNames = ["bachhu", "dallu", "sweetu", "darling", "babay", "bubu", "thuski"];
  const colors = ["text-pink-400", "text-rose-400", "text-red-400", "text-purple-400", "text-fuchsia-400"];

  // Pet Name Rain
  for (let i = 0; i < 15; i++) {
      const el = document.createElement('div');
      const petName = petNames[Math.floor(Math.random() * petNames.length)];
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      el.className = `absolute font-cursive ${color}`;
      el.style.left = `${Math.random() * 100}%`;
      el.style.fontSize = `${Math.random() * 15 + 15}px`;
      el.style.animation = `rain ${Math.random() * 9 + 9}s linear infinite`;
      el.style.animationDelay = `${Math.random() * 18}s`;
      el.textContent = petName;
      backgroundContainer.appendChild(el);
  }

  // Heart Rain
  for (let i = 0; i < 15; i++) {
      const el = document.createElement('div');
      el.className = 'absolute text-pink-400';
      el.style.left = `${Math.random() * 100}%`;
      el.style.fontSize = `${Math.random() * 15 + 10}px`;
      el.style.animation = `rain ${Math.random() * 8 + 8}s linear infinite`;
      el.style.animationDelay = `${Math.random() * 16}s`;
      el.innerHTML = '❤️';
      backgroundContainer.appendChild(el);
  }

  // Sparkles
  for (let i = 0; i < 20; i++) {
      const el = document.createElement('div');
      el.className = 'absolute rounded-full bg-pink-300';
      el.style.left = `${Math.random() * 100}%`;
      el.style.top = `${Math.random() * 100}%`;
      el.style.width = `${Math.random() * 3}px`;
      el.style.height = `${Math.random() * 3}px`;
      el.style.animation = `float ${Math.random() * 10 + 10}s linear infinite`;
      el.style.animationDelay = `${Math.random() * -20}s`;
      backgroundContainer.appendChild(el);
  }
}

// --- INITIALIZATION ---
// Since the script has `defer`, it runs after the document is parsed.
function initializeApp() {
    const playPauseButton = document.getElementById('play-pause-button');

    if (playPauseButton) {
        playPauseButton.addEventListener('click', handlePlayPauseClick);
    }

    createBackgroundElements();
}

initializeApp();
