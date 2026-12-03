// Kesmelere oturan 5,9 sn'lik ritim sesi (telifsiz, tamamen kodla sentezlenir; indirme yok).
// Kesme zamanları kurgu.sh kare sayılarından: a15 b29 w2 c1 12 c2 12 d30 e10 f24 g42 (30 fps).
import { writeFileSync } from "node:fs";
const CUTS = process.env.CUTS ? process.env.CUTS.split(",").map(Number) : [15, 44, 46, 58, 70, 100, 110, 134];
const TOTAL = Number(process.env.TOTAL || 176), OUT = process.env.OUT || "muzik.wav";
const SR = 44100, DUR = TOTAL / 30 + 0.25, N = Math.round(SR * DUR);
const L = new Float32Array(N), R = new Float32Array(N);
const cuts = CUTS.map((f) => f / 30);
const END = CUTS[CUTS.length - 1] / 30; // kapanış kartı
const BPM = 128, beat = 60 / BPM;
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * (1 - pan); R[i] += v * (1 + pan); } };

// Kick: her vuruşta (kapanışa kadar)
for (let t = 0; t < END; t += beat) {
  const s = Math.round(t * SR);
  for (let k = 0; k < SR * 0.25; k++) {
    const x = k / SR, f = 45 + 110 * Math.exp(-x * 30);
    add(s + k, 0.55 * Math.sin(2 * Math.PI * f * x) * Math.exp(-x * 14));
  }
}
// Hi-hat: 8'lik ara vuruşlar
for (let t = beat / 2; t < END; t += beat) {
  const s = Math.round(t * SR); let hp = 0, prev = 0;
  for (let k = 0; k < SR * 0.05; k++) { const n = rnd(); hp = n - prev; prev = n; add(s + k, 0.12 * hp * Math.exp(-k / SR * 70), 0.3); }
}
// Bas arpej: 16'lık, Am - F - C - G
const roots = [55, 43.65, 65.41, 49]; const step = beat / 4;
for (let i = 0, t = 0; t < END; t += step, i++) {
  const bar = Math.floor(t / (beat * 2)) % 4, f = roots[bar] * [1, 2, 1.5, 2][i % 4];
  const s = Math.round(t * SR);
  for (let k = 0; k < step * SR; k++) {
    const x = k / SR, ph = (f * x) % 1;
    add(s + k, 0.16 * (2 * ph - 1) * Math.exp(-x * 18) + 0.08 * Math.sin(2 * Math.PI * f / 2 * x) * Math.exp(-x * 9));
  }
}
// Whoosh (kesmeden önce yükselen gürültü) + vuruş (kesmede)
for (const c of cuts) {
  const big = c === END, pre = big ? 0.45 : 0.18, s0 = Math.round((c - pre) * SR);
  let lp = 0;
  for (let k = 0; k < pre * SR; k++) { const p = k / (pre * SR), a = 0.02 + p * 0.6; lp += a * (rnd() - lp); add(s0 + k, (big ? 0.35 : 0.22) * lp * p * p, Math.sin(p * 6) * 0.4); }
  const s = Math.round(c * SR);
  for (let k = 0; k < SR * (big ? 1.4 : 0.3); k++) {
    const x = k / SR;
    add(s + k, (big ? 0.6 : 0.3) * Math.sin(2 * Math.PI * (40 + 80 * Math.exp(-x * 20)) * x) * Math.exp(-x * (big ? 3 : 12)));
    add(s + k, (big ? 0.12 : 0.08) * rnd() * Math.exp(-x * 25));
  }
}
// Kapanış: A minör pad, sönerek biter
for (let k = Math.round(END * SR); k < N; k++) {
  const x = k / SR - END, env = Math.min(1, x * 8) * Math.exp(-x * 1.6);
  const v = [220, 261.63, 329.63, 440].reduce((a, f, j) => a + Math.sin(2 * Math.PI * f * x + j) * 0.05, 0);
  add(k, v * env, 0);
}
// Normalize + yumuşak sınırlama + son 0,15 sn fade
let m = 0; for (let i = 0; i < N; i++) m = Math.max(m, Math.abs(L[i]), Math.abs(R[i]));
const buf = Buffer.alloc(44 + N * 4);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write("WAVEfmt ", 8); buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  const fade = Math.min(1, (N - i) / (SR * 0.15));
  const l = Math.tanh((L[i] / m) * 1.3) * 0.85 * fade, r = Math.tanh((R[i] / m) * 1.3) * 0.85 * fade;
  buf.writeInt16LE(Math.round(l * 32767), 44 + i * 4); buf.writeInt16LE(Math.round(r * 32767), 46 + i * 4);
}
writeFileSync(OUT, buf); console.log(OUT, DUR.toFixed(2), "sn");
