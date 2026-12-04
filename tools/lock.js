/*
 * Encrypts content/welcome.js (private, git-ignored) into content/locked.js (safe to commit).
 *   node tools/lock.js
 * Run it again whenever you change the note or the passkey.
 */
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const content = path.join(__dirname, '..', 'content');
const ITERATIONS = 600000;
const MIN_LENGTH = 8;

function ask(question) {
  return new Promise((resolve, reject) => {
    const { stdin, stdout } = process;
    if (!stdin.isTTY) return reject(new Error('Run this in a terminal so you can type the passkey.'));
    let value = '';
    stdout.write(question);
    stdin.setRawMode(true);
    stdin.setEncoding('utf8');
    stdin.resume();
    const onData = chunk => {
      for (const ch of chunk) {
        if (ch === '\u0003') process.exit(1);
        if (ch === '\r' || ch === '\n') {
          stdin.setRawMode(false);
          stdin.pause();
          stdin.removeListener('data', onData);
          stdout.write('\n');
          return resolve(value.trim());
        }
        if (ch === '\u007f' || ch === '\b') value = value.slice(0, -1);
        else value += ch;
      }
    };
    stdin.on('data', onData);
  });
}

(async () => {
  global.window = global;
  require(path.join(content, 'welcome.js'));

  const passkey = await ask('New passkey (hidden as you type): ');
  if (passkey.length < MIN_LENGTH) throw new Error(`Use at least ${MIN_LENGTH} characters.`);
  if (await ask('Type it again: ') !== passkey) throw new Error('The two did not match.');

  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const key = crypto.pbkdf2Sync(passkey, salt, ITERATIONS, 32, 'sha256');
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const data = Buffer.concat([cipher.update(JSON.stringify(global.WELCOME), 'utf8'), cipher.final(), cipher.getAuthTag()]);

  const box = { iterations: ITERATIONS, salt: salt.toString('base64'), iv: iv.toString('base64'), data: data.toString('base64') };
  fs.writeFileSync(path.join(content, 'locked.js'),
    `/* Made by tools/lock.js. The welcome note, encrypted. */\nwindow.LOCKED = ${JSON.stringify(box)};\n`);
  console.log('Done: content/locked.js updated. Commit and push it to publish.');
})().catch(e => {
  console.error(e.message);
  process.exit(1);
});
