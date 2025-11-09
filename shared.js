
// Reveal on scroll (simple)
function reveal(){document.querySelectorAll('.fade-up').forEach(el=>{const r=el.getBoundingClientRect(); if(r.top < window.innerHeight-60) el.classList.add('visible')})}
window.addEventListener('scroll', reveal); window.addEventListener('load', reveal);

// Audio controls
function toggleAudio(){ const a = document.getElementById('bgAudio'); const btn = document.getElementById('audioBtn'); if(a.paused){ a.play(); btn.innerText='كتم'; } else { a.pause(); btn.innerText='تشغيل'; } }
function muteAudio(){ const a = document.getElementById('bgAudio'); const btn = document.getElementById('muteBtn'); a.muted = !a.muted; btn.innerText = a.muted ? 'إلغاء كتم' : 'كتم'; }
