// Chiffre les pages de sources/ dans site/ (ce qui est déposé sur GitHub).
// Usage :  UNECATEF_MDP='le mot de passe' /usr/local/bin/node build.mjs
// Le mot de passe n'est écrit nulle part : il est lu dans la variable d'environnement.
// Chiffrement : PBKDF2-SHA256 (600 000 itérations) puis AES-GCM 256 bits, déchiffré dans le navigateur.
import { webcrypto as wc } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pw = process.env.UNECATEF_MDP;
if (!pw) { console.error("Définir la variable UNECATEF_MDP avec le mot de passe."); process.exit(1); }

const dir = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(dir, 'sources'), out = path.join(dir, 'site');
fs.mkdirSync(out, { recursive: true });

const ITER = 600000;
const b64 = (u) => Buffer.from(u).toString('base64');
const salt = wc.getRandomValues(new Uint8Array(16));
const base = await wc.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
const key = await wc.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const gate = fs.readFileSync(path.join(dir, 'gate.html'), 'utf8');

for (const f of fs.readdirSync(src)) {
  const from = path.join(src, f);
  if (f.endsWith('.html')) {
    const iv = wc.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await wc.subtle.encrypt({ name: 'AES-GCM', iv }, key, fs.readFileSync(from)));
    const data = JSON.stringify({ v: 1, iter: ITER, salt: b64(salt), iv: b64(iv), ct: b64(ct) });
    fs.writeFileSync(path.join(out, f), gate.replace('/*__DATA__*/null', data));
    console.log('chiffré  ', f);
  } else if (!f.startsWith('.')) {
    fs.copyFileSync(from, path.join(out, f));
    console.log('copié    ', f);
  }
}
