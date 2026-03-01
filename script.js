// ==================== PROFESSION:NEXT – TO'LIQ FUNKSIONALLIK ====================

// -------------------- MA'LUMOTLAR --------------------

// Qobiliyatlar
const SKILLS = {
  logical: { name: "Mantiqiy", emoji: "🧮" },
  analytical: { name: "Analitik", emoji: "🔍" },
  creative: { name: "Ijodiy", emoji: "🎨" },
  spatial: { name: "Fazoviy", emoji: "🗺️" },
  verbal: { name: "Verbal", emoji: "📝" },
  mathematical: { name: "Matematik", emoji: "🔢" },
  social: { name: "Ijtimoiy", emoji: "👥" },
  emotional: { name: "Emotsional", emoji: "🧠" },
  communication: { name: "Muloqot", emoji: "💬" },
  empathy: { name: "Empatiya", emoji: "🤝" }
};

// Holland turlari
const HOLLAND_TYPES = {
  R: { name: "Realistic (Amaliy)", emoji: "🔧", desc: "Texnik, amaliy, mexanik" },
  I: { name: "Investigative (Tadqiqotchi)", emoji: "🔬", desc: "Ilmiy, analitik" },
  A: { name: "Artistic (Ijodkor)", emoji: "🎨", desc: "Kreativ, original" },
  S: { name: "Social (Ijtimoiy)", emoji: "🤝", desc: "Yordam beruvchi" },
  E: { name: "Enterprising (Tadbirkor)", emoji: "💼", desc: "Yetakchi, ishonarli" },
  C: { name: "Conventional (An'anaviy)", emoji: "📊", desc: "Tartibli, tizimli" }
};

// O'yinlar
const GAMES = [
  { 
    id: 'maze', emoji: '🧩', title: 'Labirint', xp: 80,
    desc: 'Mantiqiy fikrlash va fazoviy orientatsiya.',
    tags: ['Mantiq', 'Fazoviy'],
    skills: { logical: 80, spatial: 90, analytical: 75 }
  },
  { 
    id: 'memory', emoji: '🧠', title: 'Xotira', xp: 60,
    desc: 'Mos juftliklarni topib, eslab qolish.',
    tags: ['Xotira', 'Diqqat'],
    skills: { logical: 70, analytical: 65 }
  },
  { 
    id: 'colors', emoji: '🎨', title: 'Ranglar', xp: 70,
    desc: 'Rang uygʻunligi va kreativlik.',
    tags: ['Ijodkorlik', 'Dizayn'],
    skills: { creative: 90, spatial: 70 }
  },
  { 
    id: 'quiz', emoji: '❓', title: 'Kasb Quiz', xp: 50,
    desc: 'Qiziqishlaringizga asoslangan test.',
    tags: ['Kasb', 'Tahlil'],
    skills: { verbal: 70, social: 65 }
  }
];

// Kasblar
const PROFESSIONS = [
  { 
    id: 'dev', icon: '💻', name: 'Dasturchi', field: 'IT & Texnologiya',
    holland: ['I', 'R'], match_skills: ['logical', 'analytical'],
    tags: ['JavaScript', 'Python', 'React'], salary: '$60K–$150K',
    years: '3-4 yil', desc: 'Veb-saytlar va mobil ilovalar yaratadi.'
  },
  { 
    id: 'designer', icon: '🎨', name: 'UX/UI Dizayner', field: "San'at & Dizayn",
    holland: ['A', 'S'], match_skills: ['creative', 'spatial'],
    tags: ['Figma', 'Adobe XD', 'UI'], salary: '$50K–$120K',
    years: '2-3 yil', desc: 'Foydalanuvchi interfeyslarini loyihalaydi.'
  },
  { 
    id: 'doctor', icon: '🩺', name: 'Shifokor', field: 'Tibbiyot',
    holland: ['S', 'I'], match_skills: ['analytical', 'empathy'],
    tags: ['Terapiya', 'Diagnostika'], salary: '$80K–$200K',
    years: '6-8 yil', desc: 'Bemorlarni davolaydi va tashxis qoʻyadi.'
  },
  { 
    id: 'teacher', icon: '👩‍🏫', name: "O'qituvchi", field: "Ta'lim",
    holland: ['S', 'A'], match_skills: ['communication', 'social'],
    tags: ['Pedagogika', 'Mentorlik'], salary: '$30K–$70K',
    years: '4 yil', desc: "Bilim va ko'nikmalarni o'rgatadi."
  },
  { 
    id: 'engineer', icon: '⚙️', name: 'Muhandis', field: 'Muhandislik',
    holland: ['R', 'I'], match_skills: ['logical', 'spatial'],
    tags: ['Qurilish', 'Mexanika'], salary: '$55K–$130K',
    years: '4-5 yil', desc: 'Texnik tizimlarni loyihalaydi.'
  },
  { 
    id: 'psychologist', icon: '🧠', name: 'Psixolog', field: 'Ijtimoiy fanlar',
    holland: ['S', 'I'], match_skills: ['empathy', 'communication'],
    tags: ['Psixoterapiya', 'Konsultatsiya'], salary: '$40K–$100K',
    years: '5 yil', desc: "Odamlarning ruhiy salomatligiga yordam beradi."
  },
  { 
    id: 'marketer', icon: '📊', name: 'Marketing mutaxassisi', field: 'Biznes',
    holland: ['E', 'A'], match_skills: ['creative', 'communication'],
    tags: ['SMM', 'SEO', 'Reklama'], salary: '$45K–$110K',
    years: '3-4 yil', desc: 'Mahsulotlarni targʻib qiladi.'
  },
  { 
    id: 'accountant', icon: '🧾', name: 'Buxgalter', field: 'Biznes',
    holland: ['C', 'E'], match_skills: ['analytical', 'mathematical'],
    tags: ['1C', 'Soliqlar'], salary: '$40K–$80K',
    years: '3-4 yil', desc: 'Moliyaviy hisobotlarni yuritadi.'
  }
];

// -------------------- STORE (LocalStorage) --------------------
const Store = {
  getUser: () => JSON.parse(localStorage.getItem('pn_user') || 'null'),
  
  setUser: (u) => localStorage.setItem('pn_user', JSON.stringify(u)),
  
  clearUser: () => localStorage.removeItem('pn_user'),

  createUser: (name, email, role, age) => ({
    id: Date.now().toString(36),
    name, email, role, age: age || null,
    xp: 1250, level: 5, streak: 7,
    completedGames: ['maze', 'colors'],
    viewedProfessions: ['dev', 'designer'],
    savedProfessions: [],
    testResults: {
      holland: null,
      gardner: null,
      temperament: null
    },
    skillProfile: {
      logical: 85, analytical: 78, creative: 72,
      spatial: 75, verbal: 70, mathematical: 68,
      social: 75, emotional: 65, communication: 72,
      empathy: 68
    },
    joinedAt: new Date().toISOString()
  }),

  updateXP: function(amount) {
    const u = this.getUser();
    if (!u) return;
    u.xp += amount;
    u.level = Math.floor(u.xp / 500) + 1;
    this.setUser(u);
    return u;
  },

  completeGame: function(gameId, deltas) {
    const u = this.getUser();
    if (!u) return;
    if (!u.completedGames.includes(gameId)) {
      u.completedGames.push(gameId);
    }
    Object.keys(deltas).forEach(k => {
      if (u.skillProfile[k]) {
        u.skillProfile[k] = Math.min(100, u.skillProfile[k] + deltas[k] * 0.1);
      }
    });
    this.setUser(u);
    return u;
  },

  saveProfession: function(profId) {
    const u = this.getUser();
    if (!u) return;
    if (!u.savedProfessions.includes(profId)) {
      u.savedProfessions.push(profId);
      this.setUser(u);
    }
    return u;
  },

  saveTestResult: function(testType, result) {
    const u = this.getUser();
    if (!u) return;
    u.testResults[testType] = result;
    this.setUser(u);
    return u;
  }
};

// -------------------- UTILS --------------------
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.style.background = type === 'success' ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)';
  toast.style.color = type === 'success' ? '#10b981' : '#f87171';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
}

function showNotification() {
  showToast('🔔 Yangiliklar mavjud emas');
}

function showStatInfo(type) {
  const messages = {
    xp: "XP – tajriba ballari. O'yin o'ynab va vazifalarni bajarib XP yig'ing!",
    games: "O'ynagan o'yinlaringiz soni",
    professions: "Ko'rgan kasblaringiz soni",
    streak: "Ketma-ket kelgan kunlar"
  };
  showToast(messages[type] || "Ma'lumot", 'info');
}

function showSkillInfo() {
  showToast("Qobiliyatlaringiz o'yinlar va testlar asosida shakllanadi");
}

function showGameInfo() {
  showToast("Har bir o'yin ma'lum qobiliyatlarni rivojlantiradi");
}

function exportProfile() {
  const user = Store.getUser();
  const dataStr = JSON.stringify(user, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
  const exportFileDefaultName = `profession_profile_${user.name}.json`;
  const linkElement = document.createElement('a');
  linkElement.setAttribute('href', dataUri);
  linkElement.setAttribute('download', exportFileDefaultName);
  linkElement.click();
  showToast("Profil eksport qilindi! 📥");
}

function resetProgress() {
  if (confirm("Haqiqatan ham barcha progressni o'chirmoqchimisiz?")) {
    const user = Store.getUser();
    const newUser = Store.createUser(user.name, user.email, user.role, user.age);
    Store.setUser(newUser);
    location.reload();
  }
}

function quickAction(type) {
  startTest(type);
}

function getProfessionMatches(skills) {
  return PROFESSIONS.map(p => {
    let total = 0;
    p.match_skills.forEach(skill => {
      total += skills[skill] || 50;
    });
    const match = Math.round(total / p.match_skills.length);
    return { ...p, match };
  }).sort((a, b) => b.match - a.match);
}

function goToSection(sectionId) {
  document.querySelectorAll('.nav-item, .bottom-nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.section === sectionId);
  });
  document.querySelectorAll('.page-section').forEach(el => {
    el.classList.toggle('active', el.id === `section-${sectionId}`);
  });
  
  const user = Store.getUser();
  if (sectionId === 'dashboard') renderDashboard(user);
  else if (sectionId === 'games') renderGames(user);
  else if (sectionId === 'professions') renderProfessions(user);
  else if (sectionId === 'tests') renderTests();
  else if (sectionId === 'profile') renderProfile(user);
  
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// -------------------- RENDER FUNCTIONS --------------------
function renderDashboard(user) {
  if (!user) return;
  
  document.querySelectorAll('.js-user-fullname').forEach(el => el.textContent = user.name);
  document.querySelectorAll('.js-user-level').forEach(el => el.textContent = `Daraja ${user.level}`);
  document.querySelectorAll('.js-user-xp').forEach(el => el.textContent = user.xp);
  document.querySelectorAll('.js-streak').forEach(el => el.textContent = `${user.streak} kun`);
  document.querySelectorAll('.js-streak-num').forEach(el => el.textContent = user.streak);
  document.querySelectorAll('.js-games-count').forEach(el => el.textContent = user.completedGames.length);
  document.querySelectorAll('.js-prof-count').forEach(el => el.textContent = user.viewedProfessions.length);
  document.querySelectorAll('.js-avatar-letter').forEach(el => el.textContent = user.name[0]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Xayrli tong' : hour < 18 ? 'Xayrli kun' : 'Xayrli kech';
  document.querySelectorAll('.js-greeting').forEach(el => {
    el.textContent = `${greeting}, ${user.name.split(' ')[0]}!`;
  });

  // Top professions
  const matches = getProfessionMatches(user.skillProfile).slice(0, 3);
  const profList = document.getElementById('prof-matches');
  if (profList) {
    profList.innerHTML = matches.map(p => `
      <div class="prof-item" onclick="viewProfession('${p.id}')" style="display:flex; align-items:center; gap:12px; padding:12px; border-radius:12px; cursor:pointer">
        <span style="font-size:32px">${p.icon}</span>
        <div style="flex:1">
          <div style="font-weight:700; color:white">${p.name}</div>
          <div style="color:${p.match >= 70 ? '#10b981' : p.match >= 50 ? '#f59e0b' : '#64748b'}; font-size:12px; font-weight:700">${p.match}% mos</div>
        </div>
        <div style="width:50px">
          <div style="height:6px; background:rgba(255,255,255,0.1); border-radius:99px; overflow:hidden">
            <div style="height:100%; width:${p.match}%; background:linear-gradient(90deg, #6366f1, #a855f7); border-radius:99px"></div>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Tasks
  const tasks = [
    { emoji: '🧩', label: "Labirint o'yinini o'yna", xp: 80, done: user.completedGames.includes('maze'), section: 'games' },
    { emoji: '🌍', label: "3 ta kasb o'rgan", xp: 50, done: user.viewedProfessions.length >= 3, section: 'professions' },
    { emoji: '📝', label: "Holland testini topshir", xp: 100, done: !!user.testResults.holland, section: 'tests' }
  ];

  document.getElementById('task-list').innerHTML = tasks.map(t => `
    <div class="task-item ${t.done ? 'done' : ''}">
      <span class="task-emoji">${t.emoji}</span>
      <div class="task-info">
        <div class="task-label">${t.label}</div>
        <div class="task-xp">⚡ +${t.xp} XP</div>
      </div>
      ${t.done ? '<span class="task-badge">✓ Bajarildi</span>' : `<button class="task-link" onclick="goToSection('${t.section}')">Boshlash</button>`}
    </div>
  `).join('');

  document.getElementById('task-count').textContent = `${tasks.filter(t => t.done).length}/${tasks.length}`;
  
  drawRadar(user.skillProfile);
}

function drawRadar(skills) {
  const canvas = document.getElementById('radarCanvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const labels = ['Mantiq', 'Analitik', 'Ijodiy', 'Fazoviy', 'Muloqot', 'Empatiya'];
  const keys = ['logical', 'analytical', 'creative', 'spatial', 'communication', 'empathy'];
  const values = keys.map(k => (skills[k] || 50) / 100);
  
  const w = canvas.width, h = canvas.height;
  const cx = w/2, cy = h/2;
  const r = Math.min(cx, cy) - 40;
  const angleStep = (Math.PI * 2) / labels.length;

  ctx.clearRect(0, 0, w, h);

  // Grid
  for (let i = 1; i <= 4; i++) {
    ctx.beginPath();
    const radius = (r * i) / 4;
    for (let j = 0; j < labels.length; j++) {
      const angle = j * angleStep - Math.PI/2;
      const x = cx + radius * Math.cos(angle);
      const y = cy + radius * Math.sin(angle);
      j === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.stroke();
  }

  // Axes
  for (let i = 0; i < labels.length; i++) {
    const angle = i * angleStep - Math.PI/2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + r * Math.cos(angle), cy + r * Math.sin(angle));
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.stroke();
  }

  // Data
  ctx.beginPath();
  for (let i = 0; i < values.length; i++) {
    const angle = i * angleStep - Math.PI/2;
    const x = cx + r * values[i] * Math.cos(angle);
    const y = cy + r * values[i] * Math.sin(angle);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(99,102,241,0.2)';
  ctx.fill();
  ctx.strokeStyle = '#6366f1';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Labels
  ctx.font = 'bold 11px Nunito';
  ctx.fillStyle = '#64748b';
  ctx.textAlign = 'center';
  for (let i = 0; i < labels.length; i++) {
    const angle = i * angleStep - Math.PI/2;
    const x = cx + (r + 20) * Math.cos(angle);
    const y = cy + (r + 20) * Math.sin(angle) + 4;
    ctx.fillText(labels[i], x, y);
  }
}

function renderGames(user) {
  const grid = document.getElementById('games-grid');
  if (!grid) return;

  grid.innerHTML = GAMES.map(g => `
    <div class="game-card" onclick="openGame('${g.id}')">
      <div class="game-emoji">${g.emoji}</div>
      <div class="game-title">${g.title}</div>
      <div class="game-desc">${g.desc}</div>
      <div class="game-tags">${g.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <div class="game-xp ${user.completedGames.includes(g.id) ? 'completed' : ''}">
        ${user.completedGames.includes(g.id) ? '✅ Bajarildi' : `⚡ +${g.xp} XP`}
      </div>
    </div>
  `).join('');
}

let currentField = 'Barchasi';
let searchQuery = '';

function renderProfessions(user) {
  const grid = document.getElementById('prof-grid');
  if (!grid) return;

  const matches = getProfessionMatches(user.skillProfile);
  const filtered = matches.filter(p => {
    const q = searchQuery.toLowerCase();
    return (!q || p.name.toLowerCase().includes(q) || p.field.toLowerCase().includes(q)) &&
           (currentField === 'Barchasi' || p.field === currentField);
  });

  if (filtered.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:40px; color:#64748b">Hech narsa topilmadi</div>';
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="prof-card" onclick="viewProfession('${p.id}')">
      <div class="prof-emoji">${p.icon}</div>
      <div class="prof-name">${p.name}</div>
      <div class="prof-field">${p.field}</div>
      <div class="match-bar">
        <div class="match-fill ${p.match >= 70 ? 'high' : p.match >= 50 ? 'mid' : 'low'}" style="width:${p.match}%"></div>
      </div>
      <div class="match-pct ${p.match >= 70 ? 'high' : p.match >= 50 ? 'mid' : 'low'}">${p.match}% mos</div>
    </div>
  `).join('');
}

function renderTests() {
  // Tests already rendered in HTML
}

function renderProfile(user) {
  const container = document.getElementById('profile-content');
  if (!container) return;

  const xpProgress = (user.xp % 500) / 500 * 100;
  const skills = [
    { label: 'Mantiqiy', value: user.skillProfile.logical || 50 },
    { label: 'Analitik', value: user.skillProfile.analytical || 50 },
    { label: 'Ijodiy', value: user.skillProfile.creative || 50 },
    { label: 'Muloqot', value: user.skillProfile.communication || 50 },
    { label: 'Empatiya', value: user.skillProfile.empathy || 50 }
  ];

  const savedProfs = user.savedProfessions.map(id => PROFESSIONS.find(p => p.id === id)).filter(Boolean);

  container.innerHTML = `
    <div class="glass-card" style="text-align:center; margin-bottom:20px">
      <div style="width:80px; height:80px; background:linear-gradient(135deg,#6366f1,#a855f7); border-radius:24px; display:flex; align-items:center; justify-content:center; font-size:40px; margin:0 auto 16px">
        ${user.name[0]}
      </div>
      <h2 style="font-size:24px; font-weight:700; margin-bottom:4px">${user.name}</h2>
      <p style="color:#64748b; margin-bottom:20px">${user.email}</p>
      
      <div style="display:flex; justify-content:center; gap:32px; flex-wrap:wrap">
        <div><div style="font-size:28px; font-weight:700">${user.xp}</div><div style="color:#64748b">XP</div></div>
        <div><div style="font-size:28px; font-weight:700">${user.level}</div><div style="color:#64748b">Daraja</div></div>
        <div><div style="font-size:28px; font-weight:700">${user.streak}</div><div style="color:#64748b">Streak</div></div>
      </div>
    </div>

    <div class="glass-card" style="margin-bottom:20px">
      <h3 style="font-size:18px; margin-bottom:16px">🧠 Qobiliyatlar</h3>
      ${skills.map(s => `
        <div style="margin-bottom:12px">
          <div style="display:flex; justify-content:space-between; margin-bottom:4px">
            <span style="color:#94a3b8">${s.label}</span>
            <span style="color:#6366f1; font-weight:700">${Math.round(s.value)}%</span>
          </div>
          <div style="height:8px; background:rgba(255,255,255,0.08); border-radius:99px; overflow:hidden">
            <div style="height:100%; width:${s.value}%; background:linear-gradient(90deg,#6366f1,#a855f7)"></div>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="glass-card" style="margin-bottom:20px">
      <h3 style="font-size:18px; margin-bottom:16px">⭐ Saqlangan kasblar</h3>
      ${savedProfs.length ? savedProfs.map(p => `
        <div onclick="viewProfession('${p.id}')" style="display:flex; align-items:center; gap:12px; padding:8px; border-radius:12px; cursor:pointer; margin-bottom:8px; background:rgba(255,255,255,0.03)">
          <span style="font-size:28px">${p.icon}</span>
          <div style="flex:1">
            <div style="font-weight:600">${p.name}</div>
            <div style="color:#64748b; font-size:12px">${p.field}</div>
          </div>
        </div>
      `).join('') : '<p style="color:#64748b; text-align:center">Hali kasb saqlanmagan</p>'}
    </div>

    <div class="glass-card">
      <h3 style="font-size:18px; margin-bottom:16px">📈 XP Progress</h3>
      <div style="height:10px; background:rgba(255,255,255,0.08); border-radius:99px; overflow:hidden; margin-bottom:8px">
        <div style="height:100%; width:${xpProgress}%; background:linear-gradient(90deg,#6366f1,#a855f7)"></div>
      </div>
      <p style="color:#64748b; font-size:12px; text-align:right">${user.xp % 500} / 500 XP</p>
    </div>
  `;
}

// -------------------- PROFESSION DETAIL --------------------
function viewProfession(id) {
  const user = Store.getUser();
  if (!user) return;
  
  if (!user.viewedProfessions.includes