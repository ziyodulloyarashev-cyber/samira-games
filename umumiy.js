// Uchta kichik o‘yin uchun umumiy narsalar: ism, tovushlar, Samira rasmi, strelkalar
const $=i=>document.getElementById(i), rnd=n=>Math.floor(Math.random()*n);
const mix=a=>{for(let i=a.length;i-->1;){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const svg=(s,v='0 0 100 100')=>`<svg viewBox="${v}" stroke="#1b2350" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${s}</svg>`;
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const esc=s=>s.replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
let ism=load('samira-games-ism','');if(typeof ism!='string')ism='';
function ismMaydoni(){const e=$('ism');e.value=ism;e.oninput=()=>{ism=e.value.trim().slice(0,16);store('samira-games-ism',ism)}}
// "Madina uyni yig‘ishtirib bo‘ldi!" yoki ism yozilmasa "Sen uyni yig‘ishtirib bo‘lding!"
const kim=(uchinchi,sen)=>ism?`${ism} ${uchinchi}`:`Sen ${sen}`;
let ac;const ton=(f,t=0,d=.13,w='triangle',v=.16)=>{try{ac??=new AudioContext();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=w;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d)}catch{}};
const TOV={ha:()=>{ton(660);ton(880,.09);ton(1175,.18,.2)},yoq:()=>{ton(200,0,.2,'square',.07);ton(150,.14,.25,'square',.07)},bos:()=>ton(520,0,.07),yut:()=>[523,659,784,1047,784,1047].forEach((f,i)=>ton(f,i*.13,.22)),kuy:()=>[392,330,262].forEach((f,i)=>ton(f,i*.2,.28))};
const yulduz=on=>svg(`<path fill="${on?'#ffd21f':'#e6eafb'}" d="M50 6l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 38l31-4z"/>`);
const SAM=(kiyim='#e5264b',koz=0)=>`<svg class="sam" viewBox="0 0 300 400" role="img" aria-label="Samira"><path d="M88 118q-34 70-22 150M212 118q34 70 22 150" fill="none" stroke="#2a1a1c" stroke-width="24" stroke-linecap="round"/><path d="M118 330v52M182 330v52" stroke="#efb68c" stroke-width="24"/><path d="M96 396q0-24 34-24v24zM204 396q0-24-34-24v24z" fill="#b01f3c"/>${koz?'':'<path d="M104 236 62 292M200 238 254 178" stroke="#efb68c" stroke-width="24" stroke-linecap="round"/><circle cx="258" cy="172" r="17" fill="#f7c9a4"/>'}<path d="M112 206h76q22 0 26 26l24 112q-88 26-176 0l24-112q4-26 26-26z" fill="${kiyim}" stroke="#1b2350" stroke-width="4"/><rect x="134" y="186" width="32" height="28" fill="#e3a57a"/><circle cx="150" cy="122" r="80" fill="#2a1a1c"/><ellipse cx="150" cy="134" rx="66" ry="64" fill="#f7c9a4"/><path d="M84 118q30-46 66-46t66 46q-34-22-66-22t-66 22z" fill="#2a1a1c"/><path d="M80 82q4-56 70-56t70 56q-70-26-140 0z" fill="#0e6b5c"/><path d="M80 84q70-28 140 0l-2 16q-68-26-136 0z" fill="#0a4f45"/><path d="M112 62q8-18 20-4-8 12-20 4zM188 62q-8-18-20-4 8 12 20 4zM142 50q8-16 16 0-8 14-16 0z" fill="#fff"/><circle cx="102" cy="160" r="11" fill="#f39a86"/><circle cx="198" cy="160" r="11" fill="#f39a86"/><path d="M130 164q20 26 40 0z" fill="#a3223a"/>${koz?'<path d="M96 234 118 156M204 234 182 156" stroke="#efb68c" stroke-width="24" stroke-linecap="round"/><ellipse cx="122" cy="140" rx="24" ry="19" fill="#f7c9a4" stroke="#d99a70" stroke-width="3"/><ellipse cx="178" cy="140" rx="24" ry="19" fill="#f7c9a4" stroke="#d99a70" stroke-width="3"/>':'<ellipse cx="124" cy="138" rx="9" ry="12" fill="#1c1420"/><ellipse cx="176" cy="138" rx="9" ry="12" fill="#1c1420"/><circle cx="127" cy="133" r="3.5" fill="#fff"/><circle cx="179" cy="133" r="3.5" fill="#fff"/>'}</svg>`;
function tugat(html){$('end').innerHTML=`<div role="dialog" aria-modal="true">${html}</div>`;$('end').hidden=false;$('end').querySelector('button').focus()}
// Strelkalar: shu tomondagi eng yaqin tugmaga o‘tadi (markazlar bo‘yicha)
addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d||e.defaultPrevented)return;
 const a=document.activeElement;if(a.tagName=='INPUT'&&d[0])return;e.preventDefault();
 const root=$('end')&&!$('end').hidden?$('end'):document,all=[...root.querySelectorAll('button:not(:disabled),input,[data-r]')].filter(b=>b.getClientRects().length);
 if(!all.includes(a)){(all.find(b=>b.dataset.bir!=null)||all[0])?.focus();return}
 const m=b=>{const r=b.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},[x,y]=m(a);let best,bs=1e9;
 for(const b of all){if(b==a)continue;const[p,q]=m(b),al=(p-x)*d[0]+(q-y)*d[1],ac=Math.abs(d[0]?q-y:p-x);if(al<6)continue;const v=al+ac*2.2;if(v<bs)bs=v,best=b}
 if(best){best.focus({preventScroll:true});best.scrollIntoView({block:'nearest'})}});
