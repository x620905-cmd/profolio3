if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.hero, .contact-section').forEach(section => {
    const glow = section.querySelector('.cursor-glow');
    if (!glow) return;
    section.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const r = section.getBoundingClientRect();
      glow.style.left = (e.clientX - r.left) + 'px';
      glow.style.top = (e.clientY - r.top) + 'px';
    });
    section.addEventListener('pointerleave', () => {
      glow.style.left = '75%'; glow.style.top = '55%';
    });
  });
}
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}})},{threshold:0.08});document.querySelectorAll('.section-heading,.about-content,.skills-layout>div:first-child,.interest-card,.works-heading,.project-card,.contact-inner,.detail-layout,.detail-gallery').forEach(el=>{el.classList.add('reveal-ready');observer.observe(el)});}
document.querySelectorAll('img').forEach(img=>{function missing(){if(img.dataset.missing)return;img.dataset.missing='1';const note=document.createElement('span');note.className='image-missing';note.textContent='';img.after(note);img.hidden=true;img.style.display='none';}img.addEventListener('error',missing);if(img.complete&&!img.naturalWidth)missing();});
