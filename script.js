// Animações suaves de entrada e comportamento do CTA
document.addEventListener('DOMContentLoaded', function(){
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add('in-view');
    });
  },{threshold:0.08});

  document.querySelectorAll('.hero, .impact, .nav').forEach(el=>observer.observe(el));

  // CTA pulso sutil
  const cta = document.getElementById('cta-btn');
  if(cta){
    setInterval(()=>{
      cta.animate([
        {transform:'translateY(0) scale(1)', boxShadow:'0 12px 40px rgba(0,255,102,0.12)'},
        {transform:'translateY(-3px) scale(1.02)', boxShadow:'0 20px 60px rgba(0,255,102,0.16)'},
        {transform:'translateY(0) scale(1)', boxShadow:'0 12px 40px rgba(0,255,102,0.12)'}
      ],{duration:3000,iterations:1,easing:'ease-in-out'});
    },4200);
  }

  // Small tracking: add timestamp param to CTA to help with analytics (non-invasive)
  if(cta && cta.href){
    cta.addEventListener('click', function(e){
      try{
        const url = new URL(cta.href);
        url.searchParams.set('ts', Date.now());
        cta.href = url.toString();
      }catch(err){/* ignore */}
    });
  }

  // Online indicator (flutuação leve)
  const onlineEl = document.querySelector('.online-indicator');
  let onlineCount = 127;
  function updateOnline(){
    // small random +/-
    const delta = Math.floor(Math.random() * 7) - 3; // -3..+3
    onlineCount = Math.max(12, onlineCount + delta);
    if(onlineEl) onlineEl.textContent = `${onlineCount} pessoas acessando agora`;
  }
  setInterval(updateOnline, 5000);

  // Contador de urgência: 24 horas a partir do primeiro carregamento
  const countdownEl = document.getElementById('promo-countdown');
  const endTime = Date.now() + 24*60*60*1000; // 24h
  function tick(){
    const now = Date.now();
    let diff = Math.max(0, endTime - now);
    const h = Math.floor(diff / (1000*60*60)); diff -= h*3600*1000;
    const m = Math.floor(diff / (1000*60)); diff -= m*60000;
    const s = Math.floor(diff / 1000);
    if(countdownEl) countdownEl.textContent = `Oferta termina em ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    if(diff<=0) clearInterval(timer);
  }
  tick();
  const timer = setInterval(tick,1000);

  // animação para depoimentos quando aparecem
  document.querySelectorAll('.testimonial-card').forEach((el,i)=>{
    el.style.opacity = 0; el.style.transform = 'translateY(10px)';
    setTimeout(()=>{ el.style.transition = 'opacity .6s ease, transform .6s ease'; el.style.opacity=1; el.style.transform='none'; }, 200 + i*160);
  });
});
