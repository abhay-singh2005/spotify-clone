const tracks = [
  {
    title: 'Midnight Drive',
    artist: 'Astra Nova',
    album: 'Night Signal',
    duration: '3:24',
    cover: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=400&q=80',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  {
    title: 'Velvet Echo',
    artist: 'Sora Lane',
    album: 'Afterglow',
    duration: '4:12',
    cover: 'https://images.unsplash.com/photo-1493225457124-cd637c0bdbd4?auto=format&fit=crop&w=400&q=80',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  {
    title: 'Golden Hour',
    artist: 'Luna Harbor',
    album: 'Coastal Lights',
    duration: '2:55',
    cover: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=400&q=80',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  },
  {
    title: 'Starlit Avenue',
    artist: 'Nova Drift',
    album: 'City Bloom',
    duration: '3:48',
    cover: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'
  },
  {
    title: 'Electric Bloom',
    artist: 'Quiet Avenue',
    album: 'Glass Hearts',
    duration: '4:02',
    cover: 'https://images.unsplash.com/photo-1499415479124-43c32433a620?auto=format&fit=crop&w=400&q=80',
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3'
  }
];

const audio = document.getElementById('audioPlayer');
const trackListEl = document.getElementById('trackList');
const playerTitle = document.getElementById('playerTitle');
const playerArtist = document.getElementById('playerArtist');
const playerArt = document.getElementById('playerArt');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressFill = document.getElementById('progressFill');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const volumeControl = document.getElementById('volumeControl');

let currentTrackIndex = 0;
let isPlaying = false;

function formatTime(value) {
  if (!value || Number.isNaN(value)) return '0:00';
  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60);
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

function renderTrackList() {
  trackListEl.innerHTML = tracks
    .map((track, index) => {
      const activeClass = index === currentTrackIndex ? 'active' : '';
      return `
        <div class="track-row ${activeClass}" data-index="${index}">
          <span class="track-number">${index + 1}</span>
          <div class="track-main">
            <img src="${track.cover}" alt="${track.title}" />
            <div class="track-info">
              <strong>${track.title}</strong>
              <span>${track.artist}</span>
            </div>
          </div>
          <span class="track-album">${track.album}</span>
          <span class="track-time">${track.duration}</span>
        </div>
      `;
    })
    .join('');

  document.querySelectorAll('.track-row').forEach((row) => {
    row.addEventListener('click', () => {
      const index = Number(row.dataset.index);
      setTrack(index, true);
    });
  });
}

function updatePlayerInfo(track) {
  playerTitle.textContent = track.title;
  playerArtist.textContent = track.artist;
  playerArt.src = track.cover;
  document.title = `${track.title} - Spotify Clone`;
}

function setTrack(index, autoplay = false) {
  currentTrackIndex = (index + tracks.length) % tracks.length;
  const track = tracks[currentTrackIndex];

  audio.src = track.audio;
  audio.load();
  updatePlayerInfo(track);
  renderTrackList();

  if (autoplay) {
    playAudio();
  }
}

function togglePlay() {
  if (isPlaying) {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = '▶';
  } else {
    playAudio();
  }
}

function playAudio() {
  audio.play();
  isPlaying = true;
  playBtn.textContent = '❚❚';
}

function previousTrack() {
  setTrack(currentTrackIndex - 1, true);
}

function nextTrack() {
  setTrack(currentTrackIndex + 1, true);
}

function updateProgress() {
  const { currentTime, duration } = audio;
  const percent = duration ? (currentTime / duration) * 100 : 0;
  progressFill.style.width = `${percent}%`;
  currentTimeEl.textContent = formatTime(currentTime);
  durationEl.textContent = formatTime(duration);
}

playBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', previousTrack);
nextBtn.addEventListener('click', nextTrack);

volumeControl.addEventListener('input', (event) => {
  audio.volume = Number(event.target.value) / 100;
});

audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('loadedmetadata', updateProgress);
audio.addEventListener('ended', nextTrack);
audio.addEventListener('play', () => {
  isPlaying = true;
  playBtn.textContent = '❚❚';
});
audio.addEventListener('pause', () => {
  isPlaying = false;
  playBtn.textContent = '▶';
});

document.querySelector('.play-all').addEventListener('click', () => {
  setTrack(currentTrackIndex, true);
});

renderTrackList();
setTrack(0, false);
audio.volume = 0.65;
