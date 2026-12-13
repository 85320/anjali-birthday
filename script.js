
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


  // 5. Continuous celebration button
  if (confettiBtn) {
    confettiBtn.addEventListener('click', () => {
      if (!layer) return;

      if (celebrationInterval) {
        window.clearInterval(celebrationInterval);
      }

      const endTime = Date.now() + 10000;

      createConfetti();

      celebrationInterval = window.setInterval(() => {
        if (Date.now() >= endTime) {
          window.clearInterval(celebrationInterval);
          celebrationInterval = null;
          return;
        }

        createConfetti();
      }, 350);
    });
  }

});
