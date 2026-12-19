(function () {
  'use strict';

  const STORAGE_KEY = 'bulut_akademi_state_v1';
  const ISLANDS = window.BULUT_ISLANDS || [];
  const STICKERS = window.BULUT_STICKERS || [];

  // -------------------------------------------------------
  // 1. State Management (localStorage - persists on iPad/PC)
  // -------------------------------------------------------
  function defaultState() {
    return {
      childName: '',
      stars: 0,
      packCharge: 0,       // Fills toward packCost to earn 1 Mystery Sticker Pack
      packCost: 25,        // Configurable in Parent Panel: 15 (Kolay), 25 (Dengeli), 40 (Zorlu)
      unlockedStickers: STICKERS.length ? [STICKERS[0].id] : [],
      completedRounds: {}, // { island_1: { cards: 0, quiz: 0, grammar: 0, phonics: 0 } }
      masteredWords: {},   // Flashcard learned { "mother": 1 }
      quizMastered: {},    // Quiz mastered { "island_1::mother": true }
      solvedSentences: {}, // Grammar solved { "island_1::I am seven years old.": true }
      solvedPhonics: {},   // Phonics solved { "island_1::0": true }
      weakWords: {},       // { "sharpener": { en, tr, emoji, misses } }
      soundOn: true,
      slowSpeech: true,
      flashcardOpenMode: true // Default: clear open learning mode; user can toggle 3D flip mode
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
    } catch (e) {}
    updateHeader();
  }

  function earnStars(amount) {
    if (!amount || amount <= 0) return;
    state.stars += amount;
    state.packCharge = (state.packCharge || 0) + amount;
    saveState();
  }

  function getReadyPacksCount() {
    const cost = state.packCost || 25;
    return Math.floor((state.packCharge || 0) / cost);
  }

  function getLockedStickers() {
    return STICKERS.filter(s => !state.unlockedStickers.includes(s.id));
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

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast-bar');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function makeClozeSentence(wordObj) {
    if (!wordObj || !wordObj.example) return null;
    const escapedWord = wordObj.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp('\\b' + escapedWord + '\\b', 'i');
    if (!regex.test(wordObj.example)) return null;
    return wordObj.example.replace(regex, '_____');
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
  // 5. Header & Mastery Calculators
  // -------------------------------------------------------
  const mainView = document.getElementById('main-view');

  function updateHeader() {
    const starEl = document.getElementById('header-stars');
    const stEl = document.getElementById('header-stickers');
    const speedEl = document.getElementById('speed-label');
    const soundEl = document.getElementById('btn-sound-toggle');

    if (starEl) starEl.textContent = state.stars;
    if (stEl) {
      const ready = getReadyPacksCount();
      const locked = getLockedStickers().length;
      stEl.textContent = (ready > 0 && locked > 0)
        ? `${state.unlockedStickers.length}/${STICKERS.length} 🎁`
        : `${state.unlockedStickers.length}/${STICKERS.length}`;
    }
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

  function getIslandStats(isl) {
    const wordsTotal = isl.words.length;
    const wordsDone = isl.words.filter(w => state.quizMastered[`${isl.id}::${w.en}`]).length;
    const sentTotal = isl.sentences.length;
    const sentDone = isl.sentences.filter(s => state.solvedSentences[`${isl.id}::${s.en}`]).length;
    const phTotal = isl.phonics.length;
    const phDone = isl.phonics.filter((p, idx) => state.solvedPhonics[`${isl.id}::${idx}`]).length;
    const total = wordsTotal + sentTotal + phTotal;
    const done = wordsDone + sentDone + phDone;
    return {
      wordsDone, wordsTotal,
      sentDone, sentTotal,
      phDone, phTotal,
      pct: total ? Math.round((done / total) * 100) : 0
    };
  }

  function renderPackMeterHtml(btnId) {
    const cost = state.packCost || 25;
    const charge = state.packCharge || 0;
    const ready = getReadyPacksCount();
    const lockedCount = getLockedStickers().length;
    const curFill = Math.min(cost, charge);
    const pct = Math.min(100, Math.round((curFill / cost) * 100));

    if (lockedCount === 0) {
      return `
        <div class="pack-meter-card">
          <div class="pack-meter-left">
            <div class="pack-meter-title">
              <span>👑 Tüm Çıkartmalar Tamamlandı!</span>
              <span>${STICKERS.length}/${STICKERS.length}</span>
            </div>
            <div class="pack-meter-track"><div class="pack-meter-fill" style="width:100%"></div></div>
          </div>
          <button id="${btnId}" class="btn-secondary">🎀 Albüme Bak</button>
        </div>
      `;
    }

    const remaining = Math.max(0, cost - charge);
    return `
      <div class="pack-meter-card">
        <div class="pack-meter-left">
          <div class="pack-meter-title">
            <span>🎁 Sürpriz Çıkartma Paketi</span>
            <span>${ready > 0 ? `${ready} Paket Hazır!` : `${charge} / ${cost} ⭐`}</span>
          </div>
          <div class="pack-meter-track">
            <div class="pack-meter-fill" style="width:${ready > 0 ? 100 : pct}%"></div>
          </div>
          <div style="font-size:0.84rem;color:#7B6B8D;margin-top:5px;">
            ${ready > 0
              ? 'Harika çalıştın! Yeni çıkartmanı açmak için butona dokun!'
              : `Yeni sürpriz çıkartma için <strong>${remaining} ⭐</strong> daha topla!`}
          </div>
        </div>
        ${ready > 0
          ? `<button id="${btnId}" class="btn-primary pulse">🎁 Paketi Aç! (${ready})</button>`
          : `<button id="${btnId}" class="btn-ghost">🎀 Albüm (${state.unlockedStickers.length}/${STICKERS.length})</button>`}
      </div>
    `;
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
      const st = getIslandStats(isl);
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
            <span class="meta-chip">🎧 ${st.wordsDone}/${st.wordsTotal} Kelime</span>
            <span class="meta-chip">🚂 ${st.sentDone}/${st.sentTotal} Cümle</span>
            <span class="meta-chip">🎵 ${st.phDone}/${st.phTotal} Ses</span>
          </div>
          <div class="island-progress-wrap" title="Ada Ustalığı: %${st.pct}">
            <div class="island-progress-fill" style="width:${st.pct}%"></div>
          </div>
        </div>
      `;
    }).join('');

    mainView.innerHTML = `
      <section class="hero-banner">
        <div id="hero-mascot-tap" class="hero-mascot" title="Bana dokun!">${mascot.svg}</div>
        <div class="hero-text">
          <h1>${greetName} ☁️✨</h1>
          <p>Oyunları oyna, <strong>⭐ Yıldız</strong> biriktir ve her <strong>${state.packCost || 25} ⭐</strong> ile yeni bir <strong>Sürpriz Çıkartma</strong> aç!</p>
        </div>
      </section>

      ${renderPackMeterHtml('btn-home-pack')}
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

    const packBtn = document.getElementById('btn-home-pack');
    if (packBtn) {
      packBtn.addEventListener('click', () => {
        AudioEngine.playTone('pop');
        if (getReadyPacksCount() > 0 && getLockedStickers().length > 0) {
          openMysteryPack(() => renderHome());
        } else {
          renderAlbum();
        }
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
    const st = getIslandStats(isl);

    mainView.innerHTML = `
      <div class="view-nav">
        <button id="btn-back-home" class="btn-ghost">⬅️ Adalara Dön</button>
        <span class="island-badge" style="background:${esc(isl.color)}55;font-size:0.95rem;padding:6px 14px;">
          ${esc(isl.bulletins)} · %${st.pct} Tamamlandı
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
          <div class="mode-icon" style="background:#EAF6FF;">📖</div>
          <h3>1. Bulut Kartları</h3>
          <p>Tüm ${isl.words.length} kelimeyi kategori kategori dinle, anlamını ve örnek cümlesini öğren!</p>
          <span class="mode-tag">Açık & Çevirmeli Kartlar</span>
        </div>

        <div class="mode-card" data-mode="quiz">
          <div class="mode-icon" style="background:#FFF0F6;">🎧</div>
          <h3>2. Dinle ve Yakala</h3>
          <p>Dinle-Bul, Türkçe→İngilizce ve Cümlede Boşluk modlarıyla tüm kelimeleri fethet!</p>
          <span class="mode-tag">✅ ${st.wordsDone} / ${st.wordsTotal} Kelime Bilindi</span>
        </div>

        <div class="mode-card" data-mode="grammar">
          <div class="mode-icon" style="background:#F3EBFF;">🚂</div>
          <h3>3. Cümle Treni</h3>
          <p>Konu seç, kelime bulutlarını sıraya diz ve İngilizce cümle kur!</p>
          <span class="mode-tag">✅ ${st.sentDone} / ${st.sentTotal} Cümle Kuruldu</span>
        </div>

        <div class="mode-card" data-mode="phonics">
          <div class="mode-icon" style="background:#FFF8DE;">🎵</div>
          <h3>4. Ses Avı (Fonetik)</h3>
          <p>Kafiyeli kelimeleri, kısa sesleri ve harfleri kulağınla yakala!</p>
          <span class="mode-tag">✅ ${st.phDone} / ${st.phTotal} Ses Çözüldü</span>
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
        else if (mode === 'quiz') renderQuizSetup(isl);
        else if (mode === 'grammar') renderGrammarSetup(isl);
        else if (mode === 'phonics') renderPhonicsSetup(isl);
      });
    });
  }

  // -------------------------------------------------------
  // 8. MODE 1: BULUT KARTLARI (Full Deck + Open/Flip Toggle)
  // -------------------------------------------------------
  function startFlashcards(isl) {
    const categories = ['Hepsi', ...Array.from(new Set(isl.words.map(w => w.cat)))];
    let selectedCat = 'Hepsi';
    let deck = isl.words.slice();
    let idx = 0;
    let flipped = false;
    let learnedInSession = 0;

    function rebuildDeck(doShuffle = false) {
      const filtered = selectedCat === 'Hepsi' ? isl.words.slice() : isl.words.filter(w => w.cat === selectedCat);
      deck = doShuffle ? shuffle(filtered) : filtered;
      idx = 0;
      flipped = false;
      render();
    }

    function render() {
      const w = deck[idx];
      const pct = Math.round(((idx + 1) / deck.length) * 100);
      const isWeak = Boolean(state.weakWords[w.en]);
      const isKnown = Boolean(state.masteredWords[w.en] || state.quizMastered[`${isl.id}::${w.en}`]);
      const badgeClass = isWeak ? 'weak' : (isKnown ? 'ok' : 'new');
      const badgeText = isWeak ? '🔥 Tekrar Gerekli' : (isKnown ? '✅ Çalışıldı' : '✨ Yeni Kelime');

      const pillsHtml = `
        <div class="cat-pills">
          ${categories.map(cat => {
            const cnt = cat === 'Hepsi' ? isl.words.length : isl.words.filter(x => x.cat === cat).length;
            return `<button class="cat-pill ${cat === selectedCat ? 'active' : ''}" data-cat="${esc(cat)}">${esc(cat)} (${cnt})</button>`;
          }).join('')}
        </div>
      `;

      const cardBodyHtml = state.flashcardOpenMode ? `
        <div class="study-card-open">
          <span class="study-status-badge ${badgeClass}">${badgeText} · ${esc(w.cat)}</span>
          <div class="fc-emoji">${esc(w.emoji)}</div>
          <div class="fc-en">${esc(w.en)}</div>
          <div style="margin:8px 0 6px;">
            <button id="btn-fc-speak-front" class="btn-secondary">🔊 Kelimeyi Dinle</button>
          </div>
          <div class="study-divider"></div>
          <div class="fc-tr">${esc(w.tr)}</div>
          <div class="fc-example">${esc(w.example)}</div>
          <div class="fc-example-tr">${esc(w.exampleTr)}</div>
          <div style="margin-top:10px;">
            <button id="btn-fc-speak-ex" class="btn-ghost" style="padding:7px 15px;min-height:38px;font-size:0.9rem;">🔊 Örnek Cümleyi Dinle</button>
          </div>
        </div>
      ` : `
        <div class="flashcard-scene" id="fc-scene">
          <div class="flashcard ${flipped ? 'flipped' : ''}" id="fc-card">
            <div class="fc-face fc-front">
              <span class="study-status-badge ${badgeClass}">${badgeText}</span>
              <div class="fc-emoji">${esc(w.emoji)}</div>
              <div class="fc-en">${esc(w.en)}</div>
              <button id="btn-fc-speak-front" class="btn-secondary" style="margin-top:8px;">🔊 Dinle</button>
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
      `;

      mainView.innerHTML = `
        <div class="view-nav">
          <button id="btn-back-hub" class="btn-ghost">⬅️ ${esc(isl.title)}</button>
          <span style="font-weight:700;color:#7B6B8D;">📖 Bulut Kartları (${deck.length} Kelime)</span>
        </div>

        <div class="game-box">
          ${pillsHtml}

          <div class="mode-toggle-row">
            <button id="btn-mode-open" class="choice-pill blue ${state.flashcardOpenMode ? 'active' : ''}">📖 Açık Öğrenme (Hepsi Görünür)</button>
            <button id="btn-mode-flip" class="choice-pill blue ${!state.flashcardOpenMode ? 'active' : ''}">🃏 Çevirmeli Kart</button>
            <button id="btn-fc-shuffle" class="choice-pill">🔀 Karıştır</button>
          </div>

          <div class="progress-bar-row">
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <div class="progress-label">${idx + 1} / ${deck.length}</div>
          </div>

          ${cardBodyHtml}

          <div class="fc-nav-row">
            <button id="btn-fc-prev" class="btn-ghost" ${idx === 0 ? 'disabled style="opacity:0.45;"' : ''}>◀️ Önceki</button>
            <button id="btn-fc-weak" class="btn-ghost" style="border-color:#FFB3CE;color:#C2356C;">🔄 Zorlandım</button>
            <button id="btn-fc-know" class="btn-mint">✅ Öğrendim & İleri ▶️</button>
          </div>
        </div>
      `;

      AudioEngine.speakEn(w.en);

      document.getElementById('btn-back-hub').addEventListener('click', () => renderIslandHub(isl.id));

      mainView.querySelectorAll('.cat-pill').forEach(p => {
        p.addEventListener('click', () => {
          selectedCat = p.getAttribute('data-cat');
          rebuildDeck(false);
        });
      });

      document.getElementById('btn-mode-open').addEventListener('click', () => {
        state.flashcardOpenMode = true;
        saveState();
        render();
      });

      document.getElementById('btn-mode-flip').addEventListener('click', () => {
        state.flashcardOpenMode = false;
        flipped = false;
        saveState();
        render();
      });

      document.getElementById('btn-fc-shuffle').addEventListener('click', () => {
        AudioEngine.playTone('pop');
        rebuildDeck(true);
      });

      const sceneEl = document.getElementById('fc-scene');
      if (sceneEl) {
        const cardEl = document.getElementById('fc-card');
        sceneEl.addEventListener('click', (e) => {
          if (e.target.closest('button')) return;
          flipped = !flipped;
          cardEl.classList.toggle('flipped', flipped);
          AudioEngine.playTone('pop');
        });
      }

      document.getElementById('btn-fc-speak-front').addEventListener('click', (e) => {
        e.stopPropagation();
        AudioEngine.speakEn(w.en);
      });

      document.getElementById('btn-fc-speak-ex').addEventListener('click', (e) => {
        e.stopPropagation();
        AudioEngine.speakEn(w.example);
      });

      document.getElementById('btn-fc-prev').addEventListener('click', () => {
        if (idx > 0) {
          AudioEngine.playTone('pop');
          idx--;
          flipped = false;
          render();
        }
      });

      document.getElementById('btn-fc-weak').addEventListener('click', () => {
        AudioEngine.playTone('pop');
        if (!state.weakWords[w.en]) {
          state.weakWords[w.en] = { en: w.en, tr: w.tr, emoji: w.emoji, misses: 1 };
        }
        saveState();
        showToast(`"${w.en}" Kurtarma Turu listesine eklendi! 🔄`);
        if (idx < deck.length - 1) {
          idx++;
          flipped = false;
          render();
        }
      });

      document.getElementById('btn-fc-know').addEventListener('click', () => {
        AudioEngine.playTone('ok');
        state.masteredWords[w.en] = (state.masteredWords[w.en] || 0) + 1;
        learnedInSession++;
        if (learnedInSession % 8 === 0) {
          earnStars(2);
          showToast('Harika çalışma! 8 kart çalıştın +2 ⭐ kazandın!');
        } else {
          saveState();
        }

        if (idx < deck.length - 1) {
          idx++;
          flipped = false;
          render();
        } else {
          recordRoundComplete(isl.id, 'cards');
          const bonus = learnedInSession >= 4 ? 2 : 1;
          earnStars(bonus);
          showRoundSummary({
            title: `${isl.title} - Kartlar Tamamlandı!`,
            subtitle: `${selectedCat} grubundaki ${deck.length} kelimeyi inceledin! Şimdi Dinle ve Yakala ile test zamanı!`,
            starsEarned: bonus,
            onContinue: () => renderIslandHub(isl.id),
            continueLabel: '✨ Adama Dön'
          });
        }
      });
    }

    render();
  }

  // -------------------------------------------------------
  // 9. MODE 2: DİNLE VE YAKALA (Full-Word Smart Quiz + 3 Modes)
  // -------------------------------------------------------
  function renderQuizSetup(isl) {
    const categories = ['Hepsi', ...Array.from(new Set(isl.words.map(w => w.cat)))];
    let selectedCat = 'Hepsi';
    let selectedMode = 'mixed'; // 'listen_tr' | 'tr_en' | 'cloze' | 'mixed'
    let selectedCount = 10;     // 10 | 20 | 999 (all)

    function render() {
      const pool = selectedCat === 'Hepsi' ? isl.words : isl.words.filter(w => w.cat === selectedCat);
      const masteredInPool = pool.filter(w => state.quizMastered[`${isl.id}::${w.en}`]).length;
      const unseenInPool = pool.length - masteredInPool;

      mainView.innerHTML = `
        <div class="view-nav">
          <button id="btn-back-hub" class="btn-ghost">⬅️ ${esc(isl.title)}</button>
          <span style="font-weight:700;color:#7B6B8D;">🎧 Dinle ve Yakala Ayarları</span>
        </div>

        <div class="setup-card">
          <div class="coverage-pill">
            📊 Seçili grupta: <strong>${masteredInPool} / ${pool.length}</strong> kelime bilindi
            ${unseenInPool > 0 ? ` · 🆕 <strong>${unseenInPool}</strong> yeni kelime bekliyor!` : ' · 🎉 Hepsini bildin, tekrar zamanı!'}
          </div>

          <div class="setup-section">
            <span class="setup-label">1. Hangi Kelimeleri Çalışalım?</span>
            <div class="choice-pills">
              ${categories.map(cat => {
                const cnt = cat === 'Hepsi' ? isl.words.length : isl.words.filter(w => w.cat === cat).length;
                return `<button class="choice-pill ${cat === selectedCat ? 'active' : ''}" data-qcat="${esc(cat)}">${esc(cat)} (${cnt})</button>`;
              }).join('')}
            </div>
          </div>

          <div class="setup-section">
            <span class="setup-label">2. Oyun Türü Seç:</span>
            <div class="choice-pills">
              <button class="choice-pill blue ${selectedMode === 'mixed' ? 'active' : ''}" data-qmode="mixed">🎲 Karışık (Önerilen)</button>
              <button class="choice-pill blue ${selectedMode === 'listen_tr' ? 'active' : ''}" data-qmode="listen_tr">🎧 Dinle → Türkçe Bul</button>
              <button class="choice-pill blue ${selectedMode === 'tr_en' ? 'active' : ''}" data-qmode="tr_en">🇹🇷 Türkçe → İngilizce Bul</button>
              <button class="choice-pill blue ${selectedMode === 'cloze' ? 'active' : ''}" data-qmode="cloze">💬 Cümlede Boşluk</button>
            </div>
          </div>

          <div class="setup-section">
            <span class="setup-label">3. Kaç Soru Olsun? (Önce bilinmeyen ve zayıf kelimeler gelir!)</span>
            <div class="choice-pills">
              <button class="choice-pill ${selectedCount === 10 ? 'active' : ''}" data-qcnt="10">⚡ 10 Soru</button>
              ${pool.length > 10 ? `<button class="choice-pill ${selectedCount === 20 ? 'active' : ''}" data-qcnt="20">🌟 20 Soru</button>` : ''}
              <button class="choice-pill ${selectedCount === 999 ? 'active' : ''}" data-qcnt="999">🏆 Hepsi (${pool.length} Kelime)</button>
            </div>
          </div>

          <div style="text-align:center;margin-top:22px;">
            <button id="btn-launch-quiz" class="btn-primary btn-xl">🚀 Oyuna Başla!</button>
          </div>
        </div>
      `;

      document.getElementById('btn-back-hub').addEventListener('click', () => renderIslandHub(isl.id));

      mainView.querySelectorAll('[data-qcat]').forEach(b => {
        b.addEventListener('click', () => {
          selectedCat = b.getAttribute('data-qcat');
          render();
        });
      });
      mainView.querySelectorAll('[data-qmode]').forEach(b => {
        b.addEventListener('click', () => {
          selectedMode = b.getAttribute('data-qmode');
          render();
        });
      });
      mainView.querySelectorAll('[data-qcnt]').forEach(b => {
        b.addEventListener('click', () => {
          selectedCount = Number(b.getAttribute('data-qcnt'));
          render();
        });
      });

      document.getElementById('btn-launch-quiz').addEventListener('click', () => {
        AudioEngine.playTone('pop');
        const poolNow = selectedCat === 'Hepsi' ? isl.words : isl.words.filter(w => w.cat === selectedCat);
        // Smart prioritization: 1) Weak words, 2) Unseen in quiz, 3) Mastered
        const weakPart = shuffle(poolNow.filter(w => state.weakWords[w.en]));
        const unseenPart = shuffle(poolNow.filter(w => !state.weakWords[w.en] && !state.quizMastered[`${isl.id}::${w.en}`]));
        const seenPart = shuffle(poolNow.filter(w => !state.weakWords[w.en] && state.quizMastered[`${isl.id}::${w.en}`]));
        const ordered = [...weakPart, ...unseenPart, ...seenPart];
        const finalCount = Math.min(selectedCount, ordered.length);
        startQuiz(isl, ordered.slice(0, finalCount), selectedMode, false);
      });
    }

    render();
  }

  function startQuiz(isl, wordList, quizMode = 'mixed', isRescue = false) {
    const allDistractors = isRescue ? getAllWords() : (isl ? isl.words : getAllWords());
    const queue = wordList.map(w => ({ word: w, qType: pickQuestionType(w, quizMode) }));
    const totalInitial = queue.length;
    let cleared = 0;
    let mistakes = 0;
    let starsThisRound = 0;
    let locked = false;
    let showWordText = false;
    let feedback = null;

    function pickQuestionType(w, mode) {
      if (mode === 'listen_tr') return 'listen_tr';
      if (mode === 'tr_en') return 'tr_en';
      if (mode === 'cloze') return makeClozeSentence(w) ? 'cloze' : 'tr_en';
      // Mixed: balanced variety
      const types = ['listen_tr', 'listen_tr', 'tr_en'];
      if (makeClozeSentence(w)) types.push('cloze');
      return types[Math.floor(Math.random() * types.length)];
    }

    function buildOptions(target) {
      const sameCat = allDistractors.filter(w => w.en !== target.en && w.tr !== target.tr && w.cat === target.cat);
      const otherCat = allDistractors.filter(w => w.en !== target.en && w.tr !== target.tr && w.cat !== target.cat);
      const picked = [...shuffle(sameCat), ...shuffle(otherCat)].slice(0, 3);
      return shuffle([target, ...picked]);
    }

    let currentOptions = buildOptions(queue[0].word);

    function render() {
      const current = queue[0];
      const target = current.word;
      const qType = current.qType;
      const pct = Math.min(100, Math.round((cleared / totalInitial) * 100));
      const miniMascot = getStickerById('bulut_book');

      let promptHtml = '';
      if (qType === 'listen_tr') {
        promptHtml = `
          <div style="font-size:0.95rem;color:#7B6B8D;margin-bottom:10px;">
            🎧 İngilizce sesi dinle ve doğru Türkçe kartı seç!
          </div>
          <button id="btn-quiz-speak" class="quiz-big-speaker" title="Dinle">🔊</button>
          <div class="quiz-word-reveal">
            ${showWordText ? esc(target.en) : '<button id="btn-toggle-word" class="btn-ghost" style="font-size:0.86rem;padding:6px 14px;min-height:36px;">👁️ Yazılışını Göster</button>'}
          </div>
        `;
      } else if (qType === 'tr_en') {
        promptHtml = `
          <div style="font-size:0.95rem;color:#7B6B8D;margin-bottom:6px;">
            🇹🇷 Bu kelimenin <strong>İngilizcesi</strong> hangisi?
          </div>
          <div style="font-size:3.2rem;margin:4px 0;">${esc(target.emoji)}</div>
          <div style="font-size:1.75rem;font-weight:700;color:#D44782;">${esc(target.tr)}</div>
        `;
      } else {
        const clozeText = makeClozeSentence(target) || '_____';
        const formatted = esc(clozeText).replace('_____', '<span class="cloze-blank">_____</span>');
        promptHtml = `
          <div style="font-size:0.95rem;color:#7B6B8D;margin-bottom:6px;">
            💬 Cümledeki boşluğa hangi İngilizce kelime gelmeli?
          </div>
          <div class="cloze-sentence">${formatted}</div>
          <div class="cloze-tr">${esc(target.emoji)} "${esc(target.exampleTr)}"</div>
          <div style="margin-top:8px;">
            <button id="btn-quiz-speak" class="btn-ghost" style="padding:6px 14px;min-height:36px;font-size:0.88rem;">🔊 Cümleyi Dinle</button>
          </div>
        `;
      }

      const optionsHtml = currentOptions.map((opt, i) => {
        if (qType === 'listen_tr') {
          return `
            <button class="option-btn" data-idx="${i}">
              <span class="opt-emoji">${esc(opt.emoji)}</span>
              <span>${esc(opt.tr)}</span>
            </button>
          `;
        }
        return `
          <button class="option-btn" data-idx="${i}" style="justify-content:center;text-align:center;">
            <span style="font-size:1.25rem;">${esc(opt.en)}</span>
          </button>
        `;
      }).join('');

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

          <div class="quiz-prompt-box">${promptHtml}</div>
          <div class="options-grid">${optionsHtml}</div>
          ${fbHtml}
        </div>
      `;

      if (qType === 'listen_tr') {
        AudioEngine.speakEn(target.en);
      }

      document.getElementById('btn-back-hub').addEventListener('click', () => {
        if (isRescue) renderHome();
        else renderQuizSetup(isl);
      });

      const speakBtn = document.getElementById('btn-quiz-speak');
      if (speakBtn) {
        speakBtn.addEventListener('click', () => {
          AudioEngine.speakEn(qType === 'cloze' ? target.example : target.en);
        });
      }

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
            if (qType !== 'listen_tr') AudioEngine.speakEn(qType === 'cloze' ? target.example : target.en);

            earnStars(1);
            starsThisRound += 1;
            if (isl) state.quizMastered[`${isl.id}::${target.en}`] = true;
            state.masteredWords[target.en] = (state.masteredWords[target.en] || 0) + 1;
            if (state.weakWords[target.en]) {
              state.weakWords[target.en].misses -= 1;
              if (state.weakWords[target.en].misses <= 0) delete state.weakWords[target.en];
            }
            saveState();

            feedback = {
              type: 'good',
              text: `<strong>Harika! ✨</strong> "${esc(target.en)}" = <strong>${esc(target.tr)}</strong>! (${esc(target.example)})`
            };
            const existing = mainView.querySelector('.feedback-bubble');
            if (existing) existing.remove();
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
                const bonus = mistakes === 0 ? 4 : 2;
                earnStars(bonus);
                starsThisRound += bonus;
                if (!isRescue && isl) recordRoundComplete(isl.id, 'quiz');
                showRoundSummary({
                  title: isRescue ? 'Kurtarma Turu Tamamlandı!' : `${isl.title} - Dinle ve Yakala Bitti!`,
                  subtitle: mistakes === 0
                    ? `Sıfır hata ile muhteşem bir tur! (+2 ekstra mükemmellik yıldızı!)`
                    : `${totalInitial} soruyu bitirdin, ${mistakes} küçük deneme ile hepsini öğrendin!`,
                  starsEarned: starsThisRound,
                  onContinue: () => isRescue ? renderHome() : renderQuizSetup(isl),
                  continueLabel: isRescue ? '🏠 Ana Sayfaya Dön' : '🎮 Yeni Tur Seç'
                });
              } else {
                currentOptions = buildOptions(queue[0].word);
                render();
              }
            }, 1150);
          } else {
            // ANTI-SPAM + Turkish coaching + re-queue 2-3 cards later
            locked = true;
            mistakes++;
            btn.classList.add('wrong');
            AudioEngine.playTone('wrong');

            if (!state.weakWords[target.en]) {
              state.weakWords[target.en] = { en: target.en, tr: target.tr, emoji: target.emoji, misses: 0 };
            }
            state.weakWords[target.en].misses += 1;
            saveState();

            if (!queue.slice(1).some(q => q.word.en === target.en)) {
              const insertPos = Math.min(queue.length, 3);
              queue.splice(insertPos, 0, { word: target, qType: current.qType });
            }

            showWordText = true;
            feedback = {
              type: 'retry',
              text: qType === 'listen_tr'
                ? `Küçük bir ipucu 💡 Seçtiğin kart <strong>"${esc(chosen.en)}" (${esc(chosen.tr)})</strong> demekti. Biz <strong>"${esc(target.en)}"</strong> kelimesini arıyoruz, tekrar dinleyelim!`
                : `Küçük bir ipucu 💡 <strong>"${esc(chosen.en)}"</strong> = "${esc(chosen.tr)}" demekti. Bizim aradığımız kelime <strong>"${esc(target.tr)}"</strong>!`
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
            if (revealEl && qType === 'listen_tr') revealEl.textContent = target.en;

            setTimeout(() => {
              if (qType === 'listen_tr') AudioEngine.speakEn(target.en);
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
    const enriched = weakArr.map(w => all.find(x => x.en === w.en) || Object.assign({ example: w.en, exampleTr: w.tr, cat: 'Tekrar' }, w));
    startQuiz(null, enriched, 'mixed', true);
  }

  // -------------------------------------------------------
  // 10. MODE 3: CÜMLE TRENİ (135 Sentences + Topic Filter)
  // -------------------------------------------------------
  function renderGrammarSetup(isl) {
    const tags = ['Hepsi', ...Array.from(new Set(isl.sentences.map(s => s.grammarTag)))];
    let selectedTag = 'Hepsi';
    let selectedCount = 8;

    function render() {
      const pool = selectedTag === 'Hepsi' ? isl.sentences : isl.sentences.filter(s => s.grammarTag === selectedTag);
      const solvedCnt = pool.filter(s => state.solvedSentences[`${isl.id}::${s.en}`]).length;
      const unseenCnt = pool.length - solvedCnt;

      mainView.innerHTML = `
        <div class="view-nav">
          <button id="btn-back-hub" class="btn-ghost">⬅️ ${esc(isl.title)}</button>
          <span style="font-weight:700;color:#7B6B8D;">🚂 Cümle Treni Ayarları</span>
        </div>

        <div class="setup-card">
          <div class="coverage-pill">
            🚂 Seçili konuda: <strong>${solvedCnt} / ${pool.length}</strong> cümle kuruldu
            ${unseenCnt > 0 ? ` · 🆕 <strong>${unseenCnt}</strong> yeni cümle var!` : ' · 🎉 Hepsini kurdun!'}
          </div>

          <div class="setup-section">
            <span class="setup-label">1. Gramer Konusu Seç:</span>
            <div class="choice-pills">
              ${tags.map(t => {
                const cnt = t === 'Hepsi' ? isl.sentences.length : isl.sentences.filter(s => s.grammarTag === t).length;
                return `<button class="choice-pill ${t === selectedTag ? 'active' : ''}" data-gtag="${esc(t)}">${esc(t)} (${cnt})</button>`;
              }).join('')}
            </div>
          </div>

          <div class="setup-section">
            <span class="setup-label">2. Kaç Cümle Kuralım? (Önce yeni cümleler gelir!)</span>
            <div class="choice-pills">
              <button class="choice-pill blue ${selectedCount === 8 ? 'active' : ''}" data-gcnt="8">⚡ 8 Cümle</button>
              ${pool.length > 8 ? `<button class="choice-pill blue ${selectedCount === 15 ? 'active' : ''}" data-gcnt="15">🌟 15 Cümle</button>` : ''}
              <button class="choice-pill blue ${selectedCount === 999 ? 'active' : ''}" data-gcnt="999">🏆 Hepsi (${pool.length} Cümle)</button>
            </div>
          </div>

          <div style="text-align:center;margin-top:22px;">
            <button id="btn-launch-grammar" class="btn-primary btn-xl">🚂 Treni Çalıştır!</button>
          </div>
        </div>
      `;

      document.getElementById('btn-back-hub').addEventListener('click', () => renderIslandHub(isl.id));
      mainView.querySelectorAll('[data-gtag]').forEach(b => {
        b.addEventListener('click', () => {
          selectedTag = b.getAttribute('data-gtag');
          render();
        });
      });
      mainView.querySelectorAll('[data-gcnt]').forEach(b => {
        b.addEventListener('click', () => {
          selectedCount = Number(b.getAttribute('data-gcnt'));
          render();
        });
      });

      document.getElementById('btn-launch-grammar').addEventListener('click', () => {
        AudioEngine.playTone('pop');
        const poolNow = selectedTag === 'Hepsi' ? isl.sentences : isl.sentences.filter(s => s.grammarTag === selectedTag);
        const unseen = shuffle(poolNow.filter(s => !state.solvedSentences[`${isl.id}::${s.en}`]));
        const seen = shuffle(poolNow.filter(s => state.solvedSentences[`${isl.id}::${s.en}`]));
        const list = [...unseen, ...seen].slice(0, Math.min(selectedCount, poolNow.length));
        startGrammar(isl, list);
      });
    }

    render();
  }

  function startGrammar(isl, questions) {
    let qIdx = 0;
    let pool = [];
    let chosen = [];
    let feedback = null;
    let solved = false;
    let starsThisRound = 0;
    let hintStep = 0; // 0 = yok, 1 = kural ipucu, 2+ = sıradaki tek kelime

    function loadQuestion() {
      const q = questions[qIdx];
      pool = shuffle(q.tokens.map((t, i) => ({ id: i, text: t })));
      chosen = [];
      feedback = null;
      solved = false;
      hintStep = 0;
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
              <button id="btn-hint-train" class="btn-ghost">${hintStep === 0 ? '💡 İpucu' : '🔍 Sıradaki Kelime'}</button>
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

      document.getElementById('btn-back-hub').addEventListener('click', () => renderGrammarSetup(isl));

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

      const hintBtn = document.getElementById('btn-hint-train');
      if (hintBtn) {
        hintBtn.addEventListener('click', () => {
          AudioEngine.playTone('pop');
          if (hintStep === 0) {
            hintStep = 1;
            feedback = {
              type: 'retry',
              text: `💡 <strong>Kural İpucu:</strong> ${esc(q.hint)} <br><span style="font-size:0.86rem;opacity:0.85;">(Hâlâ takıldıysan tekrar dokun, sıradaki tek kelimeyi söyleyeyim!)</span>`
            };
          } else {
            hintStep += 1;
            let mismatchIdx = -1;
            for (let i = 0; i < chosen.length; i++) {
              if (chosen[i].text !== q.tokens[i]) {
                mismatchIdx = i;
                break;
              }
            }
            if (mismatchIdx !== -1) {
              feedback = {
                type: 'retry',
                text: `🔍 <strong>Sıradaki Kelime İpucu:</strong> Trendeki ${mismatchIdx + 1}. vagon ("${esc(chosen[mismatchIdx].text)}") yanlış yerde! Oraya <strong>"${esc(q.tokens[mismatchIdx])}"</strong> gelmeli.`
              };
            } else if (chosen.length < q.tokens.length) {
              const nextWord = q.tokens[chosen.length];
              feedback = {
                type: 'retry',
                text: `🔍 <strong>Sıradaki Kelime İpucu:</strong> Harika gidiyorsun! Şimdi sıraya <strong>"${esc(nextWord)}"</strong> bulutunu koy bakalım.`
              };
            } else {
              feedback = {
                type: 'retry',
                text: `✨ Tüm kelimeleri doğru dizdin! Şimdi <strong>Kontrol Et</strong> butonuna basabilirsin.`
              };
            }
          }
          render();
        });
      }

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
            state.solvedSentences[`${isl.id}::${q.en}`] = true;
            earnStars(1);
            starsThisRound += 1;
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
            earnStars(2);
            starsThisRound += 2;
            showRoundSummary({
              title: `${isl.title} - Cümle Treni Bitti!`,
              subtitle: `${questions.length} İngilizce cümleyi başarıyla kurdun!`,
              starsEarned: starsThisRound,
              onContinue: () => renderGrammarSetup(isl),
              continueLabel: '🚂 Yeni Cümleler Seç'
            });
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
  // 11. MODE 4: SES AVI (80 Phonics Questions + Group Filter)
  // -------------------------------------------------------
  function renderPhonicsSetup(isl) {
    const groups = ['Hepsi', ...Array.from(new Set(isl.phonics.map(p => p.group)))];
    let selectedGroup = 'Hepsi';
    let selectedCount = 8;

    function render() {
      const indexed = isl.phonics.map((p, idx) => ({ p, idx }));
      const pool = selectedGroup === 'Hepsi' ? indexed : indexed.filter(x => x.p.group === selectedGroup);
      const solvedCnt = pool.filter(x => state.solvedPhonics[`${isl.id}::${x.idx}`]).length;
      const unseenCnt = pool.length - solvedCnt;

      mainView.innerHTML = `
        <div class="view-nav">
          <button id="btn-back-hub" class="btn-ghost">⬅️ ${esc(isl.title)}</button>
          <span style="font-weight:700;color:#7B6B8D;">🎵 Ses Avı (Fonetik) Ayarları</span>
        </div>

        <div class="setup-card">
          <div class="coverage-pill">
            🎵 Seçili seslerde: <strong>${solvedCnt} / ${pool.length}</strong> soru çözüldü
            ${unseenCnt > 0 ? ` · 🆕 <strong>${unseenCnt}</strong> yeni soru var!` : ' · 🎉 Hepsini çözdün!'}
          </div>

          <div class="setup-section">
            <span class="setup-label">1. Ses Grubu Seç:</span>
            <div class="choice-pills">
              ${groups.map(g => {
                const cnt = g === 'Hepsi' ? isl.phonics.length : isl.phonics.filter(p => p.group === g).length;
                return `<button class="choice-pill ${g === selectedGroup ? 'active' : ''}" data-pgroup="${esc(g)}">${esc(g)} (${cnt})</button>`;
              }).join('')}
            </div>
          </div>

          <div class="setup-section">
            <span class="setup-label">2. Kaç Soru Oynayalım?</span>
            <div class="choice-pills">
              <button class="choice-pill blue ${selectedCount === 8 ? 'active' : ''}" data-pcnt="8">⚡ 8 Soru</button>
              <button class="choice-pill blue ${selectedCount === 999 ? 'active' : ''}" data-pcnt="999">🏆 Hepsi (${pool.length} Soru)</button>
            </div>
          </div>

          <div style="text-align:center;margin-top:22px;">
            <button id="btn-launch-phonics" class="btn-primary btn-xl">🎵 Ses Avına Başla!</button>
          </div>
        </div>
      `;

      document.getElementById('btn-back-hub').addEventListener('click', () => renderIslandHub(isl.id));
      mainView.querySelectorAll('[data-pgroup]').forEach(b => {
        b.addEventListener('click', () => {
          selectedGroup = b.getAttribute('data-pgroup');
          render();
        });
      });
      mainView.querySelectorAll('[data-pcnt]').forEach(b => {
        b.addEventListener('click', () => {
          selectedCount = Number(b.getAttribute('data-pcnt'));
          render();
        });
      });

      document.getElementById('btn-launch-phonics').addEventListener('click', () => {
        AudioEngine.playTone('pop');
        const allIdx = isl.phonics.map((p, idx) => ({ p, idx }));
        const poolNow = selectedGroup === 'Hepsi' ? allIdx : allIdx.filter(x => x.p.group === selectedGroup);
        const unseen = shuffle(poolNow.filter(x => !state.solvedPhonics[`${isl.id}::${x.idx}`]));
        const seen = shuffle(poolNow.filter(x => state.solvedPhonics[`${isl.id}::${x.idx}`]));
        const list = [...unseen, ...seen].slice(0, Math.min(selectedCount, poolNow.length));
        startPhonics(isl, list);
      });
    }

    render();
  }

  function startPhonics(isl, questions) {
    let idx = 0;
    let answered = false;
    let feedback = null;
    let starsThisRound = 0;
    let currentOpts = shuffle(questions[0].p.options);

    function render() {
      const item = questions[idx];
      const q = item.p;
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

      document.getElementById('btn-back-hub').addEventListener('click', () => renderPhonicsSetup(isl));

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
            state.solvedPhonics[`${isl.id}::${item.idx}`] = true;
            earnStars(1);
            starsThisRound += 1;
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
            earnStars(2);
            starsThisRound += 2;
            showRoundSummary({
              title: `${isl.title} - Ses Avı Bitti!`,
              subtitle: `${questions.length} fonetik sorusunu kulağınla çözdün!`,
              starsEarned: starsThisRound,
              onContinue: () => renderPhonicsSetup(isl),
              continueLabel: '🎵 Yeni Sesler Seç'
            });
          } else {
            currentOpts = shuffle(questions[idx].p.options);
            render();
          }
        });
      }
    }

    render();
  }

  // -------------------------------------------------------
  // 12. ROUND SUMMARY & BALANCED STICKER PACK ECONOMY
  // -------------------------------------------------------
  function showRoundSummary({ title, subtitle, starsEarned, onContinue, continueLabel }) {
    const modal = document.getElementById('pack-modal');
    const stage = document.getElementById('pack-stage');
    const cost = state.packCost || 25;
    const charge = state.packCharge || 0;
    const ready = getReadyPacksCount();
    const lockedCount = getLockedStickers().length;
    const pct = Math.min(100, Math.round((Math.min(charge, cost) / cost) * 100));
    const mascot = getStickerById('star_bear');

    modal.classList.remove('hidden');
    AudioEngine.playTone('fanfare');
    launchConfetti();

    stage.innerHTML = `
      <div style="width:110px;height:110px;margin:0 auto 6px;">${mascot.svg}</div>
      <h2 style="margin:0 0 6px;">🎉 ${esc(title)}</h2>
      <p style="margin:0 0 12px;color:#7B6B8D;">${esc(subtitle)}</p>

      <div class="summary-stats">
        <div class="star-badge">Bu Tur: +${starsEarned} ⭐</div>
        <div class="star-badge" style="background:#EEF7FF;color:#2E78B5;">Toplam: ${state.stars} ⭐</div>
      </div>

      ${lockedCount > 0 ? `
        <div style="background:#FFF7FB;border:2px solid #FFE1EE;border-radius:16px;padding:12px 14px;margin-bottom:16px;text-align:left;">
          <div style="display:flex;justify-content:space-between;font-weight:700;font-size:0.92rem;margin-bottom:6px;">
            <span>🎁 Sürpriz Çıkartma Paketi</span>
            <span>${ready > 0 ? 'HAZIR! 🎉' : `${charge} / ${cost} ⭐`}</span>
          </div>
          <div class="pack-meter-track">
            <div class="pack-meter-fill" style="width:${ready > 0 ? 100 : pct}%"></div>
          </div>
          <div style="font-size:0.84rem;color:#7B6B8D;margin-top:6px;text-align:center;">
            ${ready > 0
              ? 'Yıldız çubuğu doldu! Sürpriz Bulut Paketini şimdi açabilirsin!'
              : `Yeni çıkartma paketi için <strong>${cost - charge} ⭐</strong> kaldı!`}
          </div>
        </div>
      ` : ''}

      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
        ${ready > 0 && lockedCount > 0 ? `<button id="btn-sum-open-pack" class="btn-primary pulse">🎁 Paketi Aç!</button>` : ''}
        <button id="btn-sum-continue" class="${ready > 0 && lockedCount > 0 ? 'btn-ghost' : 'btn-primary'}">${esc(continueLabel || '✨ Devam Et')}</button>
      </div>
    `;

    const openBtn = document.getElementById('btn-sum-open-pack');
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        openMysteryPack(onContinue);
      });
    }

    document.getElementById('btn-sum-continue').addEventListener('click', () => {
      modal.classList.add('hidden');
      if (onContinue) onContinue();
    });
  }

  function openMysteryPack(onDone) {
    const cost = state.packCost || 25;
    const locked = getLockedStickers();
    if (getReadyPacksCount() <= 0 || locked.length === 0) return;

    const modal = document.getElementById('pack-modal');
    const stage = document.getElementById('pack-stage');
    modal.classList.remove('hidden');
    AudioEngine.playTone('fanfare');

    stage.innerHTML = `
      <h2 style="margin:0 0 6px;">🎁 Sürpriz Bulut Paketi!</h2>
      <p style="margin:0 0 8px;color:#7B6B8D;">Emeğinin ödülü hazır! Paketi açmak için dokun!</p>
      <div id="btn-open-parcel" class="mystery-parcel" title="Paketi açmak için dokun!">🎁</div>
      <p style="font-weight:700;color:#D44782;margin:4px 0 12px;">👆 Açmak için hediyeye dokun!</p>
    `;

    document.getElementById('btn-open-parcel').addEventListener('click', () => {
      state.packCharge = Math.max(0, (state.packCharge || 0) - cost);
      const won = locked[Math.floor(Math.random() * locked.length)];
      state.unlockedStickers.push(won.id);
      saveState();

      AudioEngine.playTone('fanfare');
      launchConfetti();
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
    });
  }

  // -------------------------------------------------------
  // 13. STICKER ALBUM
  // -------------------------------------------------------
  function renderAlbum() {
    window.scrollTo({ top: 0, behavior: 'smooth' });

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

      ${renderPackMeterHtml('btn-album-pack')}
      <div id="album-cheer-banner"></div>
      <div class="stickers-grid">${slotsHtml}</div>
    `;

    document.getElementById('btn-back-home').addEventListener('click', () => {
      AudioEngine.playTone('pop');
      renderHome();
    });

    const packBtn = document.getElementById('btn-album-pack');
    if (packBtn) {
      packBtn.addEventListener('click', () => {
        if (getReadyPacksCount() > 0 && getLockedStickers().length > 0) {
          openMysteryPack(() => renderAlbum());
        } else {
          showToast(`Yeni paket için ${(state.packCost || 25) - (state.packCharge || 0)} ⭐ daha biriktir!`);
        }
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

  // -------------------------------------------------------
  // 14. PARENT DASHBOARD (Math Gate + Reset + Pace + Weak Words)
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
        <p style="color:#7B6B8D;margin-top:0;">Veli Köşesi ve sıfırlama ayarları için işlemi çözün: <strong>${a} + ${b} = ?</strong></p>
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
    const totalWords = ISLANDS.reduce((acc, i) => acc + i.words.length, 0);
    const totalSent = ISLANDS.reduce((acc, i) => acc + i.sentences.length, 0);
    const totalPh = ISLANDS.reduce((acc, i) => acc + i.phonics.length, 0);
    const quizDone = Object.keys(state.quizMastered || {}).length;
    const sentDone = Object.keys(state.solvedSentences || {}).length;
    const phDone = Object.keys(state.solvedPhonics || {}).length;
    const curCost = state.packCost || 25;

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
        <h3>🎁 Çıkartma Kazanma Hızı</h3>
        <p style="font-size:0.86rem;color:#7B6B8D;margin-top:0;">
          Bir Sürpriz Çıkartma Paketi açmak için gereken yıldız sayısını belirleyin:
        </p>
        <div class="choice-pills">
          <button class="choice-pill ${curCost === 15 ? 'active' : ''}" data-pcost="15">Kolay (15 ⭐)</button>
          <button class="choice-pill ${curCost === 25 ? 'active' : ''}" data-pcost="25">Dengeli (25 ⭐)</button>
          <button class="choice-pill ${curCost === 40 ? 'active' : ''}" data-pcost="40">Zorlu (40 ⭐)</button>
        </div>
      </div>

      <div class="parent-section">
        <h3>📊 Genel İlerleme Raporu</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap;font-size:0.9rem;">
          <span class="meta-chip">⭐ Yıldız: <strong>${state.stars}</strong></span>
          <span class="meta-chip">🎀 Çıkartma: <strong>${state.unlockedStickers.length}/${STICKERS.length}</strong></span>
          <span class="meta-chip">🎧 Kelime Testi: <strong>${quizDone}/${totalWords}</strong></span>
          <span class="meta-chip">🚂 Cümle: <strong>${sentDone}/${totalSent}</strong></span>
          <span class="meta-chip">🎵 Fonetik: <strong>${phDone}/${totalPh}</strong></span>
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

      <div class="parent-section" style="border-color:#FFD1E4;background:#FFF7FA;">
        <h3>🔄 Sıfırlama & Cihazlar Arası Yedekleme</h3>
        <p style="font-size:0.85rem;color:#7B6B8D;margin-top:0;">
          Kayıtlar bu cihazın tarayıcı hafızasında (localStorage) tutulur; sayfa yenilense de silinmez. Kızınıza sıfırdan vermek için alttan sıfırlayabilirsiniz.
        </p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="btn-reset-all" class="danger-btn">🗑️ Tüm İlerlemeyi Sıfırla</button>
          <button id="btn-export-json" class="btn-secondary" style="font-size:0.9rem;padding:8px 14px;">⬇️ Yedek İndir</button>
          <label class="btn-ghost" style="display:inline-flex;align-items:center;font-size:0.9rem;cursor:pointer;">
            ⬆️ Yedek Yükle
            <input id="input-import-json" type="file" accept=".json" style="display:none;" />
          </label>
        </div>
      </div>
    `;

    document.getElementById('btn-save-name').addEventListener('click', () => {
      state.childName = document.getElementById('p-name-input').value.trim();
      saveState();
      renderHome();
      showToast('Öğrenci ismi kaydedildi!');
    });

    body.querySelectorAll('[data-pcost]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.packCost = Number(btn.getAttribute('data-pcost'));
        saveState();
        renderParentDashboard();
        renderHome();
        showToast(`Paket hedefi ${state.packCost} ⭐ olarak güncellendi!`);
      });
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
          showToast('Yedek başarıyla yüklendi!');
        } catch (err) {
          alert('Geçersiz yedek dosyası.');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('btn-reset-all').addEventListener('click', () => {
      if (confirm('Tüm yıldızlar, çıkartmalar, kelime/cümle ilerlemesi sıfırlanacak ve uygulama sıfırdan başlayacak. Emin misiniz?')) {
        const keepName = state.childName;
        const keepCost = state.packCost;
        state = defaultState();
        state.childName = keepName;
        state.packCost = keepCost;
        saveState();
        renderParentDashboard();
        renderHome();
        showToast('Tüm ilerleme sıfırlandı! Sıfırdan başlamaya hazır ✨');
      }
    });
  }

  // -------------------------------------------------------
  // 15. App Initialization & Event Wiring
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
