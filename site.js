document.addEventListener('DOMContentLoaded',()=>{const btn=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav-links');if(!btn||!nav)return;btn.addEventListener('click',()=>{const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));btn.setAttribute('aria-label',open?'Close navigation':'Open navigation');btn.textContent=open?'✕':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.textContent='☰'}))});

const kadriyeBio = document.getElementById('kadriye-bio');
if (kadriyeBio) {
  const bioTrigger = document.querySelector('[aria-controls="kadriye-bio"]');
  bioTrigger.addEventListener('click', () => kadriyeBio.showModal());
  kadriyeBio.addEventListener('close', () => bioTrigger.focus());
}
