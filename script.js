// Get audio player elements
const musicPlayer = document.getElementById("audio");
const playButton = document.getElementById("playPause");
const muteButton = document.getElementById("mute");
const volumeControl = document.getElementById("volume");
const timeDisplay = document.getElementById("currentTime");
const totalTimeDisplay = document.getElementById("duration");
const skipForwardButton = document.getElementById("forward");
const skipBackButton = document.getElementById("backward");

// Flag to track if audio is ready
let isAudioLoaded = false;

// Toggle play and pause
playButton.addEventListener("click", () => {
  if (musicPlayer.paused) {
    musicPlayer.play();
    playButton.textContent = "Pause";
  } else {
    musicPlayer.pause();
    playButton.textContent = "Play";
  }
});

// Handle volume changes
volumeControl.addEventListener("input", () => {
  musicPlayer.volume = volumeControl.value;
});

// Mute functionality
muteButton.addEventListener("click", () => {
  musicPlayer.muted = !musicPlayer.muted;
  muteButton.textContent = musicPlayer.muted ? "Unmute" : "Mute";
});

// Skip forward 5 seconds
skipForwardButton.addEventListener("click", () => {
  musicPlayer.currentTime += 5;
});

// Skip back 5 seconds
skipBackButton.addEventListener("click", () => {
  musicPlayer.currentTime -= 5;
});

// Helper function to convert seconds to MM:SS format
function convertToTimeFormat(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${mins}:${secs}`;
}

// When audio metadata is loaded
musicPlayer.addEventListener("loadedmetadata", () => {
  if (!isNaN(musicPlayer.duration)) {
    totalTimeDisplay.textContent = convertToTimeFormat(musicPlayer.duration);
    isAudioLoaded = true;
  }
});

// Update current time as audio plays
musicPlayer.addEventListener("timeupdate", () => {
  timeDisplay.textContent = convertToTimeFormat(musicPlayer.currentTime);
  
  // Fallback in case duration wasn't set initially
  if (totalTimeDisplay.textContent === "0:00" && !isNaN(musicPlayer.duration)) {
    totalTimeDisplay.textContent = convertToTimeFormat(musicPlayer.duration);
  }
});

// Set initial volume to 50%
musicPlayer.volume = 0.5;
volumeControl.value = 0.5;