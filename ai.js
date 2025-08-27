 // ==== Data (fake tracks with synth tones) ====
const tracks = [
  { title: "Neon Skies", artist: "Aurelia", hue: 280, freq: 220 },
  { title: "Glass Waves", artist: "Kairo", hue: 195, freq: 246.94 },
  { title: "Midnight Drift", artist: "Nyx", hue: 330, freq: 261.63 },
  { title: "Chromatic Bloom", artist: "Vanta", hue: 155, freq: 293.66 },
  { title: "Velvet Pulse", artist: "Kaori", hue: 20, freq: 329.63 },
  { title: "Cyan Dreams", artist: "Aris", hue: 200, freq: 349.23 },
  { title: "Aurora Trails", artist: "Vesper", hue: 135, freq: 392.00 },
  { title: "Prism Echo", artist: "Solane", hue: 260, freq: 440.00 }
];

let current = 0;
let isPlaying = false;
let started = false;

// ==== Web Audio Mini-Synth (no files required) ====
let ctx, master, osc, gain;
let startTime = 0;       // when track "started"
let pausedAt = 0;        // ms
const FAKE_DURATION = 120000; // 2 min per demo track

function initAudio() {
  if (ctx) return;
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  master = ctx.createGain();
  master.gain.value = 0.8;
  master.connect(ctx.destination);

  gain = ctx.createGain();
  gain.gain.value = 0;
 gain.connect(master);

  osc = ctx.createOscillator();
  osc.type = "sawtooth";
  osc.frequency.value = tracks[current].freq;
  osc.connect(gain);
  osc.start();
}

function setTrack(index) {
  current = (index + tracks.length) % tracks.length;
  const t = tracks[current];
  document.getElementById("trackTitle").textContent = t.title;
  document.getElementById("trackArtist").textContent = t.artist;
  // Art color
  const art = document.getElementById("art");
  art.style.background = conic-gradient("from 0deg, hsl(${t.hue} 90% 55%), hsl(${(t.hue+80)%360} 90% 55%), hsl(${(t.hue+160)%360} 90% 55%");
  // Update oscillator freq if initialized
  if (osc) osc.frequency.setTargetAtTime(t.freq, ctx.currentTime, 0.03);

  // Reset progress
  pausedAt = 0;
  startTime = isPlaying ? ctx.currentTime * 1000 : 0;
  updateProgressUI(0);
}

function play() {
  initAudio();
  if (ctx.state === "suspended") ctx.resume();
 if (!started) {
    started = true;
    startTime = ctx.currentTime * 1000 - pausedAt;
  } else {
    startTime = ctx.currentTime * 1000 - pausedAt;
  }


  // Fade in
  gain.gain.cancelScheduledValues(ctx.currentTime);
  gain.gain.linearRampToValueAtTime(gain.gain.value,ctx)
}