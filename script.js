const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));

// Subtle reveal-on-scroll motion, with a graceful fallback for reduced motion.
const revealTargets=document.querySelectorAll('.hero-copy,.hero-visual,.category-strip,.intro-copy,.intro-image,.section-heading,.product-card,.values-copy,.value-item,.banner-copy,.recommend-card,.trust-row,.quote-grid blockquote,.journal-top,.featured-article,.article-side,.footer-top,.footer-bottom');
revealTargets.forEach(el=>el.classList.add('reveal'));
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 revealTargets.forEach(el=>observer.observe(el));
}else revealTargets.forEach(el=>el.classList.add('visible'));

const toast=document.querySelector('.toast');
let toastTimer;
document.querySelectorAll('.add-btn').forEach(button=>button.addEventListener('click',()=>{
 const product=button.closest('.product-card').querySelector('h3').textContent;
 toast.textContent=`${product} added to your bag (demo).`;
 toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);
}));
document.querySelectorAll('.newsletter,.footer-form').forEach(form=>form.addEventListener('submit',event=>{
 event.preventDefault();
 const message=form.querySelector('.form-message');
 if(message) message.textContent='Thank you — you’re on the list!';
 else {const note=document.createElement('small');note.textContent='Thank you — you’re on the list!';note.style.color='#e8b4a8';form.append(note);}
 form.reset();
}));
