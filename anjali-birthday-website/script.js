
document.addEventListener('DOMContentLoaded', () => {

  // 1. Welcome button
  const openBtn = document.getElementById('openSurprise');

  if (openBtn) {
    openBtn.addEventListener('click', () => {
      document.getElementById('card')?.scrollIntoView({
        behavior: 'smooth'
      });
    });
  }


  // 2. Birthday card flip
  const card = document.getElementById('birthdayCard');
  const cardHint = document.getElementById('cardHint');

  if (card) {
    card.addEventListener('click', () => {
      const isOpen = card.classList.toggle('open');

      if (cardHint) {
        cardHint.textContent = isOpen
          ? 'A little wish, just for you ♡'
          : 'Tap the card to open it ✨';
      }

      card.setAttribute('aria-pressed', String(isOpen));
    });
  }


  // 3. Letter envelope
  const envelope = document.getElementById('envelope');
  const letterHint = document.getElementById('letterHint');

  function toggleLetter() {
    const isOpen = envelope.classList.toggle('open');

    envelope.setAttribute('aria-expanded', String(isOpen));

    if (letterHint) {
      letterHint.textContent = isOpen
        ? 'Your letter is open — take your time ♡'
        : 'Tap the envelope to read your letter';
    }
  }

  if (envelope) {
    envelope.addEventListener('click', () => {
      if (envelope.classList.contains('open')) return;
      toggleLetter();
    });

    envelope.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleLetter();
      }
    });
  }


  // 4. Original celebration particles
  const layer = document.getElementById('confettiLayer');
  const confettiBtn = document.getElementById('confettiBtn');

  let celebrationInterval = null;

  function createConfetti() {
    if (!layer) return;

    // Only original particles — no new emojis
    const symbols = ['♡', '✿', '✦', '🌸', '✨', '🎀'];

    for (let i = 0; i < 60; i++) {
      const piece = document.createElement('span');

      piece.className = 'confetti';
      piece.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

      piece.style.left = Math.random() * 100 + '%';
      piece.style.animationDelay = Math.random() * 1.4 + 's';
      piece.style.animationDuration = (2.5 + Math.random() * 2) + 's';

      layer.appendChild(piece);

      window.setTimeout(() => piece.remove(), 5500);
    }
  }


  // 5. Full screen video celebration

const videoCelebration = document.getElementById('videoCelebration');
const birthdayVideo = document.getElementById('birthdayVideo');

let videoConfettiInterval = null;

function stopVideoCelebration() {

    if (videoConfettiInterval) {
        clearInterval(videoConfettiInterval);
        videoConfettiInterval = null;
    }

    videoCelebration.classList.remove('active');

    birthdayVideo.pause();
    birthdayVideo.currentTime = 0;
}

function startVideoCelebration() {

    if (!videoCelebration || !birthdayVideo || !layer) return;

    videoCelebration.classList.add('active');

    birthdayVideo.muted = true;
    birthdayVideo.currentTime = 0;

    birthdayVideo.play().catch(error => {
        console.error('Video playback failed:', error);
    });
}

if (confettiBtn) {

    confettiBtn.addEventListener('click', () => {
        startVideoCelebration();
    });

}

// Video starts: continuous sprinkles
if (birthdayVideo) {

    birthdayVideo.addEventListener('play', () => {

        createConfetti();

        if (videoConfettiInterval) {
            clearInterval(videoConfettiInterval);
        }

        videoConfettiInterval = setInterval(() => {
            createConfetti();
        }, 350);

    });

    // Video ends: stop sprinkles and close overlay
    birthdayVideo.addEventListener('ended', () => {
        stopVideoCelebration();
    });

    // Video error handling
    birthdayVideo.addEventListener('error', () => {
        stopVideoCelebration();
        console.error('Unable to load birthday video.');
    });

}
});
