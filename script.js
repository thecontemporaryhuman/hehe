// ═══════════════════════════════════════════════
// ⬇️  ADD YOUR PHOTOS & CAPTIONS HERE ⬇️
// ═══════════════════════════════════════════════
// To use real photos, set "image" to your filename:
//   { image: 'photo1.jpg', caption: 'Our first date 💕' }
// Put image files in the SAME folder as these files.
// Remove "placeholder" and "color" if using a real image.
// ═══════════════════════════════════════════════
const photos = [
  { image: 'photo1.jpg', caption: 'hehe predicted tlaga💕' },
  { image: 'photo2.jpg', caption: 'tyL🫂🫂🫂' },
  { image: 'photo3.jpg', caption: 'hehe🤭🤭' },
  { image: 'photo4.jpg', caption: 'panic attack💗' },
  { image: 'photo5.jpg', caption: '😏😏😏😏u want me ha' },
  { image: 'photo6.jpg', caption: '🙇‍♂️🙇‍♂️' },
  { image: 'photo7.jpg', caption: '🤪🤪🤪' },
];
// ═══════════════════════════════════════════════

// ── Floating Hearts ──
(function(){
  const colors = ['#f472b6','#e11d48','#fda4af','#fb7185','#e88ca5'];
  const bg = document.getElementById('heartsBg');
  for(let i = 0; i < 18; i++){
    const h = document.createElement('div');
    h.className = 'heart-float';
    const size = 18 + Math.random()*38;
    const left = Math.random()*100;
    const dur  = 6 + Math.random()*8;
    const del  = Math.random()*6;
    const col  = colors[Math.floor(Math.random()*colors.length)];
    h.style.cssText = `left:${left}%;width:${size}px;height:${size}px;animation-duration:${dur}s;animation-delay:${del}s;`;
    h.innerHTML = `<svg viewBox="0 0 40 40"><path d="M20 36 C10 28, 1 21, 1 13 C1 7, 6 3, 11 3 C14 3, 17 5, 20 8 C23 5, 26 3, 29 3 C34 3, 39 7, 39 13 C39 21, 30 28, 20 36Z" fill="${col}" opacity=".75"/></svg>`;
    bg.appendChild(h);
  }
})();

// ── No Button ──
let noCount = 0;
const btnNo = document.getElementById('btnNo');

function onNo(){
  noCount++;
  const newSize = Math.max(0.55, 1 - noCount * 0.1);
  btnNo.style.fontSize = (1.25 * newSize) + 'rem';
  btnNo.style.padding  = (16*newSize)+'px '+(42*newSize)+'px';
  btnNo.style.position = 'relative';
  btnNo.style.left = (Math.random()*180 - 90) + 'px';
  btnNo.style.top  = (Math.random()*40  - 20) + 'px';
  
 const texts = ['No', 'luh?', 'sure walang bawian?', 'luh tlaga', '🥺', 'iiyak aq', 'Last chance…'];
  btnNo.textContent = texts[Math.min(noCount - 1, texts.length - 1)];
  
  if(noCount >= texts.length){
    setTimeout(() => { btnNo.style.display = 'none'; }, 800);
  }
}

// ── Yes ──
function onYes(){
  document.getElementById('questionBlock').classList.add('hide');
  document.getElementById('yesScreen').classList.add('show');
  launchConfetti();
  playMusic();
  spawnPhotos();
}

// ── Play your MP3 ──
// ⬇️  CHANGE "your_song.mp3" to your actual filename ⬇️
function playMusic(){
  const audio = new Audio('wave to earth - peach eyes.mp3');
  audio.volume = 0.7;
  audio.play();
}

// ── Random Photo Pop ──
function spawnPhotos(){
  const shuffled = [...photos].sort(() => Math.random() - 0.5);
  shuffled.forEach((p, i) => {
    setTimeout(() => popPhoto(p), 600 + i * 520);
  });
  // keep looping after all shown
  setTimeout(() => { spawnPhotos(); }, 600 + shuffled.length * 520 + 1200);
}

function popPhoto(p){
  const el = document.createElement('div');
  el.className = 'photo-pop';

  // random size between 120-190px
  const size = 120 + Math.random() * 70;
  // random rotation -18 to 18 deg
  const rot  = (Math.random() * 36 - 18).toFixed(1);
  // random position — keep within viewport
  const x = Math.random() * (window.innerWidth  - size - 20);
  const y = Math.random() * (window.innerHeight - size - 60);
  // random animation duration
  const dur = (0.5 + Math.random() * 0.4).toFixed(2);

  el.style.cssText = `left:${x}px;top:${y}px;--r:${rot}deg;animation-duration:${dur}s;`;

  // build polaroid inside
  const polaroid = document.createElement('div');
  polaroid.className = 'polaroid';

  if(p.image){
    const img = document.createElement('img');
    img.src = p.image;
    img.style.width  = size + 'px';
    img.style.height = (size * 0.75) + 'px';
    img.style.objectFit = 'cover';
    polaroid.appendChild(img);
  } else {
    const ph = document.createElement('div');
    ph.className = 'img-placeholder';
    ph.style.cssText = `width:${size}px;height:${size * 0.75}px;background:${p.color};`;
    ph.textContent = p.placeholder;
    polaroid.appendChild(ph);
  }

  const cap = document.createElement('div');
  cap.className = 'caption';
  cap.style.fontSize = (size * 0.11) + 'px';
  cap.textContent = p.caption;
  polaroid.appendChild(cap);

  el.appendChild(polaroid);
  document.body.appendChild(el);

  // remove after 4.5s so screen doesn't get too crowded
  setTimeout(() => el.remove(), 4500);
}

// ── Confetti ──
function launchConfetti(){
  const colors = ['#e11d48','#f472b6','#fda4af','#fb7185','#fff','#f9a8d4','#9f1239'];
  for(let i = 0; i < 70; i++){
    setTimeout(()=>{
      const c = document.createElement('div');
      c.className = 'confetti-piece';
      const col  = colors[Math.floor(Math.random()*colors.length)];
      const left = Math.random()*100;
      const dur  = 1.2 + Math.random()*1.6;
      const size = 8 + Math.random()*10;
      c.style.cssText = `left:${left}%;background:${col};width:${size}px;height:${size}px;animation-duration:${dur}s;border-radius:${Math.random()>0.5?'50%':'2px'};`;
      document.body.appendChild(c);
      setTimeout(()=> c.remove(), dur*1000+200);
    }, i * 40);
  }
}