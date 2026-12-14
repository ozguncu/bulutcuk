(function () {
  'use strict';

  const STORAGE_KEY = 'bulut_akademi_state_v1';
  const ISLANDS = window.BULUT_ISLANDS || [];
  const STICKERS = window.BULUT_STICKERS || [];

  // -------------------------------------------------------
  // 1. State Management
  // -------------------------------------------------------
  function defaultState() {
    return {
      childName: '',
      stars: 0,
      unlockedStickers: STICKERS.length ? [STICKERS[0].id] : [],
      completedRounds: {}, // { island_1: { cards: 0, quiz: 0, grammar: 0, phonics: 0 } }
      masteredWords: {},   // { "mother": 2 }
      weakWords: {},       // { "sharpener": { en, tr, emoji, misses } }
      soundOn: true,
      slowSpeech: true
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore quota errors in private mode
    }
    updateHeader();
  }

  // -------------------------------------------------------
  // 2. Utilities
  // -------------------------------------------------------
  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getStickerById(id) {
    return STICKERS.find(s => s.id === id) || STICKERS[0];
  }

  function getAllWords() {
    const all = [];
    ISLANDS.forEach(isl => {
      (isl.words || []).forEach(w => all.push(w));
    });
    return all;
  }

  // -------------------------------------------------------
  // 3. Audio & Speech Engine (iPad Safari + Desktop Friendly)
  // -------------------------------------------------------
  const AudioEngine = {
    ctx: null,
    voices: [],
    unlocked: false,

    initVoices() {
      if (!('speechSynthesis' in window)) return;
      const load = () => {
        this.voices = window.speechSynthesis.getVoices() || [];
      };
      load();
      window.speechSynthesis.onvoiceschanged = load;
    },

    unlock() {
      if (this.unlocked) return;
      this.unlocked = true;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          this.ctx = new AC();
          if (this.ctx.state === 'suspended') this.ctx.resume();
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          gain.gain.value = 0.001;
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start();
          osc.stop(this.ctx.currentTime + 0.05);
        }
      } catch (e) {}

      try {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance('');
          u.volume = 0;
          window.speechSynthesis.speak(u);
        }
      } catch (e) {}
    },

    pickEnglishVoice() {
      if (!this.voices.length && 'speechSynthesis' in window) {
        this.voices = window.speechSynthesis.getVoices() || [];
      }
      const preferred = ['Samantha', 'Karen', 'Daniel', 'Google US English', 'Google UK English Female', 'Moira', 'Tessa'];
      for (const name of preferred) {
        const found = this.voices.find(v => v.name && v.name.includes(name));
        if (found) return found;
      }
      return this.voices.find(v => v.lang && v.lang.toLowerCase().startsWith('en-us'))
          || this.voices.find(v => v.lang && v.lang.toLowerCase().startsWith('en-gb'))
          || this.voices.find(v => v.lang && v.lang.toLowerCase().startsWith('en'))
          || null;
    },

    speakEn(text) {
      if (!text || !('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        const voice = this.pickEnglishVoice();
        if (voice) u.voice = voice;
        u.lang = voice ? voice.lang : 'en-US';
        u.rate = state.slowSpeech ? 0.78 : 0.96;
        u.pitch = 1.05;
        window.speechSynthesis.speak(u);
      } catch (e) {}
    },

    playTone(type) {
      if (!state.soundOn) return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!this.ctx) this.ctx = new AC();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const now = this.ctx.currentTime;

        const playNote = (freq, start, dur, wave = 'sine', vol = 0.16) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = wave;
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.001, start);
          gain.gain.exponentialRampToValueAtTime(vol, start + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(start);
          osc.stop(start + dur + 0.02);
        };

        if (type === 'ok') {
          playNote(523.25, now, 0.14, 'triangle', 0.16);
          playNote(659.25, now + 0.09, 0.16, 'triangle', 0.16);
          playNote(783.99, now + 0.18, 0.25, 'sine', 0.18);
        } else if (type === 'wrong') {
          playNote(310, now, 0.16, 'sine', 0.12);
          playNote(255, now + 0.12, 0.22, 'sine', 0.12);
        } else if (type === 'pop') {
          playNote(600, now, 0.08, 'sine', 0.12);
        } else if (type === 'fanfare') {
          const notes = [523.25, 659.25, 783.99, 1046.5];
          notes.forEach((n, idx) => playNote(n, now + idx * 0.1, 0.3, 'triangle', 0.17));
        }
      } catch (e) {}
    }
  };

  AudioEngine.initVoices();

  // -------------------------------------------------------
  // 4. Confetti Engine
  // -------------------------------------------------------
  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#FF85B3', '#7CC8FA', '#FFE066', '#9BE8B8', '#CDB4FF', '#FFA8C5'];
    const pieces = Array.from({ length: 75 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      r: 5 + Math.random() * 7,
      c: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.2
    }));

    let frames = 0;
    function tick() {
      frames++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.65);
        ctx.restore();
      });
      if (frames < 120) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  // -------------------------------------------------------
  // 5. Header & Navigation
  // -------------------------------------------------------
  const mainView = document.getElementById('main-view');

  function updateHeader() {
    const starEl = document.getElementById('header-stars');
    const stEl = document.getElementById('header-stickers');
    const speedEl = document.getElementById('speed-label');
    const soundEl = document.getElementById('btn-sound-toggle');

    if (starEl) starEl.textContent = state.stars;
    if (stEl) stEl.textContent = `${state.unlockedStickers.length}/${STICKERS.length}`;
    if (speedEl) speedEl.textContent = state.slowSpeech ? '🐢 Yavaş' : '🐇 Normal';
    if (soundEl) soundEl.textContent = state.soundOn ? '🔊' : '🔇';
  }

  function recordRoundComplete(islandId, modeKey) {
    if (!state.completedRounds[islandId]) {
      state.completedRounds[islandId] = { cards: 0, quiz: 0, grammar: 0, phonics: 0 };
    }
    state.completedRounds[islandId][modeKey] = (state.completedRounds[islandId][modeKey] || 0) + 1;
    saveState();
  }

  function getIslandProgress(island) {
    const rec = state.completedRounds[island.id] || {};
    let done = 0;
    if (rec.cards > 0) done++;
    if (rec.quiz > 0) done++;
    if (rec.grammar > 0) done++;
    if (rec.phonics > 0) done++;
    return Math.round((done / 4) * 100);
  }

  // -------------------------------------------------------
  // 6. HOME VIEW (5 Islands Map)
  // -------------------------------------------------------
  function renderHome() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const mascot = getStickerById('bulut_classic');
    const greetName = state.childName ? `Merhaba ${esc(state.childName)}!` : 'Merhaba Bulut Kaşifi!';
    const weakList = Object.values(state.weakWords || {}).sort((a, b) => b.misses - a.misses);

    let rescueHtml = '';
    if (weakList.length > 0) {
      rescueHtml = `
        <div class="rescue-banner">
          <div>
            <strong>🌟 Bulut Kurtarma Turu Hazır!</strong>
            <div style="font-size:0.9rem;color:#7B6B8D;margin-top:2px;">
              Zorlandığın ${weakList.length} kelimeyi tekrar edip ekstra yıldız kazanabilirsin!
            </div>
          </div>
          <button id="btn-home-rescue" class="btn-primary">🚀 Kurtarma Turu</button>
        </div>
      `;
    }

    const islandsHtml = ISLANDS.map(isl => {
      const m = getStickerById(isl.mascotId);
      const pct = getIslandProgress(isl);
      return `
        <div class="island-card" data-island="${esc(isl.id)}" style="background: linear-gradient(160deg, #FFFFFF 35%, ${esc(isl.bgSoft)} 100%);">
          <div class="island-top">
            <div class="island-mascot">${m.svg}</div>
            <div>
              <span class="island-badge" style="background:${esc(isl.color)}44;">${esc(isl.bulletins)}</span>
              <h2 class="island-title">${esc(isl.icon)} ${esc(isl.title)}</h2>
              <p class="island-sub">${esc(isl.subtitle)}</p>
            </div>
          </div>
          <div class="island-meta">
            <span class="meta-chip">🃏 ${isl.words.length} Kelime</span>
            <span class="meta-chip">🚂 ${isl.sentences.length} Cümle</span>
            <span class="meta-chip">🎵 ${isl.phonics.length} Ses</span>
          </div>
          <div class="island-progress-wrap" title="Ada İlerlemesi: %${pct}">
            <div class="island-progress-fill" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    }).join('');

    mainView.innerHTML = `
      <section class="hero-banner">
        <div id="hero-mascot-tap" class="hero-mascot" title="Bana dokun!">${mascot.svg}</div>
        <div class="hero-text">
          <h1>${greetName} ☁️✨</h1>
          <p>Bir ada seç, oyunları tamamla ve <strong>Sürpriz Çıkartma Paketleri</strong> kazan!</p>
        </div>
      </section>

      ${rescueHtml}

      <h2 class="section-title">🗺️ Macera Adaları</h2>
      <div class="islands-grid">
        ${islandsHtml}
      </div>
    `;

    const heroTap = document.getElementById('hero-mascot-tap');
    if (heroTap) {
      heroTap.addEventListener('click', () => {
        AudioEngine.playTone('pop');
        const cheers = ['Hello! Let us play!', 'You are a star!', 'Great job!', 'Let us learn English!'];
        AudioEngine.speakEn(cheers[Math.floor(Math.random() * cheers.length)]);
      });
    }

    const rescueBtn = document.getElementById('btn-home-rescue');
    if (rescueBtn) {
      rescueBtn.addEventListener('click', () => {
        AudioEngine.playTone('pop');
        startRescueQuiz();
      });
    }

    mainView.querySelectorAll('.island-card').forEach(card => {
      card.addEventListener('click', () => {
        AudioEngine.playTone('pop');
        renderIslandHub(card.getAttribute('data-island'));
      });
    });
  }

  // -------------------------------------------------------
  // 7. ISLAND HUB (4 Game Modes)
  // -------------------------------------------------------
  function renderIslandHub(islandId) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const isl = ISLANDS.find(i => i.id === islandId);
    if (!isl) return renderHome();
    const mascot = getStickerById(isl.mascotId);
    const rec = state.completedRounds[isl.id] || {};

    mainView.innerHTML = `
      <div class="view-nav">
        <button id="btn-back-home" class="btn-ghost">⬅️ Adalara Dön</button>
        <span class="island-badge" style="background:${esc(isl.color)}55;font-size:0.95rem;padding:6px 14px;">
          ${esc(isl.bulletins)}
        </span>
      </div>

      <section class="hero-banner" style="background: linear-gradient(135deg, #FFFFFF 45%, ${esc(isl.bgSoft)} 100%);">
        <div class="hero-mascot">${mascot.svg}</div>
        <div class="hero-text">
          <h1>${esc(isl.icon)} ${esc(isl.title)}</h1>
          <p>${esc(isl.subtitle)}</p>
        </div>
      </section>

      <div class="modes-grid">
        <div class="mode-card" data-mode="cards">
          <div class="mode-icon" style="background:#EAF6FF;">🃏</div>
          <h3>1. Bulut Kartları</h3>
          <p>Kelimeleri dinle, kartı çevir ve Türkçe anlamıyla örnek cümlesini keşfet!</p>
          <span class="mode-tag">${rec.cards ? `✅ ${rec.cards} tur tamamlandı` : 'Önce buradan başla!'}</span>
        </div>

        <div class="mode-card" data-mode="quiz">
          <div class="mode-icon" style="background:#FFF0F6;">🎧</div>
          <h3>2. Dinle ve Yakala</h3>
          <p>İngilizce sesi dinle, doğru görseli bul! Yanlış yaparsan Bulutçuk sana ipucu verir.</p>
          <span class="mode-tag">${rec.quiz ? `✅ ${rec.quiz} tur tamamlandı` : '6 soruluk eğlenceli tur'}</span>
        </div>

        <div class="mode-card" data-mode="grammar">
          <div class="mode-icon" style="background:#F3EBFF;">🚂</div>
          <h3>3. Cümle Treni</h3>
          <p>Kelime bulutlarını doğru sıraya diz ve İngilizce cümle kurmayı öğren!</p>
          <span class="mode-tag">${rec.grammar ? `✅ ${rec.grammar} tur tamamlandı` : 'Gramer yapbozu'}</span>
        </div>

        <div class="mode-card" data-mode="phonics">
          <div class="mode-icon" style="background:#FFF8DE;">🎵</div>
          <h3>4. Ses Avı (Fonetik)</h3>
          <p>Kafiyeli kelimeleri ve kısa sesleri kulağınla yakala!</p>
          <span class="mode-tag">${rec.phonics ? `✅ ${rec.phonics} tur tamamlandı` : 'Fonetik oyunu'}</span>
        </div>
      </div>
    `;

    document.getElementById('btn-back-home').addEventListener('click', () => {
      AudioEngine.playTone('pop');
      renderHome();
    });

    mainView.querySelectorAll('.mode-card').forEach(c => {
      c.addEventListener('click', () => {
        AudioEngine.playTone('pop');
        const mode = c.getAttribute('data-mode');
        if (mode === 'cards') startFlashcards(isl);
        else if (mode === 'quiz') startQuiz(isl);
        else if (mode === 'grammar') startGrammar(isl);
        else if (mode === 'phonics') startPhonics(isl);
      });
    });
  }

  // -------------------------------------------------------
  // 8. MODE 1: BULUT KARTLARI (3D Flashcards)
  // -------------------------------------------------------
  function startFlashcards(isl) {
    const categories = ['Hepsi', ...Array.from(new Set(isl.words.map(w => w.cat)))];
    let selectedCat = 'Hepsi';
    let deck = shuffle(isl.words).slice(0, Math.min(8, isl.words.length));
    let idx = 0;
    let flipped = false;

    function rebuildDeck() {
      const filtered = selectedCat === 'Hepsi' ? isl.words : isl.words.filter(w => w.cat === selectedCat);
      deck = shuffle(filtered).slice(0, Math.min(8, filtered.length));
      idx = 0;
      flipped = false;
      render();
    }

    function render() {
      const w = deck[idx];
      const pct = Math.round(((idx) / deck.length) * 100);

      const pillsHtml = categories.length > 2 ? `
        <div class="cat-pills">
          ${categories.map(cat => `
            <button class="cat-pill ${cat === selectedCat ? 'active' : ''}" data-cat="${esc(cat)}">${esc(cat)}</button>
          `).join('')}
        </div>
      ` : '';

      mainView.innerHTML = `
        <div class="view-nav">
          <button id="btn-back-hub" class="btn-ghost">⬅️ ${esc(isl.title)}</button>
          <span style="font-weight:700;color:#7B6B8D;">🃏 Bulut Kartları</span>
        </div>

        <div class="game-box">
          ${pillsHtml}
          <div class="progress-bar-row">
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <div class="progress-label">${idx + 1} / ${deck.length}</div>
          </div>

          <div class="flashcard-scene" id="fc-scene">
            <div class="flashcard ${flipped ? 'flipped' : ''}" id="fc-card">
              <div class="fc-face fc-front">
                <div class="fc-emoji">${esc(w.emoji)}</div>
                <div class="fc-en">${esc(w.en)}</div>
                <button id="btn-fc-speak-front" class="btn-secondary" style="margin-top:10px;">🔊 Dinle</button>
                <div class="fc-tap-hint">👆 Türkçesini görmek için karta dokun</div>
              </div>
              <div class="fc-face fc-back">
                <div class="fc-tr">${esc(w.tr)}</div>
                <div class="fc-example">${esc(w.example)}</div>
                <div class="fc-example-tr">${esc(w.exampleTr)}</div>
                <button id="btn-fc-speak-ex" class="btn-secondary" style="margin-top:12px;">🔊 Cümleyi Dinle</button>
                <div class="fc-tap-hint">👆 Ön yüz için karta dokun</div>
              </div>
            </div>
          </div>

          <div class="fc-actions">
            <button id="btn-fc-again" class="btn-ghost">🔄 Tekrar Et</button>
            <button id="btn-fc-know" class="btn-mint">⭐ Öğrendim!</button>
          </div>
        </div>
      `;

      AudioEngine.speakEn(w.en);

      document.getElementById('btn-back-hub').addEventListener('click', () => renderIslandHub(isl.id));

      mainView.querySelectorAll('.cat-pill').forEach(p => {
        p.addEventListener('click', () => {
          selectedCat = p.getAttribute('data-cat');
          rebuildDeck();
        });
      });

      const cardEl = document.getElementById('fc-card');
      document.getElementById('fc-scene').addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        flipped = !flipped;
        cardEl.classList.toggle('flipped', flipped);
        AudioEngine.playTone('pop');
      });

      document.getElementById('btn-fc-speak-front').addEventListener('click', (e) => {
        e.stopPropagation();
        AudioEngine.speakEn(w.en);
      });

      document.getElementById('btn-fc-speak-ex').addEventListener('click', (e) => {
        e.stopPropagation();
        AudioEngine.speakEn(w.example);
      });

      document.getElementById('btn-fc-again').addEventListener('click', () => {
        AudioEngine.playTone('pop');
        deck.push(w);
        idx++;
        flipped = false;
        render();
      });

      document.getElementById('btn-fc-know').addEventListener('click', () => {
        AudioEngine.playTone('ok');
        state.masteredWords[w.en] = (state.masteredWords[w.en] || 0) + 1;
        idx++;
        flipped = false;
        if (idx >= deck.length) {
          recordRoundComplete(isl.id, 'cards');
          openMysteryPack(4, `${isl.title} - Bulut Kartlarını bitirdin!`, () => renderIslandHub(isl.id));
        } else {
          render();
        }
      });
    }

    render();
  }

  // -------------------------------------------------------
  // 9. MODE 2: DİNLE VE YAKALA (Anti-Spam Spaced Quiz)
  // -------------------------------------------------------
  function startQuiz(isl, customWords = null) {
    const isRescue = Array.isArray(customWords);
    const pool = isRescue ? customWords : isl.words;
    const allDistractors = isRescue ? getAllWords() : isl.words;
    const queue = shuffle(pool).slice(0, Math.min(6, pool.length));
    const totalInitial = queue.length;
    let cleared = 0;
    let locked = false;
    let showWordText = false;
    let feedback = null; // { type: 'good'|'retry', text: '' }

    function buildOptions(target) {
      const others = shuffle(allDistractors.filter(w => w.en !== target.en && w.tr !== target.tr)).slice(0, 3);
      return shuffle([target, ...others]);
    }

    let currentOptions = buildOptions(queue[0]);

    function render() {
      const target = queue[0];
      const pct = Math.min(100, Math.round((cleared / totalInitial) * 100));
      const miniMascot = getStickerById('bulut_book');

      const fbHtml = feedback ? `
        <div class="feedback-bubble ${feedback.type}">
          <div class="feedback-mini-mascot">${miniMascot.svg}</div>
          <div>${feedback.text}</div>
        </div>
      ` : '';

      mainView.innerHTML = `
        <div class="view-nav">
          <button id="btn-back-hub" class="btn-ghost">⬅️ ${isRescue ? 'Ana Sayfa' : esc(isl.title)}</button>
          <span style="font-weight:700;color:#7B6B8D;">${isRescue ? '🚀 Bulut Kurtarma Turu' : '🎧 Dinle ve Yakala'}</span>
        </div>

        <div class="game-box">
          <div class="progress-bar-row">
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <div class="progress-label">${cleared} / ${totalInitial}</div>
          </div>

          <div class="quiz-prompt-box">
            <div style="font-size:0.95rem;color:#7B6B8D;margin-bottom:10px;">
              Sesi dinle ve doğru kartı seç!
            </div>
            <button id="btn-quiz-speak" class="quiz-big-speaker" title="Dinle">🔊</button>
            <div class="quiz-word-reveal">
              ${showWordText ? esc(target.en) : '<button id="btn-toggle-word" class="btn-ghost" style="font-size:0.86rem;padding:6px 14px;min-height:36px;">👁️ Yazılışını Göster</button>'}
            </div>
          </div>

          <div class="options-grid">
            ${currentOptions.map((opt, i) => `
              <button class="option-btn" data-idx="${i}">
                <span class="opt-emoji">${esc(opt.emoji)}</span>
                <span>${esc(opt.tr)}</span>
              </button>
            `).join('')}
          </div>

          ${fbHtml}
        </div>
      `;

      AudioEngine.speakEn(target.en);

      document.getElementById('btn-back-hub').addEventListener('click', () => {
        if (isRescue) renderHome();
        else renderIslandHub(isl.id);
      });

      document.getElementById('btn-quiz-speak').addEventListener('click', () => {
        AudioEngine.speakEn(target.en);
      });

      const toggleBtn = document.getElementById('btn-toggle-word');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          showWordText = true;
          render();
        });
      }

      mainView.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (locked) return;
          const chosen = currentOptions[Number(btn.getAttribute('data-idx'))];

          if (chosen.en === target.en) {
            locked = true;
            btn.classList.add('correct');
            AudioEngine.playTone('ok');
            state.stars += 1;
            state.masteredWords[target.en] = (state.masteredWords[target.en] || 0) + 1;
            if (state.weakWords[target.en]) {
              state.weakWords[target.en].misses -= 1;
              if (state.weakWords[target.en].misses <= 0) {
                delete state.weakWords[target.en];
              }
            }
            saveState();

            feedback = {
              type: 'good',
              text: `<strong>Harika! ✨</strong> "${esc(target.en)}" = <strong>${esc(target.tr)}</strong>! (${esc(target.example)})`
            };
            const fbContainer = mainView.querySelector('.feedback-bubble');
            if (fbContainer) fbContainer.remove();
            mainView.querySelector('.game-box').insertAdjacentHTML('beforeend', `
              <div class="feedback-bubble good">
                <div class="feedback-mini-mascot">${miniMascot.svg}</div>
                <div>${feedback.text}</div>
              </div>
            `);

            setTimeout(() => {
              queue.shift();
              cleared++;
              locked = false;
              showWordText = false;
              feedback = null;

              if (queue.length === 0) {
                if (!isRescue) recordRoundComplete(isl.id, 'quiz');
                openMysteryPack(5, isRescue ? 'Kurtarma Turunu başardın!' : `${isl.title} - Dinle ve Yakala bitti!`, () => {
                  if (isRescue) renderHome();
                  else renderIslandHub(isl.id);
                });
              } else {
                currentOptions = buildOptions(queue[0]);
                render();
              }
            }, 1150);
          } else {
            // ANTI-SPAM: cooldown + clear Turkish coaching + re-queue target 2 cards later!
            locked = true;
            btn.classList.add('wrong');
            AudioEngine.playTone('wrong');

            if (!state.weakWords[target.en]) {
              state.weakWords[target.en] = { en: target.en, tr: target.tr, emoji: target.emoji, misses: 0 };
            }
            state.weakWords[target.en].misses += 1;
            saveState();

            // Re-insert this tricky word 2 slots later so guessing doesn't skip learning
            if (!queue.slice(1).some(q => q.en === target.en)) {
              const insertPos = Math.min(queue.length, 3);
              queue.splice(insertPos, 0, target);
            }

            showWordText = true;
            feedback = {
              type: 'retry',
              text: `Küçük bir ipucu 💡 Seçtiğin kart <strong>"${esc(chosen.en)}" (${esc(chosen.tr)})</strong> demekti. Biz <strong>"${esc(target.en)}"</strong> kelimesini arıyoruz, tekrar dinleyelim!`
            };

            const existingFb = mainView.querySelector('.feedback-bubble');
            if (existingFb) existingFb.remove();
            mainView.querySelector('.game-box').insertAdjacentHTML('beforeend', `
              <div class="feedback-bubble retry">
                <div class="feedback-mini-mascot">${miniMascot.svg}</div>
                <div>${feedback.text}</div>
              </div>
            `);

            const revealEl = mainView.querySelector('.quiz-word-reveal');
            if (revealEl) revealEl.textContent = target.en;

            setTimeout(() => {
              AudioEngine.speakEn(target.en);
              locked = false;
            }, 780);
          }
        });
      });
    }

    render();
  }

  function startRescueQuiz() {
    const weakArr = Object.values(state.weakWords || {}).sort((a, b) => b.misses - a.misses);
    if (!weakArr.length) return renderHome();
    const all = getAllWords();
    const enriched = weakArr.map(w => all.find(x => x.en === w.en) || Object.assign({ example: w.en, exampleTr: w.tr }, w));
    startQuiz(null, enriched);
  }

  // -------------------------------------------------------
  // 10. MODE 3: CÜMLE TRENİ (Grammar Sentence Builder)
  // -------------------------------------------------------
  function startGrammar(isl) {
    const questions = shuffle(isl.sentences).slice(0, Math.min(5, isl.sentences.length));
    let qIdx = 0;
    let pool = [];
    let chosen = [];
    let feedback = null;
    let solved = false;

    function loadQuestion() {
      const q = questions[qIdx];
      pool = shuffle(q.tokens.map((t, i) => ({ id: i, text: t })));
      chosen = [];
      feedback = null;
      solved = false;
    }

    loadQuestion();

    function render() {
      const q = questions[qIdx];
      const pct = Math.round((qIdx / questions.length) * 100);
      const mascot = getStickerById('bulut_school');

      const trackHtml = chosen.length
        ? chosen.map((item, i) => `<button class="word-tile placed" data-remove="${i}">${esc(item.text)}</button>`).join('')
        : `<span class="train-placeholder">🚂 Aşağıdaki kelime bulutlarına sırayla dokun!</span>`;

      const poolHtml = pool.map(item => {
        const isUsed = chosen.some(c => c.id === item.id);
        return `<button class="word-tile ${isUsed ? 'used' : ''}" data-add="${item.id}">${esc(item.text)}</button>`;
      }).join('');

      const fbHtml = feedback ? `
        <div class="feedback-bubble ${feedback.type}">
          <div class="feedback-mini-mascot">${mascot.svg}</div>
          <div>${feedback.text}</div>
        </div>
      ` : '';

      mainView.innerHTML = `
        <div class="view-nav">
          <button id="btn-back-hub" class="btn-ghost">⬅️ ${esc(isl.title)}</button>
          <span style="font-weight:700;color:#7B6B8D;">🚂 Cümle Treni</span>
        </div>

        <div class="game-box" style="text-align:center;">
          <div class="progress-bar-row">
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <div class="progress-label">${qIdx + 1} / ${questions.length}</div>
          </div>

          <span class="grammar-tag">✨ ${esc(q.grammarTag)}</span>
          <div class="sentence-tr-prompt">"${esc(q.tr)}"</div>

          <div class="train-track">${trackHtml}</div>
          <div class="word-pool">${poolHtml}</div>

          <div class="fc-actions">
            ${!solved ? `
              <button id="btn-clear-train" class="btn-ghost">🧹 Temizle</button>
              <button id="btn-check-train" class="btn-primary">✨ Kontrol Et</button>
            ` : `
              <button id="btn-hear-sent" class="btn-secondary">🔊 Tekrar Dinle</button>
              <button id="btn-next-sent" class="btn-mint">➡️ Devam Et</button>
            `}
          </div>

          ${fbHtml}
        </div>
      `;

      document.getElementById('btn-back-hub').addEventListener('click', () => renderIslandHub(isl.id));

      mainView.querySelectorAll('[data-add]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (solved) return;
          const id = Number(btn.getAttribute('data-add'));
          const item = pool.find(p => p.id === id);
          if (item && !chosen.some(c => c.id === id)) {
            AudioEngine.playTone('pop');
            chosen.push(item);
            feedback = null;
            render();
          }
        });
      });

      mainView.querySelectorAll('[data-remove]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (solved) return;
          const remIdx = Number(btn.getAttribute('data-remove'));
          AudioEngine.playTone('pop');
          chosen.splice(remIdx, 1);
          feedback = null;
          render();
        });
      });

      const clearBtn = document.getElementById('btn-clear-train');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          chosen = [];
          feedback = null;
          render();
        });
      }

      const checkBtn = document.getElementById('btn-check-train');
      if (checkBtn) {
        checkBtn.addEventListener('click', () => {
          const built = chosen.map(c => c.text).join(' ');
          if (chosen.length < q.tokens.length) {
            AudioEngine.playTone('wrong');
            feedback = { type: 'retry', text: 'Tüm kelime bulutlarını trene yerleştir bakalım! 🚂' };
            render();
            return;
          }
          if (built === q.en) {
            solved = true;
            state.stars += 2;
            saveState();
            AudioEngine.playTone('ok');
            AudioEngine.speakEn(q.en);
            feedback = { type: 'good', text: `<strong>Süper cümle! 🎉</strong> ${esc(q.en)}` };
            render();
          } else {
            AudioEngine.playTone('wrong');
            feedback = { type: 'retry', text: `Az kaldı! İpucu 💡 ${esc(q.hint)}` };
            render();
          }
        });
      }

      const hearBtn = document.getElementById('btn-hear-sent');
      if (hearBtn) hearBtn.addEventListener('click', () => AudioEngine.speakEn(q.en));

      const nextBtn = document.getElementById('btn-next-sent');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          qIdx++;
          if (qIdx >= questions.length) {
            recordRoundComplete(isl.id, 'grammar');
            openMysteryPack(5, `${isl.title} - Cümle Trenini tamamladın!`, () => renderIslandHub(isl.id));
          } else {
            loadQuestion();
            render();
          }
        });
      }
    }

    render();
  }

  // -------------------------------------------------------
  // 11. MODE 4: SES AVI (Phonics)
  // -------------------------------------------------------
  function startPhonics(isl) {
    const questions = shuffle(isl.phonics);
    let idx = 0;
    let answered = false;
    let feedback = null;
    let currentOpts = shuffle(questions[0].options);

    function render() {
      const q = questions[idx];
      const pct = Math.round((idx / questions.length) * 100);
      const mascot = getStickerById('bulut_music');
      const isSpeakTarget = q.targetWord && !q.targetWord.includes(' ');

      const fbHtml = feedback ? `
        <div class="feedback-bubble ${feedback.type}">
          <div class="feedback-mini-mascot">${mascot.svg}</div>
          <div>${feedback.text}</div>
        </div>
      ` : '';

      mainView.innerHTML = `
        <div class="view-nav">
          <button id="btn-back-hub" class="btn-ghost">⬅️ ${esc(isl.title)}</button>
          <span style="font-weight:700;color:#7B6B8D;">🎵 Ses Avı (Fonetik)</span>
        </div>

        <div class="game-box" style="text-align:center;">
          <div class="progress-bar-row">
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <div class="progress-label">${idx + 1} / ${questions.length}</div>
          </div>

          <span class="grammar-tag" style="background:#FFF3CC;color:#9C6D00;">🎵 ${esc(q.group)}</span>
          <div class="sentence-tr-prompt" style="font-size:1.25rem;">${esc(q.promptTr)}</div>

          ${isSpeakTarget ? `
            <div style="margin-bottom:18px;">
              <button id="btn-ph-target" class="btn-secondary">
                🔊 ${esc(q.targetEmoji)} ${esc(q.targetWord)}
              </button>
            </div>
          ` : ''}

          <div class="phonics-options">
            ${currentOpts.map((o, i) => `
              <div class="phonics-card" data-pcard="${i}">
                <div style="font-size:2.6rem;">${esc(o.emoji)}</div>
                <div class="phonics-word">${esc(o.word)}</div>
                <div style="display:flex;gap:8px;margin-top:4px;">
                  <button class="btn-ghost" data-pspeak="${i}" style="padding:6px 12px;min-height:38px;">🔊 Dinle</button>
                  <button class="btn-primary" data-ppick="${i}" style="padding:6px 16px;min-height:38px;font-size:0.95rem;">Seç</button>
                </div>
              </div>
            `).join('')}
          </div>

          ${fbHtml}

          ${answered ? `
            <div style="margin-top:16px;">
              <button id="btn-ph-next" class="btn-mint">➡️ Sonraki Soru</button>
            </div>
          ` : ''}
        </div>
      `;

      if (isSpeakTarget) {
        AudioEngine.speakEn(q.targetWord);
        document.getElementById('btn-ph-target').addEventListener('click', () => AudioEngine.speakEn(q.targetWord));
      }

      document.getElementById('btn-back-hub').addEventListener('click', () => renderIslandHub(isl.id));

      mainView.querySelectorAll('[data-pspeak]').forEach(btn => {
        btn.addEventListener('click', () => {
          const o = currentOpts[Number(btn.getAttribute('data-pspeak'))];
          AudioEngine.speakEn(o.word);
        });
      });

      mainView.querySelectorAll('[data-ppick]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (answered) return;
          const pickIdx = Number(btn.getAttribute('data-ppick'));
          const o = currentOpts[pickIdx];
          const card = mainView.querySelector(`[data-pcard="${pickIdx}"]`);

          if (o.isCorrect) {
            answered = true;
            state.stars += 2;
            saveState();
            AudioEngine.playTone('ok');
            AudioEngine.speakEn(o.word);
            feedback = { type: 'good', text: `<strong>Harika kulak! 🎵</strong> ${esc(q.explanationTr)}` };
            render();
            const okCard = mainView.querySelector(`[data-pcard="${pickIdx}"]`);
            if (okCard) okCard.classList.add('correct');
          } else {
            AudioEngine.playTone('wrong');
            AudioEngine.speakEn(o.word);
            if (card) {
              card.classList.add('wrong');
              setTimeout(() => card.classList.remove('wrong'), 500);
            }
            feedback = { type: 'retry', text: `Hmm, <strong>"${esc(o.word)}"</strong> kelimesini tekrar dinle ve diğerlerine de kulak ver! 🎧` };
            const existing = mainView.querySelector('.feedback-bubble');
            if (existing) existing.remove();
            mainView.querySelector('.game-box').insertAdjacentHTML('beforeend', `
              <div class="feedback-bubble retry">
                <div class="feedback-mini-mascot">${mascot.svg}</div>
                <div>${feedback.text}</div>
              </div>
            `);
          }
        });
      });

      const nextBtn = document.getElementById('btn-ph-next');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          idx++;
          answered = false;
          feedback = null;
          if (idx >= questions.length) {
            recordRoundComplete(isl.id, 'phonics');
            openMysteryPack(4, `${isl.title} - Ses Avını tamamladın!`, () => renderIslandHub(isl.id));
          } else {
            currentOpts = shuffle(questions[idx].options);
            render();
          }
        });
      }
    }

    render();
  }

  // -------------------------------------------------------
  // 12. STICKER ALBUM & MYSTERY CLOUD PACK
  // -------------------------------------------------------
  function renderAlbum() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const lockedCount = STICKERS.filter(s => !state.unlockedStickers.includes(s.id)).length;
    const canBuyPack = state.stars >= 10 && lockedCount > 0;

    const slotsHtml = STICKERS.map(st => {
      const unlocked = state.unlockedStickers.includes(st.id);
      const rarityLabel = st.rarity === 'efsane' ? '👑 Efsane' : (st.rarity === 'nadir' ? '💎 Nadir' : '⭐ Sevimli');
      return `
        <div class="sticker-slot ${unlocked ? 'unlocked' : 'locked'}" data-sticker="${esc(st.id)}">
          <div class="sticker-art">${st.svg}</div>
          <div class="sticker-name">${unlocked ? esc(st.name) : '???'}</div>
          <span class="sticker-rarity ${esc(st.rarity)}">${unlocked ? rarityLabel : '🔒 Kilitli'}</span>
        </div>
      `;
    }).join('');

    mainView.innerHTML = `
      <div class="view-nav">
        <button id="btn-back-home" class="btn-ghost">⬅️ Adalara Dön</button>
        <span style="font-weight:700;color:#D44782;">🎀 Çıkartma Albümüm</span>
      </div>

      <div class="album-header-bar">
        <div>
          <h2 style="margin:0 0 4px;">☁️ Bulutçuk ve Arkadaşları (${state.unlockedStickers.length}/${STICKERS.length})</h2>
          <p style="margin:0;color:#7B6B8D;font-size:0.92rem;">Açık çıkartmalara dokunursan sana İngilizce tezahürat yaparlar!</p>
        </div>
        <button id="btn-buy-pack" class="btn-primary" ${canBuyPack ? '' : 'disabled style="opacity:0.55;cursor:not-allowed;"'}>
          ${lockedCount === 0 ? '🎉 Hepsini Topladın!' : '🎁 10 ⭐ Sürpriz Paket Aç'}
        </button>
      </div>

      <div id="album-cheer-banner"></div>
      <div class="stickers-grid">${slotsHtml}</div>
    `;

    document.getElementById('btn-back-home').addEventListener('click', () => {
      AudioEngine.playTone('pop');
      renderHome();
    });

    const buyBtn = document.getElementById('btn-buy-pack');
    if (buyBtn && canBuyPack) {
      buyBtn.addEventListener('click', () => {
        state.stars -= 10;
        saveState();
        openMysteryPack(0, 'Yıldızlarınla Sürpriz Bulut Paketi aldın!', () => renderAlbum());
      });
    }

    mainView.querySelectorAll('.sticker-slot.unlocked').forEach(slot => {
      slot.addEventListener('click', () => {
        const st = getStickerById(slot.getAttribute('data-sticker'));
        AudioEngine.playTone('ok');
        AudioEngine.speakEn(st.enCheer);
        const banner = document.getElementById('album-cheer-banner');
        if (banner) {
          banner.innerHTML = `
            <div class="feedback-bubble good" style="margin:0 0 16px;">
              <div class="feedback-mini-mascot">${st.svg}</div>
              <div><strong>${esc(st.name)} diyor ki:</strong> "${esc(st.enCheer)}" — <em>${esc(st.trCheer)}</em> ✨</div>
            </div>
          `;
        }
      });
    });
  }

  function openMysteryPack(starsEarned, reasonText, onDone) {
    if (starsEarned > 0) {
      state.stars += starsEarned;
      saveState();
    }
    const modal = document.getElementById('pack-modal');
    const stage = document.getElementById('pack-stage');
    const locked = STICKERS.filter(s => !state.unlockedStickers.includes(s.id));

    modal.classList.remove('hidden');
    AudioEngine.playTone('fanfare');
    launchConfetti();

    stage.innerHTML = `
      <h2 style="margin:0 0 6px;">🎉 Tebrikler! 🎉</h2>
      <p style="margin:0 0 8px;color:#7B6B8D;">${esc(reasonText)}</p>
      ${starsEarned > 0 ? `<div class="star-badge" style="margin-bottom:10px;">+${starsEarned} ⭐ Kazandın!</div>` : ''}
      <div id="btn-open-parcel" class="mystery-parcel" title="Paketi açmak için dokun!">🎁</div>
      <p style="font-weight:700;color:#D44782;margin:4px 0 12px;">👆 Sürpriz Bulut Paketini açmak için dokun!</p>
    `;

    document.getElementById('btn-open-parcel').addEventListener('click', () => {
      AudioEngine.playTone('fanfare');
      launchConfetti();

      if (locked.length > 0) {
        const won = locked[Math.floor(Math.random() * locked.length)];
        state.unlockedStickers.push(won.id);
        saveState();
        AudioEngine.speakEn(won.enCheer);

        stage.innerHTML = `
          <span class="grammar-tag" style="background:#FFF0F6;color:#D44782;">✨ YENİ ÇIKARTMA AÇILDI! ✨</span>
          <div class="revealed-sticker">${won.svg}</div>
          <h2 style="margin:6px 0 4px;">${esc(won.name)}</h2>
          <p style="margin:0 0 18px;color:#7B6B8D;">"${esc(won.enCheer)}" — ${esc(won.trCheer)}</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button id="btn-pack-album" class="btn-secondary">🎀 Albüme Bak</button>
            <button id="btn-pack-continue" class="btn-primary">✨ Devam Et</button>
          </div>
        `;

        document.getElementById('btn-pack-album').addEventListener('click', () => {
          modal.classList.add('hidden');
          renderAlbum();
        });
        document.getElementById('btn-pack-continue').addEventListener('click', () => {
          modal.classList.add('hidden');
          if (onDone) onDone();
        });
      } else {
        state.stars += 5;
        saveState();
        const trophy = getStickerById('bulut_rainbow_trophy');
        AudioEngine.speakEn('You collected all stickers! Amazing!');
        stage.innerHTML = `
          <div class="revealed-sticker">${trophy.svg}</div>
          <h2 style="margin:6px 0 6px;">Tüm Çıkartmalar Tamam! 👑</h2>
          <p style="margin:0 0 16px;color:#7B6B8D;">Sana ekstra <strong>+5 ⭐</strong> hediye! Yeni bültenlerle yeni çıkartmalar gelecek!</p>
          <button id="btn-pack-continue" class="btn-primary">✨ Harika!</button>
        `;
        document.getElementById('btn-pack-continue').addEventListener('click', () => {
          modal.classList.add('hidden');
          if (onDone) onDone();
        });
      }
    });
  }

  // -------------------------------------------------------
  // 13. PARENT DASHBOARD (Math Gate + Weak Words + Backup)
  // -------------------------------------------------------
  function openParentModal() {
    const modal = document.getElementById('parent-modal');
    const body = document.getElementById('parent-body');
    modal.classList.remove('hidden');

    const a = 6 + Math.floor(Math.random() * 6);
    const b = 5 + Math.floor(Math.random() * 6);
    const ans = a + b;

    body.innerHTML = `
      <div class="parent-section" style="text-align:center;">
        <h3>🔒 Veli Doğrulaması</h3>
        <p style="color:#7B6B8D;margin-top:0;">Devam etmek için işlemi çözün: <strong>${a} + ${b} = ?</strong></p>
        <input id="parent-gate-input" type="number" inputmode="numeric" class="parent-input" style="max-width:160px;text-align:center;" placeholder="Cevap" />
        <div>
          <button id="btn-gate-enter" class="btn-secondary">Giriş Yap</button>
        </div>
        <div id="gate-err" style="color:#D94B80;margin-top:8px;font-weight:600;"></div>
      </div>
    `;

    const checkGate = () => {
      const val = Number(document.getElementById('parent-gate-input').value);
      if (val === ans) {
        renderParentDashboard();
      } else {
        document.getElementById('gate-err').textContent = 'Yanlış cevap, tekrar deneyin.';
      }
    };

    document.getElementById('btn-gate-enter').addEventListener('click', checkGate);
    document.getElementById('parent-gate-input').addEventListener('keydown', e => {
      if (e.key === 'Enter') checkGate();
    });
  }

  function renderParentDashboard() {
    const body = document.getElementById('parent-body');
    const weakList = Object.values(state.weakWords || {}).sort((a, b) => b.misses - a.misses);
    const masteredCount = Object.keys(state.masteredWords || {}).length;
    const totalWords = getAllWords().length;

    const weakHtml = weakList.length
      ? weakList.map(w => `
          <div class="weak-word-row">
            <span>${esc(w.emoji)} <strong>${esc(w.en)}</strong> — ${esc(w.tr)}</span>
            <span class="weak-count">${w.misses} hata</span>
          </div>
        `).join('')
      : '<p style="color:#4A8F6B;margin:4px 0;">Şu an zorlandığı kayıtlı kelime yok! 🌟</p>';

    body.innerHTML = `
      <div class="parent-section">
        <h3>👧 Öğrenci İsmi</h3>
        <div style="display:flex;gap:8px;">
          <input id="p-name-input" type="text" class="parent-input" style="margin:0;" value="${esc(state.childName)}" placeholder="Örn: Gülce" />
          <button id="btn-save-name" class="btn-secondary" style="padding:8px 16px;">Kaydet</button>
        </div>
      </div>

      <div class="parent-section">
        <h3>📊 Genel İlerleme</h3>
        <div style="display:flex;gap:10px;flex-wrap:wrap;font-size:0.94rem;">
          <span class="meta-chip">⭐ Yıldız: <strong>${state.stars}</strong></span>
          <span class="meta-chip">🎀 Çıkartma: <strong>${state.unlockedStickers.length}/${STICKERS.length}</strong></span>
          <span class="meta-chip">📚 Öğrenilen Kelime: <strong>${masteredCount}/${totalWords}</strong></span>
        </div>
      </div>

      <div class="parent-section">
        <h3>🎯 Zayıf Kelimeler (Tekrar Önerilenler)</h3>
        ${weakHtml}
        ${weakList.length ? `
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button id="btn-parent-rescue" class="btn-primary" style="font-size:0.92rem;padding:8px 16px;">🚀 Kurtarma Turu Başlat</button>
            <button id="btn-clear-weak" class="btn-ghost" style="font-size:0.88rem;padding:8px 14px;">Listeyi Temizle</button>
          </div>
        ` : ''}
      </div>

      <div class="parent-section">
        <h3>💾 Cihazlar Arası Yedekleme (iPad ↔ PC/Mac)</h3>
        <p style="font-size:0.86rem;color:#7B6B8D;margin-top:0;">
          İlerlemeyi ve çıkartmaları başka bir cihaza aktarmak için yedek indirip yükleyebilirsiniz.
        </p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="btn-export-json" class="btn-secondary" style="font-size:0.9rem;padding:8px 14px;">⬇️ Yedek İndir</button>
          <label class="btn-ghost" style="display:inline-flex;align-items:center;font-size:0.9rem;cursor:pointer;">
            ⬆️ Yedek Yükle
            <input id="input-import-json" type="file" accept=".json" style="display:none;" />
          </label>
          <button id="btn-reset-all" class="btn-ghost" style="color:#C93A73;border-color:#FFC2D6;font-size:0.88rem;">🗑️ Sıfırla</button>
        </div>
      </div>
    `;

    document.getElementById('btn-save-name').addEventListener('click', () => {
      state.childName = document.getElementById('p-name-input').value.trim();
      saveState();
      renderHome();
      alert('İsim kaydedildi!');
    });

    const rescueBtn = document.getElementById('btn-parent-rescue');
    if (rescueBtn) {
      rescueBtn.addEventListener('click', () => {
        document.getElementById('parent-modal').classList.add('hidden');
        startRescueQuiz();
      });
    }

    const clearWeakBtn = document.getElementById('btn-clear-weak');
    if (clearWeakBtn) {
      clearWeakBtn.addEventListener('click', () => {
        state.weakWords = {};
        saveState();
        renderParentDashboard();
      });
    }

    document.getElementById('btn-export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'bulut-akademisi-yedek.json';
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById('input-import-json').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result);
          state = Object.assign(defaultState(), imported);
          saveState();
          renderParentDashboard();
          renderHome();
          alert('Yedek başarıyla yüklendi!');
        } catch (err) {
          alert('Geçersiz yedek dosyası.');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('btn-reset-all').addEventListener('click', () => {
      if (confirm('Tüm yıldızlar, ilerleme ve çıkartmalar sıfırlanacak. Emin misiniz?')) {
        state = defaultState();
        saveState();
        renderParentDashboard();
        renderHome();
      }
    });
  }

  // -------------------------------------------------------
  // 14. App Initialization & Event Wiring
  // -------------------------------------------------------
  function init() {
    const welcomeMascot = document.getElementById('welcome-mascot');
    if (welcomeMascot) {
      welcomeMascot.innerHTML = getStickerById('bulut_classic').svg;
    }

    document.getElementById('btn-start-app').addEventListener('click', () => {
      AudioEngine.unlock();
      AudioEngine.playTone('fanfare');
      AudioEngine.speakEn('Welcome! Let us play!');
      document.getElementById('welcome-overlay').classList.add('hidden');
    });

    document.getElementById('btn-home-logo').addEventListener('click', () => {
      AudioEngine.playTone('pop');
      renderHome();
    });

    document.getElementById('btn-open-album').addEventListener('click', () => {
      AudioEngine.playTone('pop');
      renderAlbum();
    });

    document.getElementById('btn-speed-toggle').addEventListener('click', () => {
      state.slowSpeech = !state.slowSpeech;
      saveState();
      AudioEngine.playTone('pop');
      AudioEngine.speakEn(state.slowSpeech ? 'Slow voice' : 'Normal voice');
    });

    document.getElementById('btn-sound-toggle').addEventListener('click', () => {
      state.soundOn = !state.soundOn;
      saveState();
      if (state.soundOn) AudioEngine.playTone('pop');
    });

    document.getElementById('btn-parent-panel').addEventListener('click', () => {
      openParentModal();
    });

    document.getElementById('btn-close-parent').addEventListener('click', () => {
      document.getElementById('parent-modal').classList.add('hidden');
    });

    updateHeader();
    renderHome();
  }

  init();
})();
