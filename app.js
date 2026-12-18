/**
 * 萌宠奇幻小屋 - 核心交互逻辑与本地存储 (GitHub Pages 兼容)
 */

const STORAGE_KEY = 'kawaii_pet_paradise_v1';

const appState = {
  activePet: null, // { speciesId, name, stage, exp, hunger, happy, clean, sleeping, messes: [{id, x, y}], lastTick }
  album: {},       // { [speciesId]: maxStage }
  settings: {
    soundEnabled: true,
    voiceEnabled: true
  }
};

// 运行时临时状态
let selectedAdoptSpecies = null;
let currentMood = 'normal';
let moodResetTimer = null;
let activeTray = null; // 'feed' | 'play' | null
let activeGameInterval = null;
let activeGameType = null;
let bubblePopCounter = 0;
let lastStrokeTime = 0;
let speechTimer = null;

// DOM 引用
const $ = (id) => document.getElementById(id);

const els = {
  adoptScreen: $('adopt-screen'),
  gameScreen: $('game-screen'),
  petGrid: $('pet-grid'),
  adoptModal: $('adopt-modal'),
  closeAdoptModal: $('close-adopt-modal'),
  adoptPreviewSvg: $('adopt-preview-svg'),
  adoptPetTitle: $('adopt-pet-title'),
  adoptPetDesc: $('adopt-pet-desc'),
  petNameInput: $('pet-name-input'),
  presetNames: $('preset-names'),
  confirmAdoptBtn: $('confirm-adopt-btn'),

  adoptSoundBtn: $('adopt-sound-btn'),
  adoptAlbumBtn: $('adopt-album-btn'),

  stageBadge: $('stage-badge'),
  petDisplayName: $('pet-display-name'),
  petStageTitle: $('pet-stage-title'),
  soundToggleBtn: $('sound-toggle-btn'),
  voiceToggleBtn: $('voice-toggle-btn'),
  albumBtn: $('album-btn'),
  saveBtn: $('save-btn'),
  saveText: $('save-text'),
  resetBtn: $('reset-btn'),

  barHunger: $('bar-hunger'),
  barHappy: $('bar-happy'),
  barClean: $('bar-clean'),
  evoLabel: $('evo-label'),
  evoExpText: $('evo-exp-text'),
  evoNextHint: $('evo-next-hint'),
  barExp: $('bar-exp'),
  evolveBtn: $('evolve-btn'),

  petStage: $('pet-stage'),
  skyToggleBtn: $('sky-toggle-btn'),
  skyIcon: $('sky-icon'),
  skyLabel: $('sky-label'),
  speechBubble: $('speech-bubble'),
  speechText: $('speech-text'),
  petActor: $('pet-actor'),
  petSvgWrap: $('pet-svg-wrap'),
  sleepBlanket: $('sleep-blanket'),
  messLayer: $('mess-layer'),
  fxLayer: $('fx-layer'),

  minigameLayer: $('minigame-layer'),
  minigameTitle: $('minigame-title'),
  minigameCloseBtn: $('minigame-close-btn'),
  minigameCanvas: $('minigame-canvas'),

  subTray: $('sub-tray'),
  btnFeed: $('btn-feed'),
  btnPlay: $('btn-play'),
  btnClean: $('btn-clean'),
  btnPet: $('btn-pet'),

  evolveModal: $('evolve-modal'),
  evolveSvgWrap: $('evolve-svg-wrap'),
  evolveNewTitle: $('evolve-new-title'),
  evolveNewDesc: $('evolve-new-desc'),
  evolveOkBtn: $('evolve-ok-btn'),

  albumModal: $('album-modal'),
  closeAlbumModal: $('close-album-modal'),
  albumGrid: $('album-grid'),

  resetModal: $('reset-modal'),
  switchPetBtn: $('switch-pet-btn'),
  clearCacheBtn: $('clear-cache-btn'),
  cancelResetBtn: $('cancel-reset-btn')
};

// ======================== 存储与缓存管理 ========================
function saveGame(showFeedback = false) {
  try {
    if (appState.activePet) {
      appState.activePet.lastTick = Date.now();
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    if (showFeedback && els.saveText) {
      els.saveText.textContent = '已保存 ✓';
      setTimeout(() => {
        if (els.saveText) els.saveText.textContent = '已保存';
      }, 1200);
    }
  } catch (e) {
    // 忽略无痕模式或存储受限异常
  }
}

function loadGame() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      appState.activePet = parsed.activePet || null;
      appState.album = parsed.album || {};
      if (parsed.settings) {
        appState.settings.soundEnabled = parsed.settings.soundEnabled !== false;
        appState.settings.voiceEnabled = parsed.settings.voiceEnabled !== false;
      }
    }
  } catch (e) {
    // 数据损坏则忽略
  }

  // 对离线时间做温柔的状态衰减（保护5岁小朋友心情，最低保留30）
  if (appState.activePet) {
    const elapsedMins = Math.min(60, Math.max(0, (Date.now() - (appState.activePet.lastTick || Date.now())) / 60000));
    if (elapsedMins > 2) {
      const drop = Math.floor(elapsedMins * 0.45);
      appState.activePet.hunger = Math.max(30, appState.activePet.hunger - drop);
      appState.activePet.happy = Math.max(35, appState.activePet.happy - Math.floor(drop * 0.8));
      appState.activePet.clean = Math.max(35, appState.activePet.clean - Math.floor(drop * 0.6));
    }
    appState.activePet.lastTick = Date.now();
  }
}

function syncAudioUI() {
  soundEngine.soundEnabled = appState.settings.soundEnabled;
  soundEngine.voiceEnabled = appState.settings.voiceEnabled;

  els.adoptSoundBtn.textContent = appState.settings.soundEnabled ? '🔊 声音开' : '🔇 声音关';
  els.soundToggleBtn.textContent = appState.settings.soundEnabled ? '🔊' : '🔇';
  els.soundToggleBtn.classList.toggle('off', !appState.settings.soundEnabled);

  els.voiceToggleBtn.textContent = appState.settings.voiceEnabled ? '🗣️' : '🤫';
  els.voiceToggleBtn.classList.toggle('off', !appState.settings.voiceEnabled);
}

// ======================== 辅助方法 ========================
function getSpecies(id) {
  return PET_SPECIES.find((p) => p.id === id) || PET_SPECIES[0];
}

function clamp(val, min = 0, max = 100) {
  return Math.max(min, Math.min(max, Math.round(val)));
}

function setSpeech(text, speakIt = false) {
  els.speechText.textContent = text;
  if (speakIt) {
    soundEngine.speak(text);
  }
  clearTimeout(speechTimer);
  speechTimer = setTimeout(() => {
    updateIdleSpeech();
  }, 4200);
}

function updateIdleSpeech() {
  const pet = appState.activePet;
  if (!pet) return;
  const sp = getSpecies(pet.speciesId);

  if (pet.sleeping) {
    els.speechText.textContent = '呼呼大睡中... 晚安啦 🌙';
    return;
  }
  if (pet.hunger < 38) {
    els.speechText.textContent = '肚子咕噜噜叫啦，想吃好吃的~ 🍓';
  } else if (pet.clean < 42 || (pet.messes && pet.messes.length > 0)) {
    els.speechText.textContent = '身上有点脏脏，帮我洗香香好吗？🛁';
  } else if (pet.happy < 42) {
    els.speechText.textContent = '好无聊呀，摸摸我或陪我玩嘛~ 🎈';
  } else {
    const line = sp.voiceLines[Math.floor(Math.random() * sp.voiceLines.length)];
    els.speechText.textContent = line;
  }
}

function setTempMood(mood, duration = 1300) {
  currentMood = mood;
  renderPetCharacter();
  clearTimeout(moodResetTimer);
  moodResetTimer = setTimeout(() => {
    currentMood = 'normal';
    renderPetCharacter();
  }, duration);
}

function triggerPetJump() {
  els.petActor.classList.remove('jump');
  void els.petActor.offsetWidth;
  els.petActor.classList.add('jump');
  setTimeout(() => els.petActor.classList.remove('jump'), 600);
}

function spawnParticle(emoji, xPercent = 50, yPercent = 52) {
  const el = document.createElement('div');
  el.className = 'fx-particle';
  el.textContent = emoji;
  el.style.left = `${xPercent}%`;
  el.style.top = `${yPercent}%`;
  els.fxLayer.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}

function spawnBurst(emojis, count = 6) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const em = emojis[i % emojis.length];
      spawnParticle(em, 28 + Math.random() * 44, 38 + Math.random() * 30);
    }, i * 70);
  }
}

function addExp(amount) {
  const pet = appState.activePet;
  if (!pet) return;
  if (pet.stage >= 3) {
    pet.exp = Math.min(999, pet.exp + amount);
    return;
  }
  pet.exp += amount;
}

// ======================== 领养选宠物界面 ========================
function renderAdoptGrid() {
  els.petGrid.innerHTML = '';
  PET_SPECIES.forEach((sp) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'pet-card';
    card.style.background = sp.bgGradient;
    card.innerHTML = `
      <span class="pet-card-badge">${sp.badge}</span>
      <div class="pet-card-svg">${renderPetSVG(sp.id, 1, 'happy')}</div>
      <h3 class="pet-card-name">${sp.name}</h3>
      <p class="pet-card-sub">${sp.stages[0].title}</p>
    `;
    card.addEventListener('click', () => openAdoptModal(sp));
    els.petGrid.appendChild(card);
  });
}

function openAdoptModal(sp) {
  selectedAdoptSpecies = sp;
  soundEngine.playPetChirp(sp.pitch);
  soundEngine.speak(`你好呀！我是${sp.name}，带我回家吧！`, true);

  els.adoptPreviewSvg.innerHTML = renderPetSVG(sp.id, 1, 'excited');
  els.adoptPetTitle.textContent = sp.name;
  els.adoptPetDesc.textContent = sp.desc;
  els.petNameInput.value = sp.name;
  els.adoptModal.classList.remove('hidden');
}

function confirmAdopt() {
  if (!selectedAdoptSpecies) return;
  const rawName = els.petNameInput.value.trim();
  const petName = rawName || selectedAdoptSpecies.name;

  appState.activePet = {
    speciesId: selectedAdoptSpecies.id,
    name: petName,
    stage: 1,
    exp: 0,
    hunger: 80,
    happy: 85,
    clean: 90,
    sleeping: false,
    messes: [],
    lastTick: Date.now()
  };

  appState.album[selectedAdoptSpecies.id] = Math.max(appState.album[selectedAdoptSpecies.id] || 0, 1);
  saveGame(true);

  soundEngine.playSelect();
  soundEngine.speak(`太好啦！我叫${petName}，以后请多关照！`, true);

  els.adoptModal.classList.add('hidden');
  showScreen('game');
  renderAllGameUI();
}

// ======================== 界面切换与渲染 ========================
function showScreen(name) {
  els.adoptScreen.classList.toggle('active', name === 'adopt');
  els.gameScreen.classList.toggle('active', name === 'game');
}

function renderPetCharacter() {
  const pet = appState.activePet;
  if (!pet) return;

  let displayMood = currentMood;
  if (pet.sleeping) {
    displayMood = 'sleepy';
  } else if (displayMood === 'normal') {
    if (pet.hunger < 30 || pet.clean < 30 || pet.happy < 30) {
      displayMood = 'sad';
    }
  }

  const isDirty = pet.clean < 48;
  els.petSvgWrap.innerHTML = renderPetSVG(pet.speciesId, pet.stage, displayMood, isDirty);
}

function renderMesses() {
  const pet = appState.activePet;
  if (!pet) return;
  els.messLayer.innerHTML = '';

  (pet.messes || []).forEach((m) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mess-item';
    btn.style.left = `${m.x}%`;
    btn.style.top = `${m.y}%`;
    btn.title = '点一点清理干净！';
    btn.textContent = m.icon || '💩';
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      cleanSingleMess(m.id, m.x, m.y);
    });
    els.messLayer.appendChild(btn);
  });
}

function renderAllGameUI() {
  const pet = appState.activePet;
  if (!pet) return;
  const sp = getSpecies(pet.speciesId);
  const stageInfo = sp.stages[pet.stage - 1];

  const stageNames = ['宝宝期', '成长期', '梦幻期'];
  els.stageBadge.textContent = `Lv.${pet.stage} ${stageNames[pet.stage - 1]}`;
  els.petDisplayName.textContent = pet.name;
  els.petStageTitle.textContent = `${sp.name} · ${stageInfo.title}`;

  els.barHunger.style.width = `${pet.hunger}%`;
  els.barHappy.style.width = `${pet.happy}%`;
  els.barClean.style.width = `${pet.clean}%`;

  // 进化条计算
  if (pet.stage >= 3) {
    els.evoLabel.innerHTML = '👑 <strong>已进化到最高梦幻形态！</strong>';
    els.evoNextHint.textContent = '继续陪它快乐玩耍吧~';
    els.barExp.style.width = '100%';
    els.evolveBtn.classList.add('hidden');
  } else {
    const needed = stageInfo.expNeeded;
    const pct = Math.min(100, Math.round((pet.exp / needed) * 100));
    els.evoLabel.innerHTML = `⭐ 成长魔法：<strong>${Math.min(pet.exp, needed)} / ${needed}</strong>`;
    els.barExp.style.width = `${pct}%`;

    if (pet.exp >= needed) {
      els.evoNextHint.textContent = '✨ 能量满啦！快点下面进化！';
      els.evolveBtn.classList.remove('hidden');
    } else {
      els.evoNextHint.textContent = `再喂食或玩耍就能进化成 ${sp.stages[pet.stage].title}！`;
      els.evolveBtn.classList.add('hidden');
    }
  }

  // 白天/黑夜睡眠状态
  els.petStage.classList.toggle('night-mode', pet.sleeping);
  els.petStage.classList.toggle('day-mode', !pet.sleeping);
  els.skyIcon.textContent = pet.sleeping ? '🌙' : '☀️';
  els.skyLabel.textContent = pet.sleeping ? '睡觉中' : '白天';
  els.sleepBlanket.classList.toggle('hidden', !pet.sleeping);

  renderPetCharacter();
  renderMesses();
  updateIdleSpeech();
}

// ======================== 核心照顾互动功能 ========================
function wakeIfSleeping() {
  const pet = appState.activePet;
  if (pet && pet.sleeping) {
    pet.sleeping = false;
    setSpeech('早安！睡得好香呀~ ☀️', true);
  }
}

// 1. 抚摸互动 (点击按钮或直接摸/点宠物)
function doPetAction(clientX = null, clientY = null) {
  const pet = appState.activePet;
  if (!pet) return;
  wakeIfSleeping();

  const sp = getSpecies(pet.speciesId);
  pet.happy = clamp(pet.happy + 10);
  addExp(4);

  soundEngine.playPetChirp(sp.pitch);
  setTempMood('blush', 1300);
  triggerPetJump();

  if (clientX !== null && clientY !== null) {
    const rect = els.petStage.getBoundingClientRect();
    const px = clamp(((clientX - rect.left) / rect.width) * 100, 10, 90);
    const py = clamp(((clientY - rect.top) / rect.height) * 100, 15, 85);
    spawnParticle('💖', px, py);
    spawnParticle('✨', px + (Math.random() * 12 - 6), py - 6);
  } else {
    spawnBurst(['💖', '💕', '✨'], 5);
  }

  const petSayings = ['好舒服呀~ 再摸摸我嘛！', '嘿嘿，最喜欢你了！', '贴贴！心里暖呼呼的~'];
  const line = petSayings[Math.floor(Math.random() * petSayings.length)];
  setSpeech(line, Math.random() < 0.45);

  saveGame();
  renderAllGameUI();
}

// 2. 喂食系统
function toggleFeedTray() {
  soundEngine.playBoop();
  if (activeTray === 'feed') {
    closeSubTray();
    return;
  }
  activeTray = 'feed';
  const pet = appState.activePet;
  const sp = getSpecies(pet.speciesId);

  els.subTray.innerHTML = '';
  FOODS.forEach((food) => {
    const isFav = food.id === sp.favoriteFood;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tray-item${isFav ? ' fav' : ''}`;
    btn.innerHTML = `<span>${food.emoji}</span><span>${food.name}${isFav ? ' ❤️最爱' : ''}</span>`;
    btn.addEventListener('click', () => feedPet(food, isFav));
    els.subTray.appendChild(btn);
  });
  els.subTray.classList.remove('hidden');
}

function feedPet(food, isFav) {
  const pet = appState.activePet;
  if (!pet) return;
  wakeIfSleeping();

  const bonus = isFav ? 8 : 0;
  pet.hunger = clamp(pet.hunger + food.hunger + bonus);
  pet.happy = clamp(pet.happy + food.happy + bonus);
  addExp(food.exp + (isFav ? 5 : 0));

  // 吃饱有小概率拉一坨可爱便便增加真实养宠乐趣
  if ((!pet.messes || pet.messes.length < 3) && Math.random() < 0.25) {
    pet.messes = pet.messes || [];
    pet.messes.push({
      id: Date.now() + Math.random(),
      x: Math.random() < 0.5 ? 18 + Math.random() * 14 : 68 + Math.random() * 14,
      y: 74 + Math.random() * 10,
      icon: '💩'
    });
  }

  soundEngine.playEat();
  setTempMood('eating', 1400);
  triggerPetJump();
  spawnBurst([food.emoji, '😋', '✨', '💖'], 6);

  const msg = isFav
    ? `哇！是我最爱的${food.name}！超好吃！`
    : `嚼嚼嚼~ ${food.name}真香呀！`;
  setSpeech(msg, true);

  closeSubTray();
  saveGame();
  renderAllGameUI();
}

// 3. 清理 / 洗香香系统
function startCleanBath() {
  const pet = appState.activePet;
  if (!pet) return;
  wakeIfSleeping();
  closeSubTray();

  // 清理地上便便
  if (pet.messes && pet.messes.length > 0) {
    pet.messes = [];
  }

  pet.clean = clamp(pet.clean + 28);
  pet.happy = clamp(pet.happy + 8);
  addExp(8);

  soundEngine.playClean();
  setTempMood('happy', 1500);
  setSpeech('咕噜咕噜洗泡泡浴！点泡泡一起洗香香吧！🫧', true);

  // 生成可点击搓洗的肥皂泡
  for (let i = 0; i < 6; i++) {
    const bubble = document.createElement('div');
    bubble.className = 'soap-bubble';
    const size = 34 + Math.random() * 24;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${26 + Math.random() * 48}%`;
    bubble.style.top = `${28 + Math.random() * 46}%`;
    bubble.addEventListener('click', (e) => {
      e.stopPropagation();
      soundEngine.playBubblePop(i);
      pet.clean = clamp(pet.clean + 8);
      addExp(2);
      spawnParticle('✨', parseFloat(bubble.style.left), parseFloat(bubble.style.top));
      bubble.remove();
      saveGame();
      renderAllGameUI();
    });
    els.fxLayer.appendChild(bubble);
    setTimeout(() => bubble.remove(), 5500);
  }

  saveGame();
  renderAllGameUI();
}

function cleanSingleMess(id, x, y) {
  const pet = appState.activePet;
  if (!pet) return;
  pet.messes = (pet.messes || []).filter((m) => m.id !== id);
  pet.clean = clamp(pet.clean + 14);
  pet.happy = clamp(pet.happy + 6);
  addExp(5);

  soundEngine.playClean();
  spawnParticle('✨', x, y);
  setSpeech('清理干净啦！空气好清新~ 🌸', true);
  saveGame();
  renderAllGameUI();
}

// 4. 互动玩耍与迷你小游戏
function togglePlayTray() {
  soundEngine.playBoop();
  if (activeTray === 'play') {
    closeSubTray();
    return;
  }
  activeTray = 'play';
  const games = [
    { id: 'bubbles', icon: '🫧', label: '吹泡泡' },
    { id: 'stars', icon: '⭐', label: '接星星' },
    { id: 'ball', icon: '⚽', label: '踢皮球' },
    { id: 'dance', icon: '🎵', label: '跳跳舞' }
  ];

  els.subTray.innerHTML = '';
  games.forEach((g) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tray-item';
    btn.innerHTML = `<span>${g.icon}</span><span>${g.label}</span>`;
    btn.addEventListener('click', () => startPlayActivity(g.id));
    els.subTray.appendChild(btn);
  });
  els.subTray.classList.remove('hidden');
}

function closeSubTray() {
  activeTray = null;
  els.subTray.classList.add('hidden');
}

function startPlayActivity(type) {
  const pet = appState.activePet;
  if (!pet) return;
  wakeIfSleeping();
  closeSubTray();

  if (type === 'dance') {
    soundEngine.playSparkle();
    setTempMood('excited', 2400);
    els.petActor.classList.add('dance');
    spawnBurst(['🎵', '🎶', '🌟', '💖'], 8);
    setSpeech('啦啦啦~ 一起跳快乐舞！💃', true);
    pet.happy = clamp(pet.happy + 18);
    pet.hunger = clamp(pet.hunger - 4);
    addExp(12);
    saveGame();
    renderAllGameUI();
    setTimeout(() => els.petActor.classList.remove('dance'), 2400);
    return;
  }

  // 启动舞台小游戏
  stopMiniGame();
  activeGameType = type;
  els.minigameLayer.classList.remove('hidden');
  els.minigameCanvas.innerHTML = '';

  if (type === 'bubbles') {
    els.minigameTitle.textContent = '🫧 点破彩色泡泡！(点一次得星星)';
    setSpeech('哇！好多泡泡呀，快来戳破它们！', true);
    spawnGameBubble();
    activeGameInterval = setInterval(spawnGameBubble, 750);
  } else if (type === 'stars') {
    els.minigameTitle.textContent = '⭐ 点一点天上掉下的星星糖果！';
    setSpeech('快接住亮晶晶的小星星！✨', true);
    spawnFallingStar();
    activeGameInterval = setInterval(spawnFallingStar, 700);
  } else if (type === 'ball') {
    els.minigameTitle.textContent = '⚽ 点皮球和宝宝一起踢球！';
    setSpeech('踢皮球咯！点一下皮球就会弹起来！', true);
    spawnBouncyBall();
  }
}

function spawnGameBubble() {
  if (activeGameType !== 'bubbles') return;
  const el = document.createElement('div');
  el.className = 'game-target soap-bubble';
  const size = 44 + Math.random() * 28;
  el.style.width = `${size}px`;
  el.style.height = `${size}px`;
  el.style.left = `${8 + Math.random() * 78}%`;
  el.style.top = `${15 + Math.random() * 68}%`;

  el.addEventListener('click', () => {
    bubblePopCounter++;
    soundEngine.playBubblePop(bubblePopCounter);
    const pet = appState.activePet;
    if (pet) {
      pet.happy = clamp(pet.happy + 5);
      addExp(3);
      saveGame();
      renderAllGameUI();
    }
    triggerPetJump();
    spawnParticle('🌟', parseFloat(el.style.left), parseFloat(el.style.top));
    el.remove();
  });

  els.minigameCanvas.appendChild(el);
  setTimeout(() => el.remove(), 3600);
}

function spawnFallingStar() {
  if (activeGameType !== 'stars') return;
  const icons = ['⭐', '🌟', '🍬', '🍭', '🎈'];
  const el = document.createElement('div');
  el.className = 'game-target';
  el.textContent = icons[Math.floor(Math.random() * icons.length)];
  el.style.fontSize = '2.4rem';
  el.style.left = `${10 + Math.random() * 76}%`;
  el.style.top = '0%';
  el.style.transition = 'top 3.2s linear';

  el.addEventListener('click', () => {
    soundEngine.playSparkle();
    const pet = appState.activePet;
    if (pet) {
      pet.happy = clamp(pet.happy + 6);
      addExp(4);
      saveGame();
      renderAllGameUI();
    }
    setTempMood('excited', 900);
    spawnParticle('💖', parseFloat(el.style.left), 50);
    el.remove();
  });

  els.minigameCanvas.appendChild(el);
  requestAnimationFrame(() => {
    el.style.top = '82%';
  });
  setTimeout(() => el.remove(), 3300);
}

function spawnBouncyBall() {
  const el = document.createElement('div');
  el.className = 'game-target';
  el.textContent = '⚽';
  el.style.fontSize = '3.2rem';
  el.style.left = '22%';
  el.style.top = '62%';
  el.style.transition = 'left 0.45s cubic-bezier(0.34,1.56,0.64,1), top 0.45s cubic-bezier(0.34,1.56,0.64,1)';

  el.addEventListener('click', () => {
    soundEngine.playBoop();
    const nx = 14 + Math.random() * 70;
    const ny = 22 + Math.random() * 56;
    el.style.left = `${nx}%`;
    el.style.top = `${ny}%`;

    const pet = appState.activePet;
    if (pet) {
      pet.happy = clamp(pet.happy + 7);
      pet.hunger = clamp(pet.hunger - 1);
      addExp(4);
      saveGame();
      renderAllGameUI();
    }
    triggerPetJump();
    setTempMood('excited', 800);
    spawnParticle('✨', nx, ny);
  });

  els.minigameCanvas.appendChild(el);
}

function stopMiniGame() {
  activeGameType = null;
  clearInterval(activeGameInterval);
  activeGameInterval = null;
  els.minigameLayer.classList.add('hidden');
  els.minigameCanvas.innerHTML = '';
}

// ======================== 进化系统 ========================
function triggerEvolution() {
  const pet = appState.activePet;
  if (!pet || pet.stage >= 3) return;
  const sp = getSpecies(pet.speciesId);
  const currentStageData = sp.stages[pet.stage - 1];
  if (pet.exp < currentStageData.expNeeded) return;

  pet.stage += 1;
  pet.exp = 0;
  pet.hunger = 100;
  pet.happy = 100;
  pet.clean = 100;

  appState.album[pet.speciesId] = Math.max(appState.album[pet.speciesId] || 1, pet.stage);
  saveGame(true);

  const newStage = sp.stages[pet.stage - 1];
  soundEngine.playEvolve();
  soundEngine.speak(`哇！${pet.name}进化成${newStage.title}啦！`, true);

  els.evolveSvgWrap.innerHTML = renderPetSVG(pet.speciesId, pet.stage, 'excited');
  els.evolveNewTitle.textContent = `进化成：Lv.${pet.stage} ${newStage.title}`;
  els.evolveNewDesc.textContent = newStage.desc;
  els.evolveModal.classList.remove('hidden');

  renderAllGameUI();
}

// ======================== 图鉴与重置 ========================
function openAlbumModal() {
  soundEngine.playBoop();
  els.albumGrid.innerHTML = '';

  PET_SPECIES.forEach((sp) => {
    const unlockedStage = appState.album[sp.id] || 0;
    const item = document.createElement('div');
    item.className = `album-item${unlockedStage === 0 ? ' locked' : ''}`;
    const showStage = unlockedStage > 0 ? unlockedStage : 1;
    item.innerHTML = `
      <div class="album-item-svg">${renderPetSVG(sp.id, showStage, unlockedStage > 0 ? 'happy' : 'normal')}</div>
      <div class="album-item-name">${sp.name}</div>
      <div class="album-item-stage">${unlockedStage > 0 ? `已解锁 Lv.${unlockedStage}` : '还未领养'}</div>
    `;
    els.albumGrid.appendChild(item);
  });

  els.albumModal.classList.remove('hidden');
}

function switchPetKeepAlbum() {
  soundEngine.playBoop();
  stopMiniGame();
  closeSubTray();
  appState.activePet = null;
  saveGame();
  els.resetModal.classList.add('hidden');
  showScreen('adopt');
}

function clearAllCache() {
  soundEngine.playBoop();
  stopMiniGame();
  closeSubTray();
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {}
  appState.activePet = null;
  appState.album = {};
  appState.settings = { soundEnabled: true, voiceEnabled: true };
  syncAudioUI();
  els.resetModal.classList.add('hidden');
  showScreen('adopt');
}

// ======================== 温柔状态自然流逝 ========================
function startLifecycleLoop() {
  setInterval(() => {
    const pet = appState.activePet;
    if (!pet) return;

    if (pet.sleeping) {
      pet.happy = clamp(pet.happy + 2);
      pet.clean = clamp(pet.clean + 1);
    } else {
      pet.hunger = clamp(pet.hunger - 1);
      pet.happy = clamp(pet.happy - 1);
      pet.clean = clamp(pet.clean - (pet.messes && pet.messes.length ? 2 : 1));
    }

    // 保护底线，永远不会死去或让小朋友难过
    pet.hunger = Math.max(15, pet.hunger);
    pet.happy = Math.max(15, pet.happy);
    pet.clean = Math.max(15, pet.clean);

    saveGame();
    renderAllGameUI();
  }, 16000);
}

// ======================== 事件绑定 ========================
function bindEvents() {
  // 领养命名弹窗
  els.closeAdoptModal.addEventListener('click', () => {
    soundEngine.playBoop();
    els.adoptModal.classList.add('hidden');
  });

  els.presetNames.querySelectorAll('.name-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      soundEngine.playBoop();
      els.petNameInput.value = chip.dataset.name;
    });
  });

  els.confirmAdoptBtn.addEventListener('click', confirmAdopt);

  // 声音与图鉴按钮
  const toggleSound = () => {
    appState.settings.soundEnabled = !appState.settings.soundEnabled;
    syncAudioUI();
    saveGame();
    if (appState.settings.soundEnabled) soundEngine.playBoop();
  };

  els.adoptSoundBtn.addEventListener('click', toggleSound);
  els.soundToggleBtn.addEventListener('click', toggleSound);

  els.voiceToggleBtn.addEventListener('click', () => {
    appState.settings.voiceEnabled = !appState.settings.voiceEnabled;
    syncAudioUI();
    saveGame();
    soundEngine.playBoop();
    if (appState.settings.voiceEnabled) {
      soundEngine.speak('小宠物语音打开啦！', true);
    }
  });

  els.adoptAlbumBtn.addEventListener('click', openAlbumModal);
  els.albumBtn.addEventListener('click', openAlbumModal);
  els.closeAlbumModal.addEventListener('click', () => {
    soundEngine.playBoop();
    els.albumModal.classList.add('hidden');
  });

  // 保存与重选/清缓存
  els.saveBtn.addEventListener('click', () => {
    soundEngine.playSparkle();
    saveGame(true);
  });

  els.resetBtn.addEventListener('click', () => {
    soundEngine.playBoop();
    els.resetModal.classList.remove('hidden');
  });
  els.switchPetBtn.addEventListener('click', switchPetKeepAlbum);
  els.clearCacheBtn.addEventListener('click', clearAllCache);
  els.cancelResetBtn.addEventListener('click', () => {
    soundEngine.playBoop();
    els.resetModal.classList.add('hidden');
  });

  // 白天/睡眠切换
  els.skyToggleBtn.addEventListener('click', () => {
    const pet = appState.activePet;
    if (!pet) return;
    pet.sleeping = !pet.sleeping;
    if (pet.sleeping) {
      stopMiniGame();
      closeSubTray();
      soundEngine.playLullaby();
      soundEngine.speak(`晚安呀，${pet.name}要盖被子睡觉觉啦~`, true);
    } else {
      soundEngine.playSparkle();
      soundEngine.speak('睡醒啦！又是元气满满的一天！', true);
    }
    saveGame();
    renderAllGameUI();
  });

  // 直接点击或抚摸宠物身体
  els.petActor.addEventListener('click', (e) => {
    doPetAction(e.clientX, e.clientY);
  });

  els.petActor.addEventListener('pointermove', (e) => {
    if (e.buttons === 1 || e.pointerType === 'touch') {
      const now = Date.now();
      if (now - lastStrokeTime > 420) {
        lastStrokeTime = now;
        doPetAction(e.clientX, e.clientY);
      }
    }
  });

  // 底部 4 个大按钮
  els.btnFeed.addEventListener('click', toggleFeedTray);
  els.btnPlay.addEventListener('click', togglePlayTray);
  els.btnClean.addEventListener('click', startCleanBath);
  els.btnPet.addEventListener('click', () => doPetAction());

  // 小游戏关闭
  els.minigameCloseBtn.addEventListener('click', () => {
    soundEngine.playBoop();
    stopMiniGame();
  });

  // 进化按钮与进化确认
  els.evolveBtn.addEventListener('click', triggerEvolution);
  els.evolveOkBtn.addEventListener('click', () => {
    soundEngine.playSparkle();
    els.evolveModal.classList.add('hidden');
  });
}

// ======================== 初始化入口 ========================
function init() {
  loadGame();
  syncAudioUI();
  renderAdoptGrid();
  bindEvents();
  startLifecycleLoop();

  if (appState.activePet) {
    showScreen('game');
    renderAllGameUI();
  } else {
    showScreen('adopt');
  }
}

document.addEventListener('DOMContentLoaded', init);
