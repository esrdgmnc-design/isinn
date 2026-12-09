// lib/activeProviders.js: "Ne arıyorsun?" sonuçlarında aynı uyum diliminde etkin sahipler önce.
import assert from "node:assert/strict";
import { activeFirstWithinScoreBand } from "../lib/activeProviders.js";

const items = [
  { id: "a", score: 92, active: false },
  { id: "b", score: 95, active: false },
  { id: "c", score: 90, active: true },
  { id: "d", score: 81, active: true },
  { id: "e", score: 70, active: false },
];
const ids = (xs) => xs.map((x) => x.id).join("");
// 90-99 diliminde etkin "c" öne; dilim içinde diğerleri sunucu sırasını korur; alt dilimler yerinde kalır.
assert.equal(ids(activeFirstWithinScoreBand(items, (x) => x.active)), "cabde");
// Kimse etkin değilse sıra hiç değişmez.
assert.equal(ids(activeFirstWithinScoreBand(items, () => false)), "abcde");
// Puanı olmayan kayıtlar tek dilimde, etkinler önce.
assert.equal(ids(activeFirstWithinScoreBand([{ id: "x" }, { id: "y", active: true }], (x) => x.active)), "yx");
console.log("etkin sahip sıralaması testleri geçti");
