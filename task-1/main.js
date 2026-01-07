import { formatDuration } from "../utils.js";

const audios = [
  "./media/audio2.mp3",
  "./media/audio.mp3",
  "./media/audio3.mp3",
];
let currentIndex = 0;

let audio = document.getElementById("audio");

let audioTitle = document.getElementById("audio-title");
let durationInp = document.getElementById("duration");
let curDuration = document.getElementById("cur-duration");
let maxDuration = document.getElementById("max-duration");
let playPause = document.getElementById("play-pause");
let stopBtn = document.getElementById("stop");
let volumeInp = document.getElementById("volume");
let muteUnmute = document.getElementById("mute-unmute");
let nextBtn = document.getElementById("next");
let prevBtn = document.getElementById("prev");

audio.src = audios[currentIndex];
audioTitle.textContent = audios[currentIndex].slice(8);
audio.volume = volumeInp.value;

// set duration
audio.addEventListener("loadedmetadata", () => {
  durationInp.value = 0;
  durationInp.max = audio.duration;
  maxDuration.textContent = formatDuration(audio.duration);
});

// update duration
audio.addEventListener("timeupdate", () => {
  durationInp.value = audio.currentTime;
  curDuration.textContent = formatDuration(audio.currentTime);
});

// handle change timeline
durationInp.addEventListener("input", () => {
  audio.currentTime = durationInp.value;
  curDuration.textContent = formatDuration(durationInp.value);
});

// handle play pause
playPause.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    playPause.innerHTML = '<i class="fa-solid fa-pause"></i>';
  } else {
    audio.pause();
    playPause.innerHTML = '<i class="fa-solid fa-play"></i>';
  }
});

// handle stop
stopBtn.addEventListener("click", () => {
  audio.load();
  audio.pause();
  audio.currentTime = 0;
  curDuration.textContent = "00:00:00";
  playPause.innerHTML = '<i class="fa-solid fa-play"></i>';
});

// change volume
volumeInp.addEventListener("input", () => {
  audio.volume = volumeInp.value;
});

// handle mute unmute
muteUnmute.addEventListener("click", () => {
  if (audio.muted) {
    audio.muted = false;
    muteUnmute.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
  } else {
    audio.muted = true;
    muteUnmute.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
  }
});

// handle next
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % audios.length;
  audio.src = audios[currentIndex];
  audioTitle.textContent = audios[currentIndex].slice(8);
  audio.load();
  audio.play();
  playPause.innerHTML = '<i class="fa-solid fa-pause"></i>';
});

// handle prev
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + audios.length) % audios.length;
  audio.src = audios[currentIndex];
  audioTitle.textContent = audios[currentIndex].slice(8);
  audio.load();
  audio.play();
  playPause.innerHTML = '<i class="fa-solid fa-pause"></i>';
});
