const musicPlayer = document.getElementById("audio");
const playButton = document.getElementById("playPause");
const muteButton = document.getElementById("mute");
const volumeControl = document.getElementById("volume");
const timeDisplay = document.getElementById("currentTime");
const totalTimeDisplay = document.getElementById("duration");
const skipForwardButton = document.getElementById("forward");
const skipBackButton = document.getElementById("backward");

let isAudioLoaded = false;

playButton.addEventListener("click", () => {
  if (musicPlayer.paused) {
    musicPlayer.play();
    playButton.textContent = "Pause";
  } else {
    musicPlayer.pause();
    playButton.textContent = "Play";
  }
});

volumeControl.addEventListener("input", () => {
  musicPlayer.volume = volumeControl.value;
});

muteButton.addEventListener("click", () => {
  musicPlayer.muted = !musicPlayer.muted;
  muteButton.textContent = musicPlayer.muted ? "Unmute" : "Mute";
});

skipForwardButton.addEventListener("click", () => {
  musicPlayer.currentTime += 5;
});

skipBackButton.addEventListener("click", () => {
  musicPlayer.currentTime -= 5;
});

function convertToTimeFormat(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${mins}:${secs}`;
}

musicPlayer.addEventListener("loadedmetadata", () => {
  if (!isNaN(musicPlayer.duration)) {
    totalTimeDisplay.textContent = convertToTimeFormat(musicPlayer.duration);
    isAudioLoaded = true;
  }
});

musicPlayer.addEventListener("timeupdate", () => {
  timeDisplay.textContent = convertToTimeFormat(musicPlayer.currentTime);
  
  if (totalTimeDisplay.textContent === "0:00" && !isNaN(musicPlayer.duration)) {
    totalTimeDisplay.textContent = convertToTimeFormat(musicPlayer.duration);
  }
});

musicPlayer.volume = 0.5;
volumeControl.value = 0.5;