// ==========================================
// KONFIGURACJA SUPABASE (Z ZABEZPIECZENIEM)
// ==========================================
const SUPABASE_URL = 'https://zigguuemntpxtorrldne.supabase.co';
const SUPABASE_KEY = 'sb_publishable_V7vel9JcpoRPDqNe73RCWg_g-uHa86g';

let supabaseClient = null;
if (window.supabase && typeof window.supabase.createClient === 'function') {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
} else {
  console.error('BŁĄD: Biblioteka Supabase nie załadowała się przed app.js!');
}

document.addEventListener('DOMContentLoaded', async () => {
  const checkSupabase = () => {
    if (!supabaseClient) {
      alert('Błąd konfiguracji: Brak skryptu Supabase nad app.js w tym pliku HTML!');
      return false;
    }
    return true;
  };

  // 1. SPRAWDZANIE ZALOGOWANEGO UŻYTKOWNIKA
  let currentUser = null;
  let accountType = '';

  if (supabaseClient) {
    try {
      const { data: { user } } = await supabaseClient.auth.getUser();
      if (user) {
        currentUser = user.user_metadata?.username || user.email.split('@')[0];
        accountType = user.user_metadata?.account_type || '';
      }
    } catch (err) {
      console.error('Auth check error:', err);
    }
  }

  const nav = document.querySelector('nav');
  if (nav && currentUser) {
    const loginLink = nav.querySelector('a[href="login.html"]');
    if (loginLink) {
      loginLink.textContent = 'USER: ' + currentUser.toUpperCase();
      loginLink.href = '#';
      loginLink.title = 'Click to logout';
      loginLink.addEventListener('click', async (e) => {
        e.preventDefault();
        if (confirm('Logout from ' + currentUser + '?')) {
          await supabaseClient.auth.signOut();
          window.location.reload();
        }
      });
    }
  }

  // 2. LOGOWANIE (login.html)
  const loginForm = document.querySelector('form[action="index.html"]');
  if (loginForm && document.getElementById('password') && !document.getElementById('name')) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!checkSupabase()) return;

      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;

      const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
      if (error) {
        alert('Login failed: ' + error.message);
      } else {
        window.location.href = 'index.html';
      }
    });
  }

  // 3. REJESTRACJA Z BLOKADĄ DUPLIKATÓW (createaccount.html)
  const regForm = document.querySelector('form[action="login.html"]');
  if (regForm && document.getElementById('name')) {
    const typeBoxes = [document.getElementById('t1'), document.getElementById('t2'), document.getElementById('t3')].filter(Boolean);
    typeBoxes.forEach(box => {
      box.addEventListener('change', () => {
        if (box.checked) {
          typeBoxes.forEach(other => { if (other !== box) other.checked = false; });
        }
      });
    });

    regForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!checkSupabase()) return;

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;

      if (password.length < 12) {
        alert('Password must contain at least 12 characters!');
        return;
      }

      const checkedType = typeBoxes.find(b => b.checked);
      if (!checkedType) {
        alert('Please select a Type Of Account!');
        return;
      }

      const selectedType = checkedType.id === 't3' ? 'Read-only' : (checkedType.id === 't1' ? 'Student' : 'Adult Novice');

      const { data, error } = await supabaseClient.auth.signUp({
        email: email,
        password: password,
        options: {
          data: { 
            username: name,
            account_type: selectedType
          }
        }
      });

      if (error) {
        alert('Registration error: ' + error.message);
      } else if (data.user && data.user.identities && data.user.identities.length === 0) {
        alert('Error: An account with this email already exists!');
      } else {
        alert('Account created for ' + name + '! Logging in...');
        window.location.href = 'index.html';
      }
    });
  }

  // 4. DODAWANIE PUBLICZNEGO ARTYKUŁU Z OPISEM Z #bio (add.html)
  const addForm = document.querySelector('form');
  if (addForm && document.getElementById('article-title')) {
    let tags = ['#community'];
    const plusBtn = document.querySelector('.plus-action');
    if (plusBtn) {
      plusBtn.addEventListener('click', () => {
        const tag = prompt('Enter tag (e.g. linux, security, python):');
        if (tag) {
          const cleanTag = tag.startsWith('#') ? tag : '#' + tag.replace(/\s+/g, '');
          tags.push(cleanTag);
          plusBtn.textContent = '+   Add Tag (' + tags.join(' ') + ')';
        }
      });
    }

    addForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!checkSupabase()) return;

      if (accountType === 'Read-only') {
        alert('Read-only accounts cannot publish articles.');
        return;
      }

      const title = document.getElementById('article-title').value.trim();
      const bioEl = document.getElementById('bio');
      const description = bioEl ? bioEl.value.trim() : 'No description provided.';

      const author = currentUser || 'Anonymous';
      const verified = !!currentUser;

      const { error } = await supabaseClient.from('articles').insert([{
        title: title,
        description: description,
        author: author,
        verified: verified,
        tag: tags.join(' ')
      }]);

      if (error) {
        alert('Error publishing article: ' + error.message);
      } else {
        window.location.href = 'index.html';
      }
    });
  }

  // 5. WYŚWIETLANIE PUBLICZNYCH ARTYKUŁÓW Z OPISEM (index.html)
  const searchInput = document.querySelector('.search-box input');
  if (searchInput && !document.getElementById('iso-search')) {
    const firstArticle = document.querySelector('.article');
    
    if (supabaseClient && firstArticle) {
      const { data: saved, error } = await supabaseClient
        .from('articles')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Supabase fetch error:', error.message);
      } else if (saved && saved.length > 0) {
        saved.forEach(art => {
          const div = document.createElement('div');
          div.className = 'article';
          const dateStr = new Date(art.created_at).toLocaleDateString();
          
          div.innerHTML = `
            <a href="#" class="article-title">${escapeHTML(art.title)}</a>
            <p class="article-desc" style="color: #cccccc; margin: 6px 0 8px 0; font-size: 15px; line-height: 1.4;">${escapeHTML(art.description)}</p>
            <div class="article-meta">by <a href="#">${escapeHTML(art.author)}</a> 
              ${art.verified ? '<span class="verified">&#10004;</span>' : ''}<br>
              ${dateStr} &bull; 0 Comments &bull; ${escapeHTML(art.tag)}
            </div>`;
          firstArticle.parentNode.insertBefore(div, firstArticle);
        });
      }
    }

    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll('.article').forEach(art => {
        art.style.display = art.innerText.toLowerCase().includes(q) ? 'block' : 'none';
      });
    });
  }

  // 6. TERMINAL WEBOS (studio.html)
  const terminalBox = document.querySelector('.terminal-box');
  if (terminalBox) {
    terminalBox.innerHTML = '<div>Terminal Hacking Studio Codespace IDE</div>' +
      '<div>[Hacking Studio 2026]</div>' +
      '<div>LTS (web) 2.8.1v &mdash; Type <b>help</b> for commands</div>' +
      '<div id="term-output" style="margin-top: 16px; color: #e0e0e0; font-size: 16px;"></div>' +
      '<div style="display:flex; align-items:center; margin-top: 12px; color: #ffffff;">' +
      '<span style="margin-right: 8px;">$&gt;</span>' +
      '<input type="text" id="term-input" autocomplete="off" spellcheck="false" style="background:transparent; border:none; color:#6aa84f; font-family:inherit; font-size:18px; width:100%; margin:0; padding:0; outline:none;">' +
      '</div>';

    const termInput = document.getElementById('term-input');
    const termOutput = document.getElementById('term-output');
    terminalBox.addEventListener('click', () => termInput.focus());
    termInput.focus();

    const commands = {
      help: 'Available commands: help, ls, whoami, neofetch, date, iso, clear',
      ls: 'index.html  login.html  createaccount.html  add.html  pages.html  studio.html  academy.html  legal.html  iso.html  404.html  app.js  manifest.json',
      whoami: () => currentUser || 'guest@hs-platform',
      date: () => new Date().toString(),
      iso: 'METAISO.net archive mounted at /iso.html (50 families, 100 releases, SHA-256 verified).',
      neofetch: 'OS: Hacking Studio WebOS 2.8.1 LTS | Kernel: Elephant Engine 2026 | Shell: hs-sh | Host: GitHub Pages'
    };

    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const raw = termInput.value.trim();
        const cmd = raw.toLowerCase();
        termInput.value = '';
        if (!raw) return;

        const line = document.createElement('div');
        line.innerHTML = '<span style="color:#b833b8;">$&gt; ' + escapeHTML(raw) + '</span>';
        termOutput.appendChild(line);

        if (cmd === 'clear') {
          termOutput.innerHTML = '';
          return;
        }

        const resp = document.createElement('div');
        resp.style.marginBottom = '8px';
        if (commands[cmd]) {
          resp.textContent = typeof commands[cmd] === 'function' ? commands[cmd]() : commands[cmd];
        } else {
          resp.textContent = 'hs-sh: command not found: ' + cmd + '. Type help.';
        }
        termOutput.appendChild(resp);
      }
    });
  }

  // 7. ACADEMY GROUP (academy.html)
  const academyInput = document.querySelector('input[placeholder="XXXX - XXXX"]');
  if (academyInput) {
    const form = academyInput.closest('form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = academyInput.value.trim();
      if (code.length < 4) {
        alert('Please enter a valid group code (e.g. HS26 - 9012).');
        return;
      }
      localStorage.setItem('hs_academy', code);
      alert('Joined Academy Group: ' + code);
      window.location.reload();
    });
    const savedGroup = localStorage.getItem('hs_academy');
    const statusP = document.querySelector('p strong');
    if (savedGroup && statusP) {
      statusP.textContent = 'Assigned to Academy Group: ' + savedGroup;
      statusP.style.color = '#6aa84f';
    }
  }
});

function escapeHTML(str) {
  return String(str).replace(/[&<>'"]/g, tag => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[tag]));
}
