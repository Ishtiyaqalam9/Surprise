// Floating Hearts Generator
const heartsBg = document.getElementById('heartsBg');
for (let i = 0; i < 22; i++) {
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.innerHTML = '❤';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (Math.random() * 16 + 12) + 'px';
  heart.style.animationDuration = (Math.random() * 6 + 6) + 's';
  heart.style.animationDelay = (Math.random() * 5) + 's';
  heartsBg.appendChild(heart);
}

// Navigation Function
function goToStep(stepNum) {
  document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
  document.getElementById('step' + stepNum).classList.add('active');
  if (stepNum === 8) initScratchCard();
}

// Step 1: PIN Check (Default PIN: 1234)
const SECRET_PIN = "1234";
function checkPin() {
  const val = document.getElementById('pinInput').value;
  if (val === SECRET_PIN) {
    goToStep(2);
  } else {
    document.getElementById('pinError').innerText = "Wrong PIN! Try 1234 ❤️";
  }
}

// Step 2: Gift Open
function openGift() {
  const box = document.getElementById('giftBox');
  box.classList.add('opened');
  document.getElementById('giftHint').style.display = 'none';
  document.getElementById('loveReveal').style.display = 'block';
}

// Step 3: Pop Balloons
let poppedCount = 0;
function popBalloon(el) {
  el.style.display = 'none';
  const msg = el.parentElement.querySelector('.balloon-msg');
  msg.style.display = 'flex';
  poppedCount++;
  if (poppedCount === 4) {
    document.getElementById('balloonNextBtn').style.display = 'inline-block';
  }
}

// Step 4: Blow Candle / Make a Wish
function blowCandle() {
  document.getElementById('candleFlame').style.display = 'none';
  document.getElementById('cakeTitle').innerText = "Forever together, Nizum ❤️";
  document.getElementById('cakeHint').innerText = "May our love grow stronger every single day ✨";
  document.getElementById('cakeNextBtn').style.display = 'inline-block';
}

// Step 5: Voice / Romantic Melody Player
let isPlaying = false;
let audioCtx = null;
let melodyTimer = null;

function toggleAudio() {
  const card = document.getElementById('voiceCard');
  const btn = document.getElementById('playBtn');
  const customAudio = document.getElementById('customAudio');

  if (customAudio) {
    if (customAudio.paused) {
      customAudio.play();
      card.classList.add('playing');
      btn.innerText = '⏸';
    } else {
      customAudio.pause();
      card.classList.remove('playing');
      btn.innerText = '▶';
    }
    return;
  }

  if (!isPlaying) {
    isPlaying = true;
    card.classList.add('playing');
    btn.innerText = '⏸';
    playRomanticTune();
  } else {
    isPlaying = false;
    card.classList.remove('playing');
    btn.innerText = '▶';
    clearTimeout(melodyTimer);
  }
}

function playRomanticTune() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  // Soft romantic melody ("Can't Help Falling in Love" inspired notes)
  const notes = [
    261.63, 392.00, 261.63, 293.66, 329.63, 349.23, 329.63, 293.66,
    196.00, 220.00, 246.94, 261.63, 293.66, 329.63, 349.23, 329.63, 293.66, 261.63
  ];
  let i = 0;
  function playNext() {
    if (!isPlaying || i >= notes.length) {
      isPlaying = false;
      document.getElementById('voiceCard').classList.remove('playing');
      document.getElementById('playBtn').innerText = '▶';
      return;
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = notes[i];
    gain.gain.setValueAtTime(0.14, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.55);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.55);
    i++;
    melodyTimer = setTimeout(playNext, 520);
  }
  playNext();
}

// Step 6: Photo Slider (এখানে আপনার ও নিজুমের ছবির লিংক ও ক্যাপশন পরিবর্তন করুন)
const slides = [
  {
    img: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=500&q=80",
    caption: "I Love You Endlessly ❤️<br><span>My Wife, My World</span>"
  },
  {
    img: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=500&q=80",
    caption: "Always You & Me 💕<br><span>My Favorite Person</span>"
  },
  {
    img: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=500&q=80",
    caption: "Forever Kind of Love ✨<br><span>Every Day With You</span>"
  }
];
let currentSlide = 0;

function changeSlide(dir) {
  currentSlide = (currentSlide + dir + slides.length) % slides.length;
  document.getElementById('slideImg').src = slides[currentSlide].img;
  document.getElementById('slideCaption').innerHTML = slides[currentSlide].caption;
}

// Step 7: Open Letter
function openLetter() {
  document.getElementById('envelope').style.display = 'none';
  document.getElementById('envelopeHint').style.display = 'none';
  document.getElementById('letterPaper').style.display = 'block';
  document.getElementById('letterNextBtn').style.display = 'inline-block';
}

// Step 8: Scratch Card Canvas
function initScratchCard() {
  const canvas = document.getElementById('scratchCanvas');
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#e6c27a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#8c6218';
  ctx.font = 'bold 18px Poppins';
  ctx.textAlign = 'center';
  ctx.fillText('Scratch here ✨', canvas.width / 2, canvas.height / 2);

  let scratching = false;
  function scratch(e) {
    if (!scratching) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
  }

  canvas.addEventListener('mousedown', () => scratching = true);
  canvas.addEventListener('mouseup', () => scratching = false);
  canvas.addEventListener('mousemove', scratch);
  canvas.addEventListener('touchstart', () => scratching = true);
  canvas.addEventListener('touchend', () => scratching = false);
  canvas.addEventListener('touchmove', scratch);
}
