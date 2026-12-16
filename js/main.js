// Builds the page from js/data.js and runs the contact form.
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// One icon per skill group, in the same order as data.js
const icons=[
'<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
'<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="12" r="2"/><path d="m7 7 10 4M7 17l10-4"/>',
'<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/><path d="M9 12h.01M13 12h.01M17 12h.01"/>',
'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
'<path d="M14 7a5 5 0 0 0-6 6l-5 5 3 3 5-5a5 5 0 0 0 6-6l-3 3-3-3z"/>'
];
document.getElementById('sk').innerHTML=skills.map(([t,l],i)=>`<div class="sk"><div class="top"><span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[i%icons.length]}</svg></span><h3>${esc(t)}</h3></div><ul class="tags">${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');

// Project screenshot shown inside a small window frame
const shot=(p,lazy)=>`<div class="shot"><div class="win" style="--shot:${p.bg||'#fff'}"><img src="${p.img}" alt="${esc(p.alt)}"${lazy?' loading="lazy"':''}></div></div>`;

document.getElementById('pj').innerHTML=projects.map(p=>`<article class="card"><a class="zoom" href="${p.img}" target="_blank" rel="noopener" aria-label="Open full image: ${esc(p.t)}">${shot(p,true)}</a><div class="body"><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><ul class="points">${p.h.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><ul class="tags">${p.s.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="links"><a href="${gh+p.r}" target="_blank" rel="noopener">View code</a>${p.live?`<a href="${esc(p.live)}" target="_blank" rel="noopener">Live demo</a>`:''}</div></div></article>`).join('');

document.getElementById('more').insertAdjacentHTML('beforeend',more.map(([t,r])=>`<a href="${gh+r}" target="_blank" rel="noopener">${esc(t)}</a>`).join(''));

document.getElementById('certs').innerHTML=certs.map(([t,y])=>`<li>${esc(t)}<small>${esc(y)}</small></li>`).join('');

// Hero slider: the intro first, then one project per screen
const box=document.getElementById('slides');
box.insertAdjacentHTML('beforeend',projects.map(p=>`<div class="page"><article class="feature">${shot(p)}<div><strong>${esc(p.k)}</strong><h2>${esc(p.t)}</h2><p>${esc(p.d)}</p><ul class="tags">${p.s.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="btns"><a class="btn p" href="${gh+p.r}" target="_blank" rel="noopener">View code</a>${p.live?`<a class="btn" href="${esc(p.live)}" target="_blank" rel="noopener">Live demo</a>`:''}</div></div></article></div>`).join(''));

const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hero=box.parentElement,play=document.getElementById('sl-play'),dots=document.getElementById('sl-dots');
const count=box.children.length;
let now=0,timer,stopped=still,held=false;
dots.innerHTML=[...box.children].map((_,i)=>`<button type="button" aria-label="${i?esc(projects[i-1].t):'Introduction'}"></button>`).join('');
const mark=()=>[...dots.children].forEach((d,i)=>d.setAttribute('aria-current',i===now));
const go=i=>box.scrollTo({left:((i+count)%count)*box.clientWidth,behavior:still?'auto':'smooth'});
const wait=()=>{
  clearTimeout(timer);
  if(stopped||held)return;
  timer=setTimeout(()=>{
    // stay put while the visitor is further down the page or in another tab
    if(document.hidden||hero.getBoundingClientRect().bottom<200)return wait();
    go(now+1);wait()
  },now?5000:6000)
};
const setStopped=v=>{stopped=v;play.textContent=v?'Play':'Pause';play.setAttribute('aria-pressed',v);wait()};
box.addEventListener('scroll',()=>{
  const i=Math.round(box.scrollLeft/box.clientWidth);
  if(i!==now){now=i;mark();wait()}
},{passive:true});
document.getElementById('sl-prev').addEventListener('click',()=>go(now-1));
document.getElementById('sl-next').addEventListener('click',()=>go(now+1));
[...dots.children].forEach((d,i)=>d.addEventListener('click',()=>go(i)));
play.addEventListener('click',()=>setStopped(!stopped));
box.addEventListener('touchstart',()=>setStopped(true),{passive:true});
// Reading a project card or tabbing through it holds the slide
box.querySelectorAll('.feature').forEach(c=>{
  c.addEventListener('mouseenter',()=>{held=true;wait()});
  c.addEventListener('mouseleave',()=>{held=false;wait()});
});
box.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')){held=true;wait()}});
box.addEventListener('focusout',()=>{held=false;wait()});
addEventListener('resize',()=>box.scrollTo({left:now*box.clientWidth}));
// Intro screen: project pictures spread out; clicking one opens its slide
const spread=document.getElementById('spread');
spread.innerHTML=projects.map((p,i)=>`<button type="button" style="--i:${i}" aria-label="Show ${esc(p.t)}"><img src="${p.img}" alt=""><span>${esc(p.t)}</span></button>`).join('');
[...spread.children].forEach((b,i)=>b.addEventListener('click',()=>go(i+1)));

mark();setStopped(stopped);

// Contact form
const f=document.getElementById('cf'),st=document.getElementById('cf-status'),btn=document.getElementById('cf-send');
const say=(m,ok)=>{st.textContent=m;st.className=ok?'ok':'err'};
f.addEventListener('submit',async e=>{
  e.preventDefault();
  const d=Object.fromEntries(new FormData(f));
  if(d._gotcha)return;
  if(!d.name.trim()||!d.message.trim()||!f.email.checkValidity()){say('Please add your name, a valid email and a message.');return}
  if(!contact.formEndpoint){
    const body=`${d.message}\n\n${d.name}\n${d.email}`;
    location.href=`mailto:${contact.email}?subject=${encodeURIComponent(d.subject||'Hello from your portfolio')}&body=${encodeURIComponent(body)}`;
    say(`Your email app should open with the message ready. If it doesn't, write to ${contact.email}.`,true);return}
  btn.disabled=true;say('Sending…',true);
  try{
    const r=await fetch(contact.formEndpoint,{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)});
    if(!r.ok)throw 0;
    f.reset();say('Thanks! Your message was sent. I will reply soon.',true)
  }catch{say(`Sorry, the message could not be sent. Please email ${contact.email} directly.`)}
  btn.disabled=false
});
}

// Phone menu that slides in from the left
{
const nav=document.querySelector('nav'),menu=document.getElementById('menu');
const open=v=>{nav.classList.toggle('open',v);menu.setAttribute('aria-expanded',v)};
menu.addEventListener('click',()=>open(!nav.classList.contains('open')));
document.getElementById('shade').addEventListener('click',()=>open(false));
document.getElementById('links').addEventListener('click',e=>{if(e.target.closest('a'))open(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){open(false);menu.focus()}});
}

// Day and dark mode button; the choice is remembered on this device
document.getElementById('theme').addEventListener('click',()=>{
  const root=document.documentElement,t=root.dataset.theme==='dark'?'light':'dark';
  root.dataset.theme=t;
  try{localStorage.setItem('theme',t)}catch{}
});
