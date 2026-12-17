const $ = id => document.getElementById(id);
const SV = p => '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>';
const ICO = {
  '📖': SV('<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>'),
  '👥': SV('<circle cx="9" cy="8" r="3.5"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.2a6 6 0 0 1 4 5.8v1"/>'),
  '📱': SV('<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M12 18h.01"/>'),
  '🥇': SV('<circle cx="12" cy="9" r="6"/><path d="m8.5 14.5-1.5 7 5-3 5 3-1.5-7"/>'),
  '💻': SV('<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>'),
  '📚': SV('<path d="M4 19.5V5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-1.5z"/><path d="M8 7h6M8 11h6"/>'),
  '🧪': SV('<path d="M9 3h6M10 3v6.5L4.5 19a1.5 1.5 0 0 0 1.3 2.2h12.4a1.5 1.5 0 0 0 1.3-2.2L14 9.5V3"/><path d="M7.5 14h9"/>'),
  '🏀': SV('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
  '🎵': SV('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>'),
  '🎬': SV('<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/>'),
  '🍜': SV('<path d="M4 3v7a3 3 0 0 0 3 3v8M7 3v7M10 3v7a3 3 0 0 1-3 3"/><path d="M17 21V3c-2.5 1.5-4 4.5-4 8h4"/>'),
  '🏥': SV('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/>'),
  '🎨': SV('<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 22a10 10 0 1 1 10-10c0 3-2 4-4.5 4H15a2 2 0 0 0-1.5 3.3A1.8 1.8 0 0 1 12 22z"/>'),
  '🏆': SV('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'),
  '🤖': SV('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'),
  '🧮': SV('<circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>'),
  '📝': SV('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
  '❤️': SV('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>'),
  '📣': SV('<circle cx="9" cy="8" r="3.5"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.2a6 6 0 0 1 4 5.8v1"/>'),
  '☀️': SV('<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20"/>')
};
const card = (i, t, d, x = '') => `<div class="card rv"><div class="ic">${ICO[i]||i}</div><h3>${t}</h3><p>${d}</p>${x}</div>`;
$('feat').innerHTML = [
  ['📖', 'Kurikulum Berkualitas', 'Menggunakan kurikulum nasional terbaru yang disesuaikan dengan perkembangan zaman'],
  ['👥', 'Guru Profesional', 'Tenaga pengajar yang berpengalaman dan berkompeten di bidangnya'],
  ['📱', 'Fasilitas Modern', 'Dilengkapi dengan fasilitas pembelajaran yang lengkap dan modern'],
  ['🥇', 'Prestasi Gemilang', 'Memiliki track record prestasi akademik dan non-akademik yang membanggakan']
].map(a => card(...a)).join('');
$('fas').innerHTML = [
  ['💻', 'Lab Komputer', 'Dilengkapi dengan komputer modern dan akses internet cepat'],
  ['📚', 'Perpustakaan', 'Koleksi buku lengkap dengan ruang baca yang nyaman'],
  ['🧪', 'Lab Sains', 'Laboratorium Fisika Kimia dan Biologi yang lengkap'],
  ['🏀', 'Lapangan Olahraga', 'Lapangan basket, voly, dan futsal standar internasional'],
  ['🎵', 'Ruang Seni', 'Studio musik, tari, dan seni rupa yang memadai'],
  ['🎬', 'Ruang Multimedia', 'Fasilitas audio visual untuk pembelajaran interaktif'],
  ['🍜', 'Kantin', 'Kantin bersih dengan menu sehat dan bergizi'],
  ['🏥', 'UKS', 'Unit kesehatan sekolah dengan tenaga medis profesional']
].map(a => card(...a)).join('');
$('eks').innerHTML = [
  ['🎨', 'Seni &amp; Kreativitas', 'Seni musik, tari, teater, lukis, dan fotografi', '2158'],
  ['🏆', 'Olahraga', 'Basket, futsal, badminton, bola, dan beladiri', '2358'],
  ['🤖', 'Teknologi', 'Robotika, coding, multimedia, dan desain grafis', '2658'],
  ['🧮', 'Sains &amp; Akademik', 'Olimpiade sains, matematika dan penelitian', '658'],
  ['📝', 'Bahasa &amp; Literasi', 'English club, jurnalistik, dan debat', '958'],
  ['❤️', 'Sosial &amp; Keagamaan', 'PMR, pramuka, kerohanian, dan relawan', '1848'],
  ['📣', 'Organisasi Siswa', 'OSIS, MPK, dan kepemimpinan siswa', '519'],
  ['☀️', 'Kewirausahaan', 'Business, club dan market day', '2215']
].map(a => card(a[0], a[1], a[2], `<span class="pill">${a[3]} Anggota</span>`)).join('');
const GP = [{
  s: "images/galeri-1.jpg",
  p: "50% 50%",
  c: "Kebersamaan di Alam"
}, {
  s: "images/galeri-2.jpg",
  p: "50% 88%",
  c: "Wisata di Puncak Bukit"
}, {
  s: "images/galeri-3.jpg",
  p: "50% 55%",
  c: "Kunjungan ke Sekolah"
}, {
  s: "images/galeri-4.jpg",
  p: "50% 72%",
  c: "Diskusi dan Pembinaan"
}, {
  s: "images/galeri-5.jpg",
  p: "50% 55%",
  c: "Kegiatan Bersama"
}, {
  s: "images/galeri-6.jpg",
  p: "50% 62%",
  c: "Kegiatan di Lapangan"
}];
$('gal').innerHTML = GP.map((g, i) => `<div class="gi rv" data-i="${i}" tabindex="0" role="button" aria-label="Perbesar foto: ${g.c}"><img src="${g.s}" alt="${g.c}" style="object-position:${g.p}"><span>${g.c}</span></div>`).join('');

$('aw').innerHTML = ['Juara 1 Olimpiade Sains Internasional', 'Juara 1 Olimpiade Fisika Internasional', 'Akreditasi A ( Unggul )', 'Sekolah Rujukan Nasional', 'Finalis World Nuklir Olympiad'].map((t, i) => `<div><em>${[ICO['🏆'],ICO['🧮'],SV('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>'),SV('<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>'),ICO['🥇']][i]}</em>${t}</div>`).join('');
const AV = 'images/alumni-alexander.jpg';
const AVS = {
  'Alexander': AV,
  'Lionel Messi': 'images/alumni-messi.jpg',
  'Cristiano Ronaldo': 'images/alumni-ronaldo.jpg'
};
$('alu').innerHTML = [
  ['Alexander', '2016', 'Bangga pernah menjadi bagian dari SMAN 12 GALAXY. Terima kasih atas ilmu, kenangan, dan pengalaman berharga yang telah diberikan.'],
  ['Cristiano Ronaldo', '2017', 'SMAN 12 GALAXY akan selalu menjadi bagian indah dalam perjalanan hidup kami. Teruslah berjaya dan mencetak generasi unggul yang membanggakan.'],
  ['Lionel Messi', '2018', 'Terima kasih SMAN 12 GALAXY atas ilmu, persahabatan, dan kenangan yang tak terlupakan. Semoga selalu jaya dan menjadi kebanggaan bagi setiap generasi.']
].map(a => `<div class="q rv"><p>“${a[2]}”</p><div class="who">${AVS[a[0]]?`<img class="av" src="${AVS[a[0]]}" alt="${a[0]}">`:`<i>${a[0][0]}</i>`}<div><b>${a[0]}</b><small>Alumni ${a[1]}</small></div></div></div>`).join('');
$('stats').innerHTML = [
  [9500, 'Siswa Aktif'],
  [400, 'Guru Profesional'],
  [999, 'Prestasi Diraih'],
  [22, 'Tahun Berpengalaman']
].map(s => `<div><b><span class="n" data-n="${s[0]}">0</span><em>+</em></b><span>${s[1]}</span></div>`).join('');
// reveal + counters
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  io.unobserve(e.target)
}), {
  threshold: .15
});
document.querySelectorAll('.rv').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 90 + 'ms';
  io.observe(el)
});
const co = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  co.unobserve(e.target);
  const t = +e.target.dataset.n,
    s = performance.now();
  (function f(n) {
    const p = Math.min((n - s) / 1600, 1);
    e.target.textContent = Math.round(t * (1 - Math.pow(1 - p, 3))).toLocaleString('id-ID');
    if (p < 1) requestAnimationFrame(f)
  })(s)
}), {
  threshold: .6
});
document.querySelectorAll('.n').forEach(n => co.observe(n));
// nav + progress
addEventListener('scroll', () => {
  $('nv').classList.toggle('sc', scrollY > 60);
  const h = document.documentElement;
  $('bar').style.width = (scrollY / (h.scrollHeight - innerHeight) * 100) + '%'
}, {
  passive: true
});
// parallax hero blobs
addEventListener('pointermove', e => {
  const h = document.querySelector('.hero');
  h.style.setProperty('--x', e.clientX);
}, {
  passive: true
});
$('fm').addEventListener('submit', e => {
  e.preventDefault();
  e.target.reset();
  $('ok').textContent = 'Terima kasih! Pesan Anda sudah terkirim.';
  setTimeout(() => {
    $('ok').textContent = ''
  }, 4000)
});


(() => {
  const Q = (a, b = document) => [...b.querySelectorAll(a)];
  const ob = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      const t = e.target;
      t.classList.add('in');
      ob.unobserve(t);
      setTimeout(() => {
        t.style.transitionDelay = '';
        t.style.transition = 'transform .35s ease,box-shadow .35s,border-color .35s,opacity .3s'
      }, 1800)
    }
  }), {
    threshold: .12,
    rootMargin: '0px 0px -6% 0px'
  });
  const add = (sel, c) => Q(sel).forEach(el => {
    el.classList.add('rv');
    if (c) el.classList.add(c);
    ob.observe(el)
  });
  add('.about>div:nth-child(2)', 'r');
  add('.aw>div:nth-child(2)', 'r');
  Q('.ct>.panel').forEach((p, i) => {
    p.classList.remove('rv');
    p.classList.add('rv', i ? 'r' : 'l');
    ob.observe(p)
  });
  Q('.stats .wrap>div').forEach(el => {
    el.classList.add('rv', 'z');
    ob.observe(el)
  });
  Q('#gal .gi').forEach(el => el.classList.add('z'));
  Q('#feat .card,#fas .card,#eks .card').forEach(el => el.classList.add('z'));
  add('#aw>div', 'l');
  Q('.grid,.al,.stats .wrap').forEach(g => [...g.children].forEach((c, i) => {
    if (c.classList.contains('rv')) c.style.transitionDelay = (i % 4 * 110 + Math.floor(i / 4) * 60) + 'ms'
  }));
  Q('.rv').forEach(el => ob.observe(el));
  // spotlight on cards
  Q('.card').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--cx', (e.clientX - r.left) + 'px');
    c.style.setProperty('--cy', (e.clientY - r.top) + 'px')
  }));
  // hero extras
  const hero = document.querySelector('.hero'),
    site = document.getElementById('site');

  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3));
    hero.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3))
  }, {
    passive: true
  });
  // back to top
  const tt = document.createElement('button');
  tt.id = 'tt';
  tt.setAttribute('aria-label', 'Kembali ke atas');
  tt.innerHTML = '<svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="23" stroke="rgba(120,130,125,.3)"/><circle id="rg" cx="26" cy="26" r="23" stroke="#12b81f" stroke-dasharray="144.5" stroke-dashoffset="144.5" stroke-linecap="round"/></svg>↑';
  tt.onclick = () => scrollTo({
    top: 0,
    behavior: 'smooth'
  });
  site.appendChild(tt);
  const rg = tt.querySelector('#rg');
  // scroll spy
  const nl = Q('nav li a[href^="#"],nav .dd-m a[href^="#"]').filter(a => a.id !== 'out' && !a.classList.contains('btn-nav') && a.getAttribute('href').length > 1),
    tg = nl.map(a => document.querySelector(a.getAttribute('href')));
  let tk = false;
  const tick = () => {
    tk = false;
    const y = scrollY,
      vh = innerHeight;
    if (y < vh * 1.3) {
      hero.style.setProperty('--sy', (y * .28).toFixed(1) + 'px');
      const o = Math.max(0, 1 - y / (vh * .7));
      hero.style.setProperty('--ho', o.toFixed(2))
    }
    let cur = 0;
    tg.forEach((t, i) => {
      if (t && t.getBoundingClientRect().top <= 150) cur = i
    });
    nl.forEach((a, i) => a.classList.toggle('act', i === cur));
    const p = y / Math.max(1, document.documentElement.scrollHeight - vh);
    rg.style.strokeDashoffset = 144.5 * (1 - p);
    tt.classList.toggle('show', y > 500)
  };
  addEventListener('scroll', () => {
    if (!tk) {
      tk = true;
      requestAnimationFrame(tick)
    }
  }, {
    passive: true
  });
  tick();
})();

(() => {
  const $$ = (a, c = document) => [...c.querySelectorAll(a)],
    reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* 1. kata hero berganti */
  const rot = document.getElementById('rot');
  if (rot && !reduce) {
    const W = ['Berprestasi', 'Berkarakter', 'Berwawasan'];
    let i = 0;
    setInterval(() => {
      rot.classList.add('out');
      setTimeout(() => {
        i = (i + 1) % W.length;
        rot.textContent = W[i];
        rot.classList.add('pre');
        void rot.offsetWidth;
        rot.classList.remove('out', 'pre')
      }, 450)
    }, 2800)
  }
  /* 2. filter galeri */
  const gal = $$('#gal .gi'),
    gf = document.getElementById('gf'),
    K = ['Kegiatan', 'Kegiatan', 'Akademik', 'Akademik', 'Kegiatan', 'Olahraga'];
  gal.forEach((el, i) => el.dataset.k = K[i] || 'Kegiatan');
  gf.innerHTML = ['Semua', 'Akademik', 'Olahraga', 'Kegiatan'].map((c, i) => `<button type="button" class="${i?'':'on'}" data-c="${c}" aria-pressed="${!i}">${c}<em>${i?gal.filter(g=>g.dataset.k===c).length:gal.length}</em></button>`).join('');
  gf.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    $$('button', gf).forEach(x => {
      x.classList.toggle('on', x === b);
      x.setAttribute('aria-pressed', x === b)
    });
    const c = b.dataset.c;
    gal.forEach(el => {
      const ok = c === 'Semua' || el.dataset.k === c;
      el.classList.toggle('hid', !ok);
      if (ok) {
        el.classList.remove('pop');
        void el.offsetWidth;
        el.classList.add('pop')
      }
    })
  });
  /* 3. slider alumni */
  const alu = document.getElementById('alu'),
    cards = $$('.q', alu),
    AR = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  alu.className = 'sl rv';
  alu.setAttribute('role', 'region');
  alu.setAttribute('aria-roledescription', 'carousel');
  alu.setAttribute('aria-label', 'Testimoni alumni');
  alu.tabIndex = 0;
  alu.innerHTML = '<div class="sl-vp"><div class="sl-track"></div></div><div class="sl-nav"><button type="button" class="sl-btn" data-d="-1" aria-label="Testimoni sebelumnya">' + AR + '<polyline points="15 18 9 12 15 6"/></svg></button><div class="sl-dots"></div><button type="button" class="sl-btn" data-d="1" aria-label="Testimoni berikutnya">' + AR + '<polyline points="9 18 15 12 9 6"/></svg></button></div>';
  const tr = $$('.sl-track', alu)[0],
    dots = $$('.sl-dots', alu)[0],
    vp = $$('.sl-vp', alu)[0];
  let cur = 0,
    timer;
  const play = () => {
    if (reduce) return;
    clearInterval(timer);
    timer = setInterval(() => go(cur + 1), 5500)
  };
  const go = (i, user) => {
    cur = (i + cards.length) % cards.length;
    tr.style.transform = 'translateX(' + (-cur * 100) + '%)';
    $$('.sl-dot', alu).forEach((d, k) => d.classList.toggle('on', k === cur));
    $$('.sl-slide', alu).forEach((s, k) => s.setAttribute('aria-hidden', k !== cur));
    if (user) play()
  };
  cards.forEach((c, i) => {
    c.classList.remove('rv', 'in');
    c.style.cssText = '';
    const s = document.createElement('div');
    s.className = 'sl-slide';
    s.appendChild(c);
    tr.appendChild(s);
    const d = document.createElement('button');
    d.type = 'button';
    d.className = 'sl-dot';
    d.setAttribute('aria-label', 'Testimoni ' + (i + 1));
    d.onclick = () => go(i, true);
    dots.appendChild(d)
  });
  alu.addEventListener('click', e => {
    const b = e.target.closest('.sl-btn');
    if (b) go(cur + +b.dataset.d, true)
  });
  alu.addEventListener('mouseenter', () => clearInterval(timer));
  alu.addEventListener('mouseleave', play);
  alu.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') go(cur + 1, true);
    if (e.key === 'ArrowLeft') go(cur - 1, true)
  });
  let x0 = null;
  vp.addEventListener('pointerdown', e => {
    x0 = e.clientX;
    clearInterval(timer)
  });
  vp.addEventListener('pointerup', e => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    Math.abs(dx) > 40 ? go(cur + (dx < 0 ? 1 : -1), true) : play()
  });
  vp.addEventListener('pointercancel', () => {
    x0 = null;
    play()
  });
  go(0);
  play();
  try {
    io.observe(alu)
  } catch (e) {
    alu.classList.add('in')
  }
})();

(() => {
  const nv = document.getElementById('nv'),
    bg = document.getElementById('burger');
  const set = o => {
    nv.classList.toggle('open', o);
    bg.setAttribute('aria-expanded', o);
    bg.setAttribute('aria-label', o ? 'Tutup menu' : 'Buka menu')
  };
  bg.addEventListener('click', e => {
    e.stopPropagation();
    set(!nv.classList.contains('open'))
  });
  document.querySelectorAll('#mn a').forEach(a => a.addEventListener('click', () => set(false)));
  document.addEventListener('click', e => {
    if (!e.target.closest('nav')) set(false)
  });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') set(false)
  });
  addEventListener('resize', () => {
    if (innerWidth > 900) set(false)
  });
  addEventListener('scroll', () => {
    if (nv.classList.contains('open') && scrollY > 40) set(false)
  }, {
    passive: true
  });
})();

(() => {
  const $$ = (a, c = document) => [...c.querySelectorAll(a)];
  const IC = p => '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>';
  /* --- lightbox dengan panah & geser --- */
  const lb = document.createElement('div');
  lb.id = 'lb';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Pratinjau foto');
  lb.innerHTML = '<button type="button" class="lb-x" aria-label="Tutup">' + IC('<path d="M18 6 6 18M6 6l12 12"/>') + '</button><button type="button" class="lb-n prev" aria-label="Foto sebelumnya">' + IC('<polyline points="15 18 9 12 15 6"/>') + '</button><figure><img alt=""><figcaption></figcaption><span class="lb-c"></span></figure><button type="button" class="lb-n next" aria-label="Foto berikutnya">' + IC('<polyline points="9 18 15 12 9 6"/>') + '</button>';
  document.body.appendChild(lb);
  const im = lb.querySelector('img'),
    cap = lb.querySelector('figcaption'),
    cnt = lb.querySelector('.lb-c'),
    pv = lb.querySelector('.prev'),
    nx = lb.querySelector('.next');
  let cur = 0,
    opener = null;
  const vis = () => $$('#gal .gi:not(.hid)').map(e => +e.dataset.i);
  const show = (i, dir) => {
    cur = i;
    const l = vis();
    im.src = GP[i].s;
    im.alt = GP[i].c;
    cap.textContent = GP[i].c;
    cnt.textContent = (l.indexOf(i) + 1) + ' / ' + l.length;
    pv.hidden = nx.hidden = l.length < 2;
    im.style.setProperty('--dx', (dir || 0) * 28 + 'px');
    im.classList.remove('sw');
    void im.offsetWidth;
    im.classList.add('sw')
  };
  const open = (i, el) => {
    opener = el;
    show(i, 0);
    lb.classList.add('on');
    document.documentElement.style.overflow = 'hidden';
    lb.querySelector('.lb-x').focus({
      preventScroll: true
    })
  };
  const close = () => {
    lb.classList.remove('on');
    document.documentElement.style.overflow = '';
    if (opener) opener.focus({
      preventScroll: true
    })
  };
  const step = d => {
    const l = vis();
    if (l.length < 2) return;
    show(l[(l.indexOf(cur) + d + l.length) % l.length], d)
  };
  const g = document.getElementById('gal');
  g.addEventListener('click', e => {
    const t = e.target.closest('.gi');
    if (t) open(+t.dataset.i, t)
  });
  g.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const t = e.target.closest('.gi');
      if (t) {
        e.preventDefault();
        open(+t.dataset.i, t)
      }
    }
  });
  lb.addEventListener('click', close);
  addEventListener('keydown', e => {
    if (!lb.classList.contains('on')) return;
    if (e.key === 'Escape') close();
  });

  /* --- notifikasi pesan terkirim --- */
  const tt = document.createElement('div');
  tt.id = 'toast';
  tt.setAttribute('role', 'status');
  tt.setAttribute('aria-live', 'polite');
  tt.innerHTML = '<span class="ti">' + IC('<polyline points="20 6 9 17 4 12"/>') + '</span><div><b>Pesan terkirim</b><small>Terima kasih, pesan Anda sudah kami terima.</small></div>';
  document.body.appendChild(tt);
  let tmr;
  document.getElementById('fm').addEventListener('submit', () => {
    tt.classList.add('show');
    clearTimeout(tmr);
    tmr = setTimeout(() => tt.classList.remove('show'), 3800)
  });
  /* --- mode gelap / terang --- */
  const root = document.documentElement,
    tm = document.getElementById('tm');
  const MOON = IC('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),
    SUN = IC('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>');
  let th = null;
  try {
    th = localStorage.getItem('sman12_theme')
  } catch (e) {}
  const apply = (t, anim) => {
    root.dataset.theme = t;
    tm.innerHTML = t === 'dark' ? SUN : MOON;
    const l = t === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap';
    tm.setAttribute('aria-label', l);
    tm.title = l;
    if (anim) {
      tm.classList.remove('sp');
      void tm.offsetWidth;
      tm.classList.add('sp')
    }
  };
  apply(th || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light'));
  tm.addEventListener('click', () => {
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(t, true);
    try {
      localStorage.setItem('sman12_theme', t)
    } catch (e) {}
  });
})();

(() => {
  const sp = document.getElementById('splash');
  if (!sp) return;
  const src = document.querySelector('nav .logo img.lg'),
    im = document.getElementById('sp-logo'),
    wrap = im.parentNode,
    sh = sp.querySelector('.sp-shine');
  if (src && im) {
    im.onload = () => wrap.classList.add('rdy');
    im.src = src.src;
    sp.style.setProperty('--logo', 'url("' + src.src + '")');
    sh.classList.add('on');
    setTimeout(() => wrap.classList.add('rdy'), 600)
  }
  const fast = matchMedia('(prefers-reduced-motion:reduce)').matches,
    fill = document.getElementById('sp-fill'),
    num = document.getElementById('sp-n'),
    st = document.getElementById('sp-st'),
    bar = sp.querySelector('.sp-bar');
  let gone = false,
    fin = false,
    p = 0,
    si = 0;
  const t0 = performance.now(),
    MIN = fast ? 500 : 2000,
    MAX = 7000;
  const ST = [
    [0, 'Menyiapkan halaman'],
    [35, 'Memuat foto dan galeri'],
    [70, 'Hampir selesai'],
    [100, 'Selamat datang']
  ];
  const BL = [24, 14, 6, 0],
    SC = [1.12, 1.08, 1.04, 1],
    DK = [.64, .48, .26, 0];
  const focus = k => {
    sp.style.setProperty('--b', BL[k] + 'px');
    sp.style.setProperty('--s', SC[k]);
    sp.style.setProperty('--dk', DK[k])
  };
  focus(0);
  const done = () => {
    if (gone) return;
    gone = true;
    try {
      sessionStorage.setItem('sman12_splash', '1')
    } catch (e) {}
    document.documentElement.classList.remove('sp');
    sp.classList.add('out');
    setTimeout(() => sp.remove(), 1600)
  };
  const status = () => {
    let k = 0;
    ST.forEach((x, i) => {
      if (p >= x[0]) k = i
    });
    if (k !== si) {
      si = k;
      focus(k);
      st.classList.add('sw');
      setTimeout(() => {
        st.textContent = ST[k][1];
        st.classList.remove('sw')
      }, 170)
    }
  };
  const loop = t => {
    if (gone) return;
    const el = t - t0,
      ready = el >= MAX || (document.readyState === 'complete' && el >= MIN);
    const target = ready ? 100 : Math.min(92, el / MIN * 92);
    p += (target - p) * (ready ? .18 : .07);
    if (p > 99.4) p = 100;
    fill.style.width = p + '%';
    num.textContent = Math.round(p);
    bar.setAttribute('aria-valuenow', Math.round(p));
    status();
    if (p >= 100 && !fin) {
      fin = true;
      sp.classList.add('fin');
      setTimeout(done, 600)
    }
    requestAnimationFrame(loop)
  };
  requestAnimationFrame(loop);
  sp.addEventListener('click', done);
  addEventListener('keydown', e => {
    if (!gone && (e.key === 'Escape' || e.key === 'Enter')) done()
  });
})();

(() => {
  const nv = document.getElementById('nv');
  addEventListener('scroll', () => nv.style.setProperty('--tb', Math.max(0, 38 - scrollY) + 'px'), {
    passive: true
  });
  const lg = document.querySelector('nav .logo img.lg');
  if (lg) document.querySelectorAll('img.fl').forEach(i => i.src = lg.src);
})();

(() => {
  const dd = document.querySelector('.dd'),
    b = dd.querySelector('.dd-b');
  const set = o => {
    dd.classList.toggle('open', o);
    b.setAttribute('aria-expanded', o)
  };
  b.addEventListener('click', e => {
    e.stopPropagation();
    set(!dd.classList.contains('open'))
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.dd')) set(false)
  });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') set(false)
  });
  dd.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
  if (matchMedia('(hover:hover) and (min-width:901px)').matches) {
    dd.addEventListener('mouseenter', () => set(true));
    dd.addEventListener('mouseleave', () => set(false))
  }
  const mark = () => dd.classList.toggle('has-act', !!dd.querySelector('.dd-m a.act'));
  addEventListener('scroll', () => requestAnimationFrame(() => requestAnimationFrame(mark)), {
    passive: true
  });
  mark();
})();