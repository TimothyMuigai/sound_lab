const audio = document.getElementById("audio");
const playPauseBtn = document.getElementById("playPause");
const muteBtn = document.getElementById("mute");
const volumeSlider = document.getElementById("volume");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const forwardBtn = document.getElementById("forward");
const backwardBtn = document.getElementById("backward");

// Play / Pause
playPauseBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    playPauseBtn.textContent = "Pause";
  } else {
    audio.pause();
    playPauseBtn.textContent = "Play";
  }
});

// Volume Control
volumeSlider.addEventListener("input", () => {
  audio.volume = volumeSlider.value;
});

// Mute / Unmute
muteBtn.addEventListener("click", () => {
  audio.muted = !audio.muted;
  muteBtn.textContent = audio.muted ? "Unmute" : "Mute";
});

// Skip Forward
forwardBtn.addEventListener("click", () => {
  audio.currentTime += 5;
});

// Skip Backward
backwardBtn.addEventListener("click", () => {
  audio.currentTime -= 5;
});

// Format time
function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
}

audio.addEventListener("loadedmetadata", () => {
  if (!isNaN(audio.duration)) {
    durationEl.textContent = formatTime(audio.duration);
  }
});

audio.addEventListener("timeupdate", () => {
  currentTimeEl.textContent = formatTime(audio.currentTime);

  // Ensure duration eventually updates
  if (durationEl.textContent === "0:00" && !isNaN(audio.duration)) {
    durationEl.textContent = formatTime(audio.duration);
  }
});

// Set default volume
audio.volume = 0.5;
volumeSlider.value = 0.5;