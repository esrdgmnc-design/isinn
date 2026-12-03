// 3 Aralık: alıcıya yönelik "Ne istediğini yaz" videosu. 9:16 telefon ekranı (390x693 CSS, => 1080x1920). Canlı site, gerçek eşleşme.
import { launch } from '../../reels-2026-11-16/betik/cdp.mjs'; import fs from 'node:fs';
const G=fs.readFileSync('../../reels-2026-11-16/betik/gizle.js','utf8')+`;(()=>{const els=[...document.querySelectorAll('body *')].filter(e=>/öne çıkarma/i.test(e.textContent)&&e.textContent.length<500);els.filter(e=>!els.some(o=>o!==e&&e.contains(o))).forEach(e=>e.style.visibility='hidden');return 1})()`;
const H=`(()=>{const els=[...document.querySelectorAll('body *')].filter(e=>e.textContent.includes('öne çıkarma')&&e.textContent.length<500);const leaf=els.filter(e=>!els.some(o=>o!==e&&e.contains(o)));leaf.forEach(e=>e.style.visibility='hidden');return leaf.length})()`;
const c = await launch({port:9351}); await c.mobile(390,693,1080/390);
const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
function clip(dir){ fs.rmSync(dir,{recursive:true,force:true}); fs.mkdirSync(dir); let i=0; return async()=>{ const n=await c.eval(H); if(n===0&&dir!=='a_home'&&dir!=='b_yaz'&&dir!=='c_yukleme') console.log('UYARI gizlenmedi',dir,i); await c.shot(`${dir}/${String(i++).padStart(4,'0')}.png`); }; }
async function scroll(f, from, to, frames){ for(let k=0;k<frames;k++){ const y=from+(to-from)*ease(k/(frames-1)); await c.eval(`scrollTo(0,${y})`); await c.sleep(30); await f(); } }
const hideFab = `document.querySelectorAll('*').forEach(e=>{const s=getComputedStyle(e);if(s.position==='fixed'){const r=e.getBoundingClientRect();if(r.top>innerHeight-160&&r.width<120)e.style.display='none'}});1`;
const rect = (re) => c.eval(`(()=>{const e=[...document.querySelectorAll('*')].filter(x=>x.children.length===0&&${re}.test(x.textContent)).map(x=>x.getBoundingClientRect());return e.map(r=>[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)])})()`);
await c.goto('https://www.isinn.com.tr/', 6000); await c.eval(G); await c.eval(hideFab);
let f=clip('a_home'); await f();
await c.eval(`[...document.querySelectorAll('button')].find(b=>/^ROBOTİK/.test(b.innerText.trim())).click()`); await c.sleep(2500); await c.eval(hideFab);
await c.eval(`(()=>{const t=document.querySelector('textarea');t.scrollIntoView({block:'center'});t.focus();t.value='';t.dispatchEvent(new Event('input',{bubbles:true}));return 1})()`); await c.sleep(400);
const metin='Şirketimin web sitesini yenileyecek bir yazılımcı arıyorum.';
f=clip('b_yaz'); await f();
for(const w of metin.match(/.{1,3}/g)){ await c.send('Input.insertText',{text:w}); await c.sleep(20); await f(); }
await f(); await f(); console.log('textarea', JSON.stringify(await c.eval(`(()=>{const r=document.querySelector('textarea').getBoundingClientRect();return [r.left,r.top,r.width,r.height]})()`)));
await c.eval(`(()=>{const of=window.fetch;window.fetch=(...a)=>String(a[0]&&a[0].url||a[0]).includes('need-match')?new Promise(r=>setTimeout(()=>r(of(...a)),2500)):of(...a);return 1})()`);
await c.eval(`[...document.querySelectorAll('button')].find(b=>/Eşleştir/.test(b.innerText)).click()`); await c.sleep(150);
f=clip('c_yukleme'); for(let i=0;i<12;i++){ await f(); await c.sleep(60); }
for(let i=0;i<40;i++){ if(await c.eval("/İsteğine en yakın/.test(document.body.innerText)")) break; await c.sleep(1000);} await c.sleep(1500); await c.eval(G); await c.eval(hideFab);
const ry = await c.eval(`(()=>{const h=[...document.querySelectorAll('h1,h2,h3,p,div')].filter(x=>x.children.length===0).find(x=>/İsteğine en yakın/.test(x.textContent));return h.getBoundingClientRect().top+scrollY-40})()`);
const cur = await c.eval('scrollY');
f=clip('d_sonuc'); await scroll(f,cur,ry,18); for(let i=0;i<4;i++) await f();
console.log('sonuç metni:', await c.eval(`document.body.innerText.slice(document.body.innerText.indexOf('İsteğine'),document.body.innerText.indexOf('İsteğine')+700)`));
const y2 = await c.eval('scrollY'); f=clip('e_sonuc2'); await scroll(f,y2,y2+900,60); for(let i=0;i<6;i++) await f();
await c.close();
