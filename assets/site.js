
document.querySelectorAll('.reveal').forEach((el)=>{
  const io=new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  },{threshold:.12});
  io.observe(el);
});

const toggle=document.querySelector('.menu-toggle');
const panel=document.querySelector('.mobile-panel');
if(toggle && panel){
  const setOpen=(open)=>{
    toggle.classList.toggle('open',open);
    panel.classList.toggle('open',open);
    toggle.setAttribute('aria-expanded',open?'true':'false');
    toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
  };
  toggle.addEventListener('click',()=>setOpen(!panel.classList.contains('open')));
  panel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
  window.addEventListener('resize',()=>{if(innerWidth>920)setOpen(false)});
}
