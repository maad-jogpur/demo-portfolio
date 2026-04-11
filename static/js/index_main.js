/* ── LOADER ─────────────────────────────────────── */
window.addEventListener('load',()=>{
  setTimeout(()=>document.getElementById('loader').classList.add('hidden'),900);
});

/* ── THEME TOGGLE ───────────────────────────────── */
const html=document.documentElement;
const themeIcon=document.getElementById('themeIcon');
let dark=true;
function setTheme(d){
  dark=d;
  html.setAttribute('data-theme',d?'dark':'light');
  themeIcon.innerHTML=d
    ?'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
    :'<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>';
}
document.getElementById('themeToggle').addEventListener('click',()=>setTheme(!dark));

/* ── NAV SCROLL ─────────────────────────────────── */
const nav=document.getElementById('mainNav');
const navLinks=document.querySelectorAll('.nav-link');
window.addEventListener('scroll',()=>{
  nav.classList.toggle('scrolled',scrollY>40);
  document.getElementById('backTop').classList.toggle('show',scrollY>400);
  // active link
  const sections=['about','timeline','projects','blogs','register'];
  let cur='';
  sections.forEach(id=>{
    const el=document.getElementById(id);
    if(el&&el.getBoundingClientRect().top<120) cur=id;
  });
  navLinks.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+cur));
});

/* ── CURSOR GLOW ────────────────────────────────── */
const glow=document.getElementById('cursorGlow');
document.addEventListener('mousemove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});

/* ── SCROLL REVEAL ──────────────────────────────── */
const revealObs=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('in');revealObs.unobserve(e.target)}
  });
},{threshold:.15});
document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el=>revealObs.observe(el));

/* ── SKILL BARS ─────────────────────────────────── */
const skillObs=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(!e.isIntersecting) return;
    e.target.querySelectorAll('.skill-row').forEach(row=>{
      const fill=row.querySelector('.skill-bar-fill');
      const pct=row.dataset.pct;
      setTimeout(()=>fill.style.width=pct+'%',100);
    });
    skillObs.unobserve(e.target);
  });
},{threshold:.3});
document.getElementById('skillsList')&&skillObs.observe(document.getElementById('skillsList'));

/* ── TIMELINE NODES ─────────────────────────────── */
const tlFill=document.getElementById('tlFill');
const nodes=[...document.querySelectorAll('[data-node]')];
const tlObs=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('active');
    }
  });
},{threshold:.5});
nodes.forEach(n=>tlObs.observe(n));
const tlSectionObs=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting&&tlFill){
      tlFill.style.height='100%';
    }
  });
},{threshold:.1});
document.querySelector('.timeline-wrap')&&tlSectionObs.observe(document.querySelector('.timeline-wrap'));

/* ── PROJECT NUMBER COUNTER ─────────────────────── */
const projNumEl=document.getElementById('projNum');
const projectItems=document.querySelectorAll('.project-item[data-index]');
let currentProj=1;
function setProjNum(n,anim){
  if(n===currentProj) return;
  currentProj=n;
  if(anim){
    projNumEl.classList.remove('flip');
    void projNumEl.offsetWidth;
    projNumEl.classList.add('flip');
  }
  projNumEl.textContent=String(n).padStart(2,'0');
}
const projObs=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting) setProjNum(parseInt(e.target.dataset.index),true);
  });
},{threshold:.5,rootMargin:'-100px 0px -100px 0px'});
projectItems.forEach(el=>projObs.observe(el));

/* ── VISIT COUNTER ──────────────────────────────── */
const visitEl=document.getElementById('visitCount');
let visits=Math.floor(Math.random()*5000)+2000;
function animCount(el,target,dur){
  let start=null;
  const step=ts=>{
    if(!start) start=ts;
    const p=Math.min((ts-start)/dur,1);
    el.textContent=Math.floor(p*target).toLocaleString();
    if(p<1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const visitObs=new IntersectionObserver((e)=>{
  if(e[0].isIntersecting){animCount(visitEl,visits,2000);visitObs.disconnect();}
},{threshold:.5});
visitEl&&visitObs.observe(visitEl);

/* ── FORM SUBMIT ────────────────────────────────── */
function handleSubmit(e){
  e.preventDefault();
  const btn=document.getElementById('formBtn');
  btn.textContent='Sending…';
  btn.disabled=true;
  setTimeout(()=>{
    btn.textContent='✓ Message Sent!';
    btn.style.background='#2d7a3a';
    setTimeout(()=>{
      btn.textContent='Send Message';
      btn.style.background='';
      btn.disabled=false;
      e.target.reset();
    },3000);
  },1200);
}

/* ── MOBILE MENU ────────────────────────────────── */
function toggleMobile(){
  document.getElementById('mobileMenu').classList.toggle('open');
}
function closeMobile(){
  document.getElementById('mobileMenu').classList.remove('open');
}

document.querySelectorAll('.related-card').forEach((card) => {
    card.classList.add('reveal');
});