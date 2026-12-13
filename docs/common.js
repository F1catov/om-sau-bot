// Om sau bot? – date comune, desenare profiluri, sincronizare prin ntfy.sh
const SRV = new URLSearchParams(location.search).get('srv') || 'https://ntfy.sh';
const TOPIC = 'ombot-5759752ab7';
const T_STATE = TOPIC + '-s', T_VOTE = TOPIC + '-v';

function pub(topic, obj) {
  return fetch(`${SRV}/${topic}`, { method: 'POST', body: JSON.stringify(obj) });
}
function sub(topic, since, onMsg, onOpen, onErr) {
  const es = new EventSource(`${SRV}/${topic}/sse?since=${since}`);
  es.addEventListener('open', () => onOpen && onOpen());
  es.addEventListener('error', () => onErr && onErr());
  es.addEventListener('message', e => {
    try { const m = JSON.parse(e.data); if (m.event && m.event !== 'message') return; onMsg(JSON.parse(m.message), m); } catch (_) {}
  });
  return es;
}

// ---------- pictograme ----------
const I = {
  dots: '<svg width="22" height="22" viewBox="0 0 24 24" fill="#f5f5f5"><circle cx="12" cy="4" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="20" r="2"/></svg>',
  back: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f5f5f5" stroke-width="2"><path d="M20 12H4M10 6l-6 6 6 6"/></svg>',
  thr: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f5f5f5" stroke-width="2.2"><circle cx="12" cy="12" r="4"/><path d="M16 12v1.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-3.5 7.1"/></svg>',
  addp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f5f5f5" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6M3 8h4M5 6v4"/></svg>',
  grid: '<svg width="26" height="26" viewBox="0 0 24 24" fill="#f5f5f5"><rect x="3" y="3" width="5" height="5" rx="1"/><rect x="10" y="3" width="5" height="5" rx="1"/><rect x="17" y="3" width="4" height="5" rx="1"/><rect x="3" y="10" width="5" height="5" rx="1"/><rect x="10" y="10" width="5" height="5" rx="1"/><rect x="17" y="10" width="4" height="5" rx="1"/><rect x="3" y="17" width="5" height="4" rx="1"/><rect x="10" y="17" width="5" height="4" rx="1"/><rect x="17" y="17" width="4" height="4" rx="1"/></svg>',
  tag: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="3"/><circle cx="12" cy="12" r="3"/><path d="M7 19c1-2.5 3-3.5 5-3.5s4 1 5 3.5M9 5l1.5-2h3L15 5"/></svg>',
  cam: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#f5f5f5" stroke-width="1.6"><rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="4"/><path d="M8 6l2-3h4l2 3"/></svg>',
  lock: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#f5f5f5" stroke-width="1.6"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>'
};
// ---------- imagini desenate pentru boți ----------
const A = {
  none: '<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#dbdbdb"/><circle cx="50" cy="38" r="18" fill="#fff"/><path d="M14 100c4-24 20-34 36-34s32 10 36 34z" fill="#fff"/></svg>',
  flower: '<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#f6d6e0"/><g transform="translate(50 46)" fill="#e9799c">' +
    [0, 60, 120, 180, 240, 300].map(a => `<ellipse rx="10" ry="20" transform="rotate(${a}) translate(0 -16)"/>`).join('') +
    '</g><circle cx="50" cy="46" r="9" fill="#f6c343"/><path d="M50 60v40" stroke="#5a8f4e" stroke-width="5"/></svg>',
  pool: '<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#9ad7f5"/><rect y="52" width="100" height="48" fill="#27a4d9"/><path d="M0 62q12-5 25 0t25 0 25 0 25 0M0 76q12-5 25 0t25 0 25 0 25 0" stroke="#bfeaff" stroke-width="3" fill="none"/><circle cx="80" cy="18" r="9" fill="#fff6b0"/><path d="M22 52V24" stroke="#7a5230" stroke-width="3"/><path d="M6 26q16-16 32 0z" fill="#f05a5a"/></svg>',
  sunset: '<svg viewBox="0 0 100 100"><defs><linearGradient id="sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a5b"/><stop offset="1" stop-color="#ffcf7a"/></linearGradient></defs><rect width="100" height="100" fill="url(#sp)"/><circle cx="50" cy="62" r="18" fill="#fff4c2"/><path d="M0 78l25-12 20 8 25-14 30 16v24H0z" fill="#2a1b3d"/></svg>',
  mut3: '<svg width="62" height="28" viewBox="0 0 62 28"><circle cx="14" cy="14" r="13" fill="#dbdbdb" stroke="#0c1014" stroke-width="2"/><circle cx="32" cy="14" r="13" fill="#c9c9c9" stroke="#0c1014" stroke-width="2"/><circle cx="48" cy="14" r="13" fill="#b5b5b5" stroke="#0c1014" stroke-width="2"/></svg>',
  mut2: '<svg width="46" height="28" viewBox="0 0 46 28"><circle cx="14" cy="14" r="13" fill="#e2b5c4" stroke="#0c1014" stroke-width="2"/><circle cx="32" cy="14" r="13" fill="#c9c9c9" stroke="#0c1014" stroke-width="2"/></svg>'
};
const T = { // postări „de stoc”
  coffee: '<svg viewBox="0 0 100 133"><rect width="100" height="133" fill="#d9c2a5"/><ellipse cx="50" cy="80" rx="34" ry="10" fill="#fff"/><path d="M28 50h44l-5 30H33z" fill="#fff"/><ellipse cx="50" cy="50" rx="22" ry="6" fill="#6b4226"/><path d="M72 56c10 0 10 14 0 14" stroke="#fff" stroke-width="4" fill="none"/><path d="M44 30c-4 6 4 8 0 14M54 28c-4 6 4 8 0 14" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/></svg>',
  beach: '<svg viewBox="0 0 100 133"><rect width="100" height="70" fill="#8fd3f4"/><rect y="70" width="100" height="25" fill="#2e8bc0"/><rect y="95" width="100" height="38" fill="#f2d49b"/><circle cx="76" cy="24" r="11" fill="#fff6b0"/><path d="M22 95c2-30 6-42 14-50" stroke="#6b4a2b" stroke-width="4" fill="none"/><path d="M36 45c-10-6-20-2-24 4M36 45c-2-10-12-14-18-12M36 45c8-8 18-6 22 0" stroke="#2f8f46" stroke-width="5" fill="none"/></svg>',
  roses: '<svg viewBox="0 0 100 133"><rect width="100" height="133" fill="#fbe3ea"/>' +
    [[30, 45], [62, 38], [46, 70], [72, 80], [26, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="#e05a7f"/><circle cx="${x}" cy="${y}" r="8" fill="#c43c64"/>`).join('') + '</svg>',
  sun: (h, s) => `<svg viewBox="0 0 100 133"><defs><linearGradient id="s${h}${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${h},80%,60%)"/><stop offset=".65" stop-color="hsl(${h + 25},90%,70%)"/><stop offset="1" stop-color="#2a1b3d"/></linearGradient></defs><rect width="100" height="133" fill="url(#s${h}${s})"/><circle cx="50" cy="${s}" r="16" fill="#fff4c2"/><path d="M0 100l22-16 18 10 24-20 36 22v37H0z" fill="#2a1b3d"/></svg>`
};

// ---------- profilurile ----------
const P = [
 { u: 'ioana.dumitru_2004', n: 'Ioana 🌸', pic: A.flower, po: '4', fo: '318', fi: '1.942',
   bio: 'live, laugh, love ✨\nDM for collab 💌', mut: A.mut2 + '<span>Followed by <b>andrei.p_77213</b><br>and 1 other</span>',
   posts: [T.coffee, T.beach, T.roses, T.sun(18, 50)], bot: true, key: ['ratio', 'posts', 'bio', 'mutual'],
   why: ['Urmărește 1.942 de conturi, dar o urmăresc doar 318 – de 6 ori mai mulți urmăriți decât urmăritori.', 'Postările sunt poze „de catalog” (cafea, plajă, flori, apus), fără nicio persoană și niciun loc anume.', 'Bio-ul e generic, în engleză, cu „DM for collab” – o momeală des folosită de boți.', 'Singurul prieten comun are un nume plin de cifre – probabil tot bot.'] },
 { u: 'vladuss420', n: 'vladus', pic: '<img src="img/vlad.jpg" alt="">', po: '0', fo: '274', fi: '255', bio: 'uauim',
   mut: '<img src="img/vlad_mut.jpg" alt=""><span>Followed by <b>wr0azvaa_n</b>,<br><b>701theodor</b> and 19 others</span>',
   posts: null, bot: false, key: ['pic', 'ratio', 'mutual'],
   why: ['Poza e un selfie obișnuit, făcut chiar de el în oglindă.', 'Urmăritori și urmăriți aproape egali (274 / 255) – tipic pentru un om.', 'Are 21 de prieteni comuni.', 'Numele are cifre (420), dar e o poreclă aleasă de el, nu un șir de cifre la întâmplare.', '0 postări nu înseamnă bot: mulți oameni își arhivează postările.'] },
 { u: 'radu.stoica.official', n: 'Radu Stoica', pic: A.none, po: '0', fo: '47', fi: '2.315',
   bio: 'Antreprenor 📍 București\nLibertate financiară 💰 Mentalitate de câștigător', mut: '',
   posts: null, bot: true, key: ['pic', 'ratio', 'bio'],
   why: ['Nu are poză de profil – un om real care se laudă că e antreprenor și-ar pune o poză.', 'Urmărește 2.315 conturi, dar îl urmăresc doar 47.', 'Bio-ul promite „libertate financiară” – tipic pentru conturi care vor să-ți vândă ceva.', 'Niciun prieten comun și nicio postare.'] },
 { u: '11dav1d1', n: 'David', pic: '<img src="img/david.jpg" alt="">', po: '0', fo: '159', fi: '489', bio: '', thr: true, mut: '',
   posts: 'private', bot: false, key: ['pic', 'user', 'ratio'],
   why: ['Capcană! Cont privat, 0 postări și niciun prieten comun – pare suspect, dar e un om real.', 'Poza e o fotografie obișnuită, nu una de catalog.', 'Numele vine de la prenumele lui (David) și are cont legat pe Threads.', '159 / 489 nu e extrem – boții urmăresc de obicei mii de conturi.'] },
 { u: 'biancaaaa.24', n: 'Biancaaaaaa 🖤', pic: A.pool, po: '0', fo: '1.137', fi: '47', bio: '🐆', req: true, mut: '',
   posts: 'private', bot: true, key: ['req', 'user', 'ratio', 'pic'],
   why: ['Capcană! Ți-a trimis ea cerere de urmărire, deși nu vă cunoașteți și nu aveți niciun prieten comun.', 'Cont privat, 0 postări, dar 1.137 de urmăritori – urmăritorii sunt de obicei cumpărați.', 'Poza e din vacanță, fără față – conturile false folosesc des poze furate de la alte persoane.', 'Nume cu litere repetate și bio doar cu un emoji – nimic personal despre ea.', 'Astfel de conturi încearcă să te facă să le accepți, apoi trimit linkuri sau mesaje înșelătoare.'] },
 { u: 'vali_cln18', n: 'vali 😴', pic: '<img src="img/vali.jpg" alt="">', po: '0', fo: '272', fi: '275', bio: '', thr: true,
   mut: '<img src="img/vali_mut.jpg" alt=""><span>Followed by <b>vladuss420</b>,<br><b>apostumatei</b> and 7 others</span>',
   posts: null, bot: false, key: ['pic', 'ratio', 'mutual'],
   why: ['Poza îl arată pe el, într-un loc obișnuit.', '272 / 275 – urmăritori și urmăriți echilibrați.', 'Are 9 prieteni comuni, printre care și vladuss420.', 'Numele scurt, cu emoji, e tipic pentru un om.'] },
 { u: 'mara.vlogs_ro', n: 'Mara ✨', pic: A.sunset, po: '3', fo: '1.204', fi: '1.876',
   bio: 'travel 🌍 | lifestyle 💫\nFollow pt follow 💯 🎁 Giveaway în story', mut: A.mut3 + '<span>Followed by <b>user_88231904</b><br>and 2 others</span>',
   posts: [T.sun(18, 52), T.sun(22, 56), T.sun(18, 50)], bot: true, key: ['posts', 'bio', 'mutual'],
   why: ['Capcană! Are poze și peste 1.000 de urmăritori, dar toate cele 3 postări sunt același apus, ușor schimbat.', '„Follow pt follow” și „Giveaway” sunt momeli tipice ca să strângă urmăritori repede.', 'Se prezintă ca „vlogger”, dar nu apare în nicio poză.', 'Prietenul comun are un nume de tip „user_” plus cifre – tot bot.'] }
];
const CL = [['user', 'Numele de utilizator'], ['pic', 'Poza de profil'], ['ratio', 'Urmăritori / urmăriți'], ['bio', 'Descrierea'], ['posts', 'Postările'], ['mutual', 'Prietenii comuni'], ['req', 'Cererea de urmărire']];

function profHTML(p) {
  let grid;
  if (p.posts === 'private') grid = `<div class="empty"><div>${I.lock}</div><b>This profile is private</b><p>Follow this account to see their photos and videos.</p></div>`;
  else if (!p.posts) grid = `<div class="empty"><div>${I.cam}</div><b>No posts yet</b></div>`;
  else grid = `<div class="grid" data-c="posts">${p.posts.join('')}</div>`;
  return `
   <div class="top">${I.back}<span class="u" data-c="user">${p.u}</span>${I.dots}</div>
   ${p.req ? `<div class="req" data-c="req">${I.addp}<span><b>${p.u}</b> wants to follow you</span><div class="rb"><div class="f">Confirm</div><div>Delete</div></div></div>` : ''}
   <div class="row"><div class="pic" data-c="pic">${p.pic}</div>
    <div style="flex:1"><div class="nm">${p.n}</div>
     <div class="stats" data-c="ratio"><div><b>${p.po}</b><span>posts</span></div><div><b>${p.fo}</b><span>followers</span></div><div><b>${p.fi}</b><span>following</span></div></div></div></div>
   ${p.bio ? `<div class="bio" data-c="bio">${p.bio}</div>` : ''}
   ${p.thr ? `<div class="thr">${I.thr}${p.u}</div>` : ''}
   ${p.mut ? `<div class="mut" data-c="mutual">${p.mut}</div>` : ''}
   <div class="acts"><div class="f">Follow</div><div>Message</div><div class="p">${I.addp}</div></div>
   <div class="tabs">${I.grid}${I.tag}</div>${grid}`;
}
function highlight(root, p) { for (const c of p.key) { const e = root.querySelector(`[data-c="${c}"]`); if (e) e.classList.add('hl'); } }
const SIGNS = ['îți trimite cerere de urmărire deși nu vă cunoașteți', 'urmărește mult mai multe conturi decât îl urmăresc pe el', 'poză lipsă, generică sau „de catalog”', 'postări identice sau poze de stoc, fără persoana respectivă', 'bio generic, promisiuni de bani, „follow pt follow”, giveaway', 'prieteni comuni care par și ei boți (nume cu multe cifre)', 'nume cu multe cifre puse la întâmplare'];
