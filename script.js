
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
const form=document.querySelector('#contactForm');
if(form) form.addEventListener('submit',e=>{
 e.preventDefault();
 const btn=form.querySelector('button');
 btn.textContent='Message ready! ✓';
 setTimeout(()=>btn.textContent='Send enquiry →',1800);
});
