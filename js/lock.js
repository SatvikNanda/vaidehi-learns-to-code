/*
 * Passkey screen. content/locked.js holds the welcome note encrypted with AES-GCM;
 * the key is derived from the passkey, which is never stored anywhere.
 * Calls start() once the note is readable.
 */
(function () {
  'use strict';
  const FALLBACK = { title: 'Welcome', paragraphs: ['Pick a language below and begin.'] };
  const SESSION = 'vlc:note';
  const bytes = b64 => Uint8Array.from(atob(b64), c => c.charCodeAt(0));

  async function decrypt(box, passkey) {
    const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(passkey), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', hash: 'SHA-256', salt: bytes(box.salt), iterations: box.iterations },
      material, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(box.iv) }, key, bytes(box.data));
    return new TextDecoder().decode(plain);
  }

  window.unlock = function (start) {
    const box = window.LOCKED;
    const open = note => {
      window.WELCOME = note;
      document.body.classList.remove('locked');
      start();
    };
    if (!box) return open(FALLBACK);

    /* Already unlocked in this tab: do not ask again on refresh. */
    try {
      const saved = JSON.parse(sessionStorage.getItem(SESSION));
      if (saved && saved.salt === box.salt) return open(saved.note);
    } catch (e) { /* storage unavailable */ }

    document.body.classList.add('locked');
    const screen = document.createElement('div');
    screen.id = 'lock';
    screen.innerHTML = `<form>
      <div class="big">🔐</div>
      <h1>This is for Vaidehi</h1>
      <p>Enter your passkey to open it.</p>
      <input type="password" autocomplete="current-password" aria-label="Passkey" required>
      <button type="submit">Unlock</button>
      <p class="msg" role="alert"></p></form>`;
    document.body.appendChild(screen);
    const input = screen.querySelector('input');
    const button = screen.querySelector('button');
    const msg = screen.querySelector('.msg');
    input.focus();

    screen.querySelector('form').addEventListener('submit', async e => {
      e.preventDefault();
      if (!window.crypto || !crypto.subtle) {
        msg.textContent = 'This browser cannot unlock the page here. Open it over https or in a recent browser.';
        return;
      }
      button.disabled = true;
      msg.textContent = 'Checking…';
      try {
        const note = JSON.parse(await decrypt(box, input.value.trim()));
        try { sessionStorage.setItem(SESSION, JSON.stringify({ salt: box.salt, note })); } catch (err) { /* ignore */ }
        screen.remove();
        open(note);
      } catch (err) {
        msg.textContent = 'That passkey did not work. Try again.';
        button.disabled = false;
        input.select();
      }
    });
  };
})();
