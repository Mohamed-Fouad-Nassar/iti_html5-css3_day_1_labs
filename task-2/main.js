import { formatDuration } from "../utils.js";

const videos = [
  {
    src: "./media/video-1.mp4",
    poster: "./media/video-1-poster.jpg",
  },
  {
    src: "./media/video-2.mp4",
    poster: "./media/video-2-poster.jpeg",
  },
];
const subtitleTracks = [
  {
    src: "./media/subtitles-en.vtt",
    srclang: "en",
    label: "English",
    default: true,
  },
  {
    src: "./media/subtitles-ar.vtt",
    srclang: "ar",
    label: "العربية",
  },
  {
    src: "./media/subtitles-fr.vtt",
    srclang: "fr",
    label: "Français",
  },
];

function addSubtitles(subtitles, video) {
  subtitles.forEach((trackData) => {
    const track = document.createElement("track");

    track.kind = "subtitles";
    track.src = trackData.src;
    track.srclang = trackData.srclang;
    track.label = trackData.label;

    if (trackData.default) {
      track.default = true;
    }

    video.appendChild(track);
  });
}

let currentIndex = 0;

let video = document.getElementById("video");

let videoTitle = document.getElementById("video-title");
let durationInp = document.getElementById("duration");
let curDuration = document.getElementById("cur-duration");
let maxDuration = document.getElementById("max-duration");
let playPause = document.getElementById("play-pause");
let stopBtn = document.getElementById("stop");
let volumeInp = document.getElementById("volume");
let muteUnmute = document.getElementById("mute-unmute");
let nextBtn = document.getElementById("next");
let prevBtn = document.getElementById("prev");
let playbacksInp = document.getElementById("playbacks");
let subtitles = document.getElementById("subtitles");
let pipBtn = document.getElementById("pip");

// set subtitles select options
subtitleTracks.forEach((track) => {
  const option = document.createElement("option");
  option.value = track.srclang;
  option.textContent = track.label;
  subtitles.appendChild(option);
});

// initialize default video and subtitle tracks
video.src = videos[currentIndex].src;
video.poster = videos[currentIndex].poster;
videoTitle.textContent = videos[currentIndex].src.slice(8);
video.volume = volumeInp.value;
addSubtitles(subtitleTracks, video);

// set duration
const changeDur = () => {
  durationInp.value = 0;
  durationInp.max = video.duration;
  maxDuration.textContent = formatDuration(video.duration);
};
video.addEventListener("loadedmetadata", changeDur);
video.addEventListener("durationchange", changeDur);

// update duration
video.addEventListener("timeupdate", () => {
  durationInp.value = video.currentTime;
  curDuration.textContent = formatDuration(video.currentTime);
});

// handle change timeline
durationInp.addEventListener("input", () => {
  video.currentTime = durationInp.value;
  curDuration.textContent = formatDuration(video.currentTime);
});

// handle play pause
playPause.addEventListener("click", () => {
  if (video.paused) {
    video.play();
    playPause.innerHTML = '<i class="fa-solid fa-pause"></i>';
  } else {
    video.pause();
    playPause.innerHTML = '<i class="fa-solid fa-play"></i>';
  }
});

// handle stop
stopBtn.addEventListener("click", () => {
  video.load();
  video.pause();
  video.currentTime = 0;
  curDuration = "00:00:00";
  playPause.innerHTML = '<i class="fa-solid fa-play"></i>';
});

// change volume
volumeInp.addEventListener("input", () => {
  video.volume = volumeInp.value;
  if (video.volume == 0)
    muteUnmute.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
  else muteUnmute.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
});

// handle mute unmute
muteUnmute.addEventListener("click", () => {
  if (video.muted) {
    video.muted = false;
    muteUnmute.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
  } else {
    video.muted = true;
    muteUnmute.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
  }
});

// handle next
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % videos.length;
  video.src = videos[currentIndex].src;
  videoTitle = videos[currentIndex].src.slice(8);
  video.load();
  video.play();
  playPause.innerHTML = '<i class="fa-solid fa-pause"></i>';
});

// handle prev
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + videos.length) % videos.length;
  video.src = videos[currentIndex].src;
  videoTitle = videos[currentIndex].src.slice(8);
  video.load();
  video.play();
  playPause.innerHTML = '<i class="fa-solid fa-pause"></i>';
});

// handle playback
playbacksInp.addEventListener("change", () => {
  video.playbackRate = playbacksInp.value;
});

// handle subtitles
subtitles.addEventListener("change", () => {
  for (let track of video.textTracks) {
    track.mode = track.language === subtitles.value ? "showing" : "disabled";
  }
});

// handle picture in picture [not supported]
pipBtn.addEventListener("click", async () => {
  try {
    if (!video.requestPictureInPicture) {
      console.log("PiP not supported");
      return;
    }

    if (document.pictureInPictureElement) {
      await document.exitPictureInPicture();
      return;
    }

    if (video.paused) {
      await video.play();
    }

    await video.requestPictureInPicture();
  } catch (e) {
    console.error("PiP error:", e.name, e.message);
  }
});
