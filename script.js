// Theme toggle with persistence
(function () {
  const themeToggle = document.getElementById('themeToggle');
  const stored = localStorage.getItem('theme');
  if (stored === 'dark') document.documentElement.classList.add('dark');
  updateToggleIcon();

  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateToggleIcon();
  });

  function updateToggleIcon() {
    const isDark = document.documentElement.classList.contains('dark');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    themeToggle.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }
})();

// Dynamic QR (no external deps) using Google Chart API
(function () {
  const qrImg = document.getElementById('qrImage');
  if (!qrImg) return;
  const url = 'https://wa.me/5030000';
  const qrUrl = `https://chart.googleapis.com/chart?cht=qr&chs=180x180&chl=${encodeURIComponent(url)}&choe=UTF-8`;
  qrImg.src = qrUrl;
})();

// Footer year
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

// Comments with profanity/+18 filter (basic ES/EN list)
(function () {
  const form = document.getElementById('commentForm');
  const nameEl = document.getElementById('name');
  const commentEl = document.getElementById('comment');
  const errorEl = document.getElementById('commentError');
  const listEl = document.getElementById('commentsList');
  if (!form) return;

  const banned = new Set([
    // Spanish common insults and +18 terms (non-exhaustive, normalized lowercase)
    'puta','puto','put4','pendejo','pendeja','estupido','estúpido','idiota','imbecil','imbécil','cabron','cabrón','mierda','mrd','caca','cagada','perra','perro','zorra','z0rra','coño','verga','verg4','naco','culero','culera','pedo','chingar','chingada','chingado','chingadera','chingaderas','chingue','chingues','coger','cogida','sexo','sexual','pornografia','pornografía','porno','xxx','xvideos','redtube','hentai','violacion','violación','violador','violadora','nude','nudes','desnudo','desnuda','desnudos','teta','tetas','chichi','chichis','pezon','pezón','pito','polla','pene','vagina','ano','anal','oral',
    // English
    'fuck','shit','bitch','asshole','bastard','dick','cock','pussy','cum','semen','boobs','boob','nipple','porn','rape','rapist','nude','nudes','nsfw','xxx'
  ]);

  function normalize(text) {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}+/gu, '')
      .replace(/[^a-z0-9ñáéíóúü\s]/gi, '');
  }

  function containsBanned(text) {
    const tokens = normalize(text).split(/\s+/).filter(Boolean);
    for (const token of tokens) {
      if (banned.has(token)) return true;
    }
    // simple substring check to catch joined words
    const flat = normalize(text);
    for (const word of banned) {
      if (flat.includes(word)) return true;
    }
    return false;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorEl.textContent = '';
    const name = nameEl.value.trim();
    const comment = commentEl.value.trim();
    if (!name || !comment) {
      errorEl.textContent = 'Por favor completa nombre y comentario.';
      return;
    }
    if (containsBanned(name) || containsBanned(comment)) {
      errorEl.textContent = 'Tu comentario contiene palabras no permitidas. Por favor, modifícalo.';
      return;
    }

    const item = document.createElement('li');
    const header = document.createElement('div');
    const meta = document.createElement('div');
    const content = document.createElement('p');
    header.className = 'comment-name';
    meta.className = 'comment-date';
    content.className = 'comment-text';
    header.textContent = name;
    meta.textContent = new Date().toLocaleString();
    content.textContent = comment;
    item.appendChild(header);
    item.appendChild(meta);
    item.appendChild(content);
    listEl.prepend(item);

    form.reset();
  });
})();


