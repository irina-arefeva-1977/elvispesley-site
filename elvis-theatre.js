// Живой 60 FPS 2.5D-театр пантомим, сезонных образов и помощника «Элвис-консьерж»
document.addEventListener("DOMContentLoaded", () => {
  const helper = document.getElementById("elvisHelper");
  const actor = document.getElementById("elvisActor");
  const tracks = document.getElementById("elvisTracks");
  const trigger = document.getElementById("elvisTrigger");
  const panel = document.getElementById("elvisPanel");
  const closeBtn = document.getElementById("elvisCloseBtn");
  const hideBtn = document.getElementById("elvisHideBtn");
  const dismissBtn = document.getElementById("elvisDismissBtn");
  const miniBtn = document.getElementById("elvisMiniBtn");
  const avatarWrap = document.getElementById("elvisAvatarWrap");
  const speechMini = document.getElementById("elvisSpeechMini");
  const speechEl = document.getElementById("elvisSpeech");
  const particlesEl = document.getElementById("elvisParticles");
  const salonStatusEl = document.getElementById("elvisSalonStatus");
  const soundBtn = document.getElementById("elvisSoundBtn");
  const menuView = document.getElementById("elvisMenuView");
  const calcView = document.getElementById("elvisCalcView");
  const guideView = document.getElementById("elvisGuideView");
  const calcWeightsWrap = document.getElementById("elvisCalcWeightsWrap");
  const calcResultEl = document.getElementById("elvisCalcResult");
  const calcBookBtn = document.getElementById("elvisCalcBookBtn");
  const guideAnswerEl = document.getElementById("elvisGuideAnswer");
  const petCountEl = document.getElementById("elvisPetCount");

  if (!helper || !actor || !trigger || !panel) return;

  // Кости 2.5D-скелета
  const rigRoot = document.getElementById("rigRoot");
  const rigShadow = document.getElementById("elvisShadow");
  const rigTorso = document.getElementById("rigTorso");
  const rigHead = document.getElementById("rigHeadGroup");
  const rigEarL = document.getElementById("rigEarL");
  const rigEarR = document.getElementById("rigEarR");
  const rigPomp = document.getElementById("rigPompadour");
  const rigGlasses = document.getElementById("rigGlasses");
  const rigArmL = document.getElementById("rigArmLGroup");
  const rigArmR = document.getElementById("rigArmR");
  const rigLegL = document.getElementById("rigLegL");
  const rigLegR = document.getElementById("rigLegR");
  const rigTail = document.getElementById("rigTail");
  const rigGuitar = document.getElementById("rigPropGuitar");
  const rigDryer = document.getElementById("rigPropDryer");
  const rigComb = document.getElementById("rigPropComb");
  const rigSantaHat = document.getElementById("rigSantaHat");
  const rigLoveCrown = document.getElementById("rigLoveCrown");
  const rigHalloweenHat = document.getElementById("rigHalloweenHat");
  const rigHeadWink = document.getElementById("rigHeadWink");
  const rigHeadSleep = document.getElementById("rigHeadSleep");
  const rigHeadTongue = document.getElementById("rigHeadTongue");
  const rigLapelPin = document.getElementById("rigLapelPin");
  const rigSummerGlint = document.getElementById("rigSummerGlint");
  const rewardCard = document.getElementById("elvisRewardCard");
  const rewardCloseBtn = document.getElementById("elvisRewardCloseBtn");
  const stickerUnlockedEl = document.getElementById("elvisStickerUnlocked");

  // Сценические оверлеи
  const fxSpotlight = document.getElementById("fxSpotlight");
  const fxFluff = document.getElementById("fxFluff");
  const fxWind = document.getElementById("fxWind");
  const fxFlyingComb = document.getElementById("fxFlyingComb");
  const fxShoeSpark = document.getElementById("fxShoeSpark");
  const fxZzz = document.getElementById("fxZzz");

  const BRIDGE = window.ElvisSiteBridge || {};
  const REDUCED_MOTION = false;
  const MINIMIZED_KEY = "elvis_helper_minimized_v2";
  const SEASON_KEY = "elvis_season_mode";
  const STICKER_KEY = "elvis_fluff_caught";

  // Статус работы салона по МСК
  if (salonStatusEl) {
    const mskHour = new Date(Date.now() + 3 * 3600 * 1000).getUTCHours();
    salonStatusEl.textContent = mskHour >= 10 && mskHour < 21
      ? "🟢 Салон открыт до 21:00"
      : "🌙 Откроемся в 10:00 • запись 24/7";
  }

  // Сезонные и праздничные образы (Пункт 4)
  const detectAutoSeason = () => {
    const msk = new Date(Date.now() + 3 * 3600 * 1000);
    const month = msk.getUTCMonth() + 1;
    const day = msk.getUTCDate();
    if ((month === 2 && day >= 12 && day <= 15) || (month === 3 && day >= 5 && day <= 9)) {
      return "holiday-love";
    }
    if ((month === 10 && day >= 28) || (month === 11 && day <= 2)) {
      return "holiday-halloween";
    }
    if (month === 12 || month === 1) return "winter";
    if (month >= 2 && month <= 5) return "spring";
    if (month >= 6 && month <= 8) return "summer";
    return "classic";
  };

  let seasonMode = "auto";
  try {
    seasonMode = localStorage.getItem(SEASON_KEY) || "auto";
  } catch (_) {}

  const SEASON_PINS = {
    winter: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><g stroke="#D9F4FF" stroke-width="2" stroke-linecap="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="3.3" y1="7" x2="20.7" y2="17"/><line x1="20.7" y1="7" x2="3.3" y2="17"/></g><circle cx="12" cy="12" r="3" fill="#FFF7D6" stroke="#7AD8FF" stroke-width="1.4"/></svg>`,
    spring: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M5 17 C7 13, 10 13, 11 16 C8 19, 6 19, 5 17 Z" fill="#46A84E"/><path d="M19 17 C17 13, 14 13, 13 16 C16 19, 18 19, 19 17 Z" fill="#46A84E"/><circle cx="12" cy="10" r="6.5" fill="#E32645" stroke="#8C0F26" stroke-width="1.2"/><path d="M9 10 C9 7.5, 14.5 7.5, 14.5 10 C14.5 12.2, 10.5 12.5, 10.5 10.2" fill="none" stroke="#FFC2CE" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    summer: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="6" r="4.2" fill="#FF5D8F"/><circle cx="17.7" cy="10.2" r="4.2" fill="#FF709D"/><circle cx="15.5" cy="16.8" r="4.2" fill="#FF5D8F"/><circle cx="8.5" cy="16.8" r="4.2" fill="#FF709D"/><circle cx="6.3" cy="10.2" r="4.2" fill="#FF5D8F"/><circle cx="12" cy="12" r="3.4" fill="#FFE066" stroke="#D98200" stroke-width="1"/></svg>`,
    classic: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><polygon points="13,2 6,13 11.5,13 10,22 18,10.5 12.5,10.5" fill="#FFD95E" stroke="#9B6800" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
    "holiday-love": `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 21 C12 21, 3 14.2, 3 8.5 C3 5.4, 5.5 3.4, 8.2 3.8 C10 4.1, 11.3 5.2, 12 6.5 C12.7 5.2, 14 4.1, 15.8 3.8 C18.5 3.4, 21 5.4, 21 8.5 C21 14.2, 12 21, 12 21 Z" fill="#E82C54" stroke="#FFE082" stroke-width="1.3"/></svg>`,
    "holiday-halloween": `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 4 C12 2.5, 13.5 2, 15 2.5" fill="none" stroke="#5CB85C" stroke-width="2" stroke-linecap="round"/><ellipse cx="12" cy="13.5" rx="8.5" ry="6.8" fill="#F28C28" stroke="#8C4200" stroke-width="1.2"/><polygon points="8.5,12 10.5,10.5 11,12.5" fill="#2A0E3C"/><polygon points="15.5,12 13.5,10.5 13,12.5" fill="#2A0E3C"/><path d="M8.5 16 Q12 18.2 15.5 16" fill="none" stroke="#2A0E3C" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  };

  const applySeasonLook = () => {
    const active = seasonMode === "auto" ? detectAutoSeason() : seasonMode;
    helper.setAttribute("data-season", active);
    if (rigSantaHat) rigSantaHat.toggleAttribute("hidden", active !== "winter");
    if (rigLoveCrown) rigLoveCrown.toggleAttribute("hidden", active !== "holiday-love");
    if (rigHalloweenHat) rigHalloweenHat.toggleAttribute("hidden", active !== "holiday-halloween");
    if (rigSummerGlint) rigSummerGlint.toggleAttribute("hidden", active !== "summer");
    if (rigLapelPin) {
      rigLapelPin.innerHTML = SEASON_PINS[active] || SEASON_PINS.classic;
      rigLapelPin.toggleAttribute("hidden", false);
    }
    document.querySelectorAll("[data-season-btn]").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-season-btn") === seasonMode);
    });
    return active;
  };
  applySeasonLook();

  // Живые студийные звуки гитары и мягких эффектов (Пункт 3 — выкл. по умолчанию)
  let soundEnabled = false;
  let currentAudio = null;
  const SOUND_BANK = {
    riff: { src: "audio/guitar-riff.mp3?v=1", volume: 0.42 },
    chord: { src: "audio/guitar-chord.mp3?v=1", volume: 0.4 },
    chime: { src: "audio/sparkle.mp3?v=1", volume: 0.36 },
    whoosh: { src: "audio/whoosh.mp3?v=1", volume: 0.34 },
  };
  const audioPool = {};

  const stopCurrentAudio = () => {
    if (!currentAudio) return;
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch (_) {}
    currentAudio = null;
  };

  const playSound = (key) => {
    if (!soundEnabled) return;
    const cfg = SOUND_BANK[key];
    if (!cfg) return;
    try {
      let a = audioPool[key];
      if (!a) {
        a = new Audio(cfg.src);
        a.preload = "auto";
        audioPool[key] = a;
      }
      stopCurrentAudio();
      a.volume = cfg.volume;
      a.currentTime = 0;
      currentAudio = a;
      const p = a.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (_) {}
  };

  const playGuitarRiff = () => playSound("riff");
  const playGuitarChord = () => playSound("chord");
  const playChime = () => playSound("chime");
  const playWhoosh = () => playSound("whoosh");

  const updateSoundBtn = () => {
    if (!soundBtn) return;
    soundBtn.textContent = soundEnabled ? "🔊" : "🔇";
    soundBtn.classList.toggle("is-on", soundEnabled);
    soundBtn.title = soundEnabled ? "Выключить звук номеров" : "Включить живые звуки (гитара и эффекты)";
  };
  updateSoundBtn();

  if (soundBtn) {
    soundBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      updateSoundBtn();
      if (soundEnabled) {
        playGuitarChord();
      } else {
        stopCurrentAudio();
      }
    });
  }

  // Точные цены салона (1-в-1 с прайсом на сайте)
  const ELVIS_PRICES = {
    cut: {
      label: "Стригущиеся породы",
      bookingReason: "Комплекс Super Star (Artero)",
      rows: {
        XS: ["2 200 ₽ (50 мин)", "3 000 ₽ (2 ч)", "2 700 ₽ (1 ч 5 м)", "3 700 ₽ (2 ч)"],
        S: ["2 500 ₽ (1 ч)", "3 500 ₽ (2 ч)", "3 000 ₽ (1 ч 5 м)", "4 500 ₽ (2 ч)"],
        M: ["2 800 ₽ (1 ч 45 м)", "4 000 ₽ (2 ч 30 м)", "3 500 ₽ (1 ч 45 м)", "5 000 ₽ (2 ч 45 м)"],
        L: ["3 500 ₽ (2 ч 30 м)", "4 700 ₽ (4 ч)", "4 500 ₽ (2 ч 45 м)", "5 500 ₽ (4 ч 15 м)"],
        XL: ["4 000 ₽ (3 ч)", "5 500 ₽ (5 ч)", "5 000 ₽ (3 ч 15 м)", "6 500 ₽ (4 ч 30 м)"],
        XXL: ["5 000 ₽ (3 ч)", "6 500 ₽ (4 ч)", "6 000 ₽ (2 ч 30 м)", "8 000 ₽ (4 ч)"],
      },
      names: ["Super Star без стрижки", "Super Star со стрижкой", "Dog-n-Roll без стрижки", "Dog-n-Roll со стрижкой"],
    },
    long: {
      label: "Длинношёрстные (линька)",
      bookingReason: "Экспресс-линька",
      rows: {
        XS: ["1 000 ₽ (1 ч)", "2 000 ₽ (1 ч)", "1 500 ₽ (1 ч 15 м)", "3 000 ₽ (1 ч 15 м)"],
        S: ["1 250 ₽ (1 ч)", "2 500 ₽ (1 ч 30 м)", "1 750 ₽ (1 ч 15 м)", "3 500 ₽ (1 ч 45 м)"],
        M: ["1 500 ₽ (1 ч)", "3 000 ₽ (2 ч)", "2 250 ₽ (1 ч 15 м)", "4 500 ₽ (2 ч 15 м)"],
        L: ["2 500 ₽ (1 ч 30 м)", "5 000 ₽ (3 ч 30 м)", "3 000 ₽ (1 ч 45 м)", "6 000 ₽ (3 ч 45 м)"],
        XL: ["3 500 ₽ (1 ч 30 м)", "6 000 ₽ (4 ч 30 м)", "4 000 ₽ (1 ч 45 м)", "7 000 ₽ (4 ч 45 м)"],
        XXL: ["4 500 ₽ (1 ч 45 м)", "7 000 ₽ (3 ч)", "4 700 ₽ (1 ч 30 м)", "8 000 ₽ (3 ч)"],
      },
      names: ["Super Star: вычес", "Super Star: линька с мытьём", "Dog-n-Roll: вычес", "Dog-n-Roll: линька + SPA"],
    },
    short: {
      label: "Короткошёрстные (линька)",
      bookingReason: "Экспресс-линька",
      rows: {
        XS: ["800 ₽ (30 мин)", "1 500 ₽ (1 ч)", "1 000 ₽ (45 мин)", "2 000 ₽ (1 ч 15 м)"],
        S: ["1 200 ₽ (40 мин)", "2 000 ₽ (1 ч 15 м)", "1 500 ₽ (50 мин)", "2 500 ₽ (1 ч 30 м)"],
        M: ["1 500 ₽ (50 мин)", "2 500 ₽ (1 ч 40 м)", "2 000 ₽ (1 ч)", "3 000 ₽ (1 ч 50 м)"],
        L: ["2 000 ₽ (1 ч)", "3 500 ₽ (2 ч)", "2 500 ₽ (1 ч 10 м)", "4 000 ₽ (2 ч 15 м)"],
        XL: ["2 500 ₽ (1 ч 10 м)", "4 000 ₽ (2 ч 20 м)", "3 000 ₽ (1 ч 20 м)", "4 500 ₽ (2 ч 35 м)"],
        XXL: ["3 000 ₽ (1 ч 20 м)", "4 500 ₽ (2 ч 40 м)", "3 500 ₽ (1 ч 35 м)", "5 000 ₽ (3 ч)"],
      },
      names: ["Super Star: вычес", "Super Star: линька с мытьём", "Dog-n-Roll: вычес", "Dog-n-Roll: линька + SPA"],
    },
    trim: {
      label: "Триммингуемые породы",
      bookingReason: "Комплекс Super Star (Artero)",
      rows: {
        XS: ["2 000 ₽ (50 мин)", "3 000 ₽ (1 ч 30 м)", "2 200 ₽ (1 ч 5 м)", "4 000 ₽ (1 ч 45 м)"],
        S: ["2 200 ₽ (1 ч)", "4 000 ₽ (2 ч)", "3 000 ₽ (1 ч 15 м)", "5 000 ₽ (2 ч 15 м)"],
        M: ["2 800 ₽ (1 ч 45 м)", "5 000 ₽ (3 ч)", "4 000 ₽ (1 ч 45 м)", "6 000 ₽ (3 ч 15 м)"],
        L: ["3 500 ₽ (2 ч 30 м)", "6 000 ₽ (4 ч)", "5 000 ₽ (2 ч 45 м)", "7 000 ₽ (4 ч 15 м)"],
        XL: ["4 000 ₽ (3 ч)", "7 000 ₽ (5 ч)", "5 500 ₽ (3 ч 15 м)", "8 000 ₽ (5 ч 15 м)"],
        XXL: ["4 500 ₽ (3 ч)", "8 000 ₽ (5 ч 30 м)", "6 000 ₽ (2 ч 30 м)", "8 500 ₽ (6 ч)"],
      },
      names: ["Super Star без тримминга", "Super Star с триммингом", "Dog-n-Roll без тримминга", "Dog-n-Roll с триммингом"],
    },
    cats: {
      label: "Кошки и мейн-куны (без седации)",
      bookingReason: "Груминг для кошки / мейн-куна",
      fixed: [
        ["Короткошёрстные (вычес / Cat Star (Artero) / Cat-n-Roll (True Iconic))", "2 500 – 4 000 ₽"],
        ["Длинношёрстные (вычес / Cat Star (Artero) / Cat-n-Roll (True Iconic))", "3 000 – 4 500 ₽"],
        ["Мейн-куны (вычес / Cat Star (Artero) / Cat-n-Roll (True Iconic))", "3 000 – 5 500 ₽"],
      ],
    },
    puppy: {
      label: "Щенки и котята до 6 мес.",
      bookingReason: "Комплекс New Star для щенка / котёнка (2 500 ₽)",
      fixed: [["Комплекс «New Star» (знакомство, мытьё, сушка, гигиена)", "2 500 ₽ (1 ч 30 м)"]],
    },
  };

  const SECTION_GREETINGS = {
    "#promos": "Смотрите акции! Новым гостям дарим −500 ₽ на первый полный комплекс с мытьём.",
    "#services": "Откройте «🧮 Цены» — сразу покажу точную стоимость и время по весу!",
    "#gallery": "Все 31 модель и пары До/После — живая работа Ирины и Насти без наркоза.",
    "#videos": "Включите звук на видео 🔊 — услышите атмосферу салона!",
    "#masters": "Ирина (опыт в ветклинике) и Настя (7 МК) найдут подход даже к пугливому хвостику.",
    "#contacts": "Мы в 4 мин от м. Василеостровская! Позвоните у арки д. 46 — откроем ворота.",
  };

  const GUIDE_SITUATIONS = {
    shed: {
      text: "🏠 <b>Много шерсти дома?</b><br>Идеально подойдёт <b>Экспресс-линька с мытьём</b> (убираем до 90% подшёрстка без машинки). Для корги/шпица M–L: <b>3 000 – 5 000 ₽</b>.",
      reason: "Экспресс-линька",
      serviceIdx: 4,
    },
    tangle: {
      text: "✂️ <b>Заросла шерсть или колтуны?</b><br>Советуем VIP-комплекс <b>Dog-n-Roll</b> на True Iconic с восстанавливающей маской (от <b>3 700 ₽</b>), бережным разбором колтунов и стрижкой!",
      reason: "VIP-комплекс Dog-n-Roll / SPA (True Iconic)",
      serviceIdx: 2,
    },
    cat: {
      text: "🐱 <b>Котик или мейн-кун?</b><br>Работаем <b>строго без наркоза и седации</b>! Вычес, Cat Star или Cat-n-Roll от <b>2 500 ₽</b> (мейн-куны от 3 000 ₽). Новым гостям −500 ₽.",
      reason: "Груминг для кошки / мейн-куна",
      serviceIdx: 3,
    },
    puppy: {
      text: "🍼 <b>Щенок или котёнок до 6 мес.?</b><br>Для первого знакомства — комплекс <b>«New Star» за 2 500 ₽</b> (1,5 часа): мягкое купание, сушка и забота без страха!",
      reason: "Комплекс New Star для щенка / котёнка (2 500 ₽)",
      serviceIdx: 5,
    },
  };

  // =========================================================================
  // 60 FPS Движок скелетной 2.5D-анимации и Театр 8 комедийных пантомим
  // =========================================================================
  let minimized = false;
  let rafId = null;
  let directorTimer = null;
  let miniSpeechTimer = null;
  let petClicks = 0;
  let lastSceneIdx = -1;
  let calcCat = "cut";
  let calcWeight = "XS";

  // Физическое состояние скелета и курсора
  let pointerDx = 0;
  let pointerDy = 0;
  let lookX = 0;
  let lookY = 0;
  let xPos = 0; // сдвиг влево от правого края (>= 0)
  let walkTarget = null;
  let walkReverse = false;
  let lastFootstepX = 0;
  let faceFlip = false;

  // Текущая сценка-пантомима: { name, start, duration }
  let scene = null;

  // Плавное состояние каждой кости (интерполируется на 60 FPS!)
  const cur = {
    rootY: 0,
    rootRot: 0,
    rootSqX: 1,
    rootSqY: 1,
    headRot: 0,
    headY: 0,
    pompRot: 0,
    pompSqY: 1,
    earL: 0,
    earR: 0,
    glassesY: 0,
    glassesRot: 0,
    armL: 0,
    armR: 0,
    legL: 0,
    legR: 0,
    tail: 0,
    guitarOp: 0,
    guitarRot: 0,
    dryerOp: 0,
    dryerRot: 0,
    combOp: 0,
    combRot: 0,
    combX: 0,
    combY: 0,
  };

  const lerp = (a, b, k) => a + (b - a) * k;

  const getMaxWalkX = () => {
    if (window.innerWidth <= 680) return Math.max(40, Math.min(130, window.innerWidth - 170));
    return Math.max(100, Math.min(480, window.innerWidth - 200));
  };

  const spawnParticle = (glyph, xPct, yPct, tx, ty, rot = 20, delayMs = 0) => {
    if (!particlesEl || REDUCED_MOTION || minimized) return;
    const el = document.createElement("span");
    el.className = "elvis-particle";
    el.textContent = glyph;
    el.style.left = `${xPct}%`;
    el.style.top = `${yPct}%`;
    el.style.setProperty("--tx", `${Math.round(tx)}px`);
    el.style.setProperty("--ty", `${Math.round(ty)}px`);
    el.style.setProperty("--rot", `${Math.round(rot)}deg`);
    if (delayMs > 0) el.style.animationDelay = `${delayMs}ms`;
    particlesEl.appendChild(el);
    setTimeout(() => el.remove(), 1250);
  };

  const burstParticles = (count, glyphs) => {
    for (let i = 0; i < count; i++) {
      spawnParticle(
        glyphs[i % glyphs.length],
        22 + Math.random() * 56,
        12 + Math.random() * 40,
        (Math.random() - 0.5) * 90,
        -38 - Math.random() * 58,
        (Math.random() - 0.5) * 60,
        i * 45
      );
    }
  };

  const spawnFootprint = (goldSpark = false) => {
    if (!tracks || REDUCED_MOTION || minimized) return;
    const r = trigger.getBoundingClientRect();
    if (!r.width) return;
    const el = document.createElement("span");
    el.className = "elvis-track-paw";
    el.textContent = goldSpark ? "✦" : "🐾";
    el.style.left = `${Math.round(r.left + r.width * (0.35 + Math.random() * 0.25))}px`;
    el.style.top = `${Math.round(r.bottom - 12)}px`;
    tracks.appendChild(el);
    setTimeout(() => el.remove(), 1450);
  };

  const showCue = (text, ms = 2200) => {
    if (!speechMini || minimized || !panel.hidden || !text) return;
    speechMini.textContent = text;
    speechMini.hidden = false;
    clearTimeout(miniSpeechTimer);
    miniSpeechTimer = setTimeout(() => {
      speechMini.hidden = true;
    }, ms);
  };

  const setPlayingButton = (name) => {
    document.querySelectorAll("[data-elvis-scene]").forEach((b) => {
      b.classList.toggle("is-playing", Boolean(name) && b.getAttribute("data-elvis-scene") === name);
    });
  };

  const clearSceneFx = () => {
    setPlayingButton("");
    if (fxSpotlight) fxSpotlight.hidden = true;
    if (fxFluff) fxFluff.hidden = true;
    if (fxWind) fxWind.hidden = true;
    if (fxFlyingComb) fxFlyingComb.hidden = true;
    if (fxShoeSpark) fxShoeSpark.hidden = true;
    if (fxZzz) fxZzz.hidden = true;
  };

  const startScene = (name, fromUserClick = false) => {
    if (minimized || REDUCED_MOTION) return;
    clearSceneFx();
    setPlayingButton(name);
    walkTarget = null;
    walkReverse = false;
    const now = performance.now();

    const durations = {
      blowdry: 6400,
      fluffhunt: 9000,
      concert: 6400,
      nap: 6200,
      moonwalk: 4800,
      juggle: 5200,
      polish: 5200,
      patrol: 4200,
      happy: 2600,
      salute: 3400,
    };

    scene = {
      name,
      start: now,
      duration: durations[name] || 4500,
      flags: {},
    };

    if (name === "concert") {
      playGuitarRiff();
      if (fxSpotlight) fxSpotlight.hidden = false;
      if (!fromUserClick) showCue("🎸", 1800);
    } else if (name === "blowdry") {
      playWhoosh();
      if (!fromUserClick) showCue("Пш-ш-ш! 💨", 1800);
    } else if (name === "fluffhunt") {
      const maxX = getMaxWalkX();
      walkTarget = xPos > maxX * 0.45 ? 18 : Math.min(maxX, xPos + 135);
      if (fxFluff) fxFluff.hidden = false;
    } else if (name === "patrol") {
      const maxX = getMaxWalkX();
      walkTarget = xPos > maxX * 0.45 ? Math.random() * (maxX * 0.3) : maxX * (0.45 + Math.random() * 0.5);
    } else if (name === "moonwalk") {
      const maxX = getMaxWalkX();
      walkReverse = true;
      walkTarget = xPos > maxX * 0.4 ? Math.max(0, xPos - 140) : Math.min(maxX, xPos + 140);
      playGuitarChord();
      if (!fromUserClick) showCue("Хи-хи! 🕺", 1700);
    } else if (name === "happy" || name === "salute") {
      playGuitarChord();
    }

    const labels = {
      blowdry: "💨 Ой! Сдуло помпадур — срочно спасаю причёску расчёской!",
      fluffhunt: "🧶 Стой, сбежавший колтун! Сдуем тебя феном в золотую пыль!",
      concert: "🎸 Софит включён — даём рок-н-ролл на золотой электрогитаре!",
      nap: "😴 Упс… вздремнул на секунду. Всё под контролем, работаем без сна!",
      moonwalk: "🌙 Лунная походка на мягких бархатных лоферах!",
      juggle: "🤹 Жонглирую золотым гребнем — ловкость лап и никакого обмана!",
      polish: "👞 Натираю свои бархатные туфли-лоферы до зеркального блеска!",
      patrol: "🚶 Прогуляюсь вдоль края экрана — не буду вам мешать!",
    };
    if (fromUserClick && speechEl && labels[name]) {
      speechEl.textContent = labels[name];
    }
  };

  // Пункт 1: живая мимика (подмигивание, моргание, улыбка с язычком)
  let currentExpr = "normal";
  let isBlinking = false;
  let blinkTimer = null;
  let videoWatching = false;

  const setExpression = (mode) => {
    if (mode === currentExpr) return;
    currentExpr = mode;
    if (rigHeadWink) rigHeadWink.classList.toggle("is-shown", mode === "wink");
    if (rigHeadSleep) rigHeadSleep.classList.toggle("is-shown", mode === "sleep");
    if (rigHeadTongue) rigHeadTongue.classList.toggle("is-shown", mode === "tongue");
  };

  const scheduleBlink = () => {
    clearTimeout(blinkTimer);
    if (minimized) return;
    blinkTimer = setTimeout(() => {
      if (!minimized && !scene && !document.hidden) {
        isBlinking = true;
        setTimeout(() => {
          isBlinking = false;
        }, 150);
      }
      scheduleBlink();
    }, 3600 + Math.random() * 2600);
  };
  scheduleBlink();

  const stopAllMotion = () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    clearTimeout(directorTimer);
    clearTimeout(miniSpeechTimer);
    clearTimeout(blinkTimer);
    scene = null;
    walkTarget = null;
    setExpression("normal");
    clearSceneFx();
  };

  let lastFrameTime = performance.now();
  const stepFrame = (now) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
    lastFrameTime = now;
    const t = now * 0.001;
    let wantExpr = isBlinking ? "sleep" : "normal";

    // 1. Базовая поза «стоя на месте» с постоянным дыханием и вилянием хвоста
    let tgt = {
      rootY: Math.sin(t * 2.2) * 1.6,
      rootRot: Math.sin(t * 1.1) * 1.2,
      rootSqX: 1,
      rootSqY: 1,
      headRot: videoWatching ? Math.sin(t * 4.2) * 3.5 : Math.sin(t * 1.6) * 2.5 + lookX * 9,
      headY: Math.sin(t * 2.2 + 0.4) * 0.8 + lookY * 3,
      pompRot: Math.sin(t * 2.2 - 0.6) * 1.4,
      pompSqY: 1,
      earL: Math.sin(t * 2.2 - 0.8) * 3.5,
      earR: -Math.sin(t * 2.2 - 0.8) * 3.0,
      glassesY: 0,
      glassesRot: 0,
      armL: Math.sin(t * 2.4) * 6,
      armR: -Math.sin(t * 1.5) * 2.5,
      legL: 0,
      legR: 0,
      tail: videoWatching ? Math.sin(t * 4.6) * 8 : Math.sin(t * 5.2) * 11,
      guitarOp: 0,
      guitarRot: 0,
      dryerOp: 0,
      dryerRot: 0,
      combOp: 0,
      combRot: 0,
      combX: 0,
      combY: 0,
    };

    lookX = lerp(lookX, pointerDx, Math.min(1, dt * 8));
    lookY = lerp(lookY, pointerDy, Math.min(1, dt * 8));

    // 2. Если Элвис гуляет (или делает лунную походку)
    if (walkTarget !== null) {
      const diff = walkTarget - xPos;
      const dist = Math.abs(diff);
      if (dist < 2.5) {
        xPos = walkTarget;
        walkTarget = null;
        walkReverse = false;
        faceFlip = false;
      } else {
        const speed = walkReverse ? 68 : 78;
        const step = Math.sign(diff) * Math.min(dist, speed * dt);
        xPos += step;
        // Обычно смотрит туда, куда идёт; в moonwalk — спиной вперёд!
        const movingLeft = step > 0;
        faceFlip = walkReverse ? !movingLeft : movingLeft;

        if (Math.abs(xPos - lastFootstepX) > 26) {
          lastFootstepX = xPos;
          spawnFootprint(walkReverse);
        }

        const ph = t * (walkReverse ? 8.5 : 10.5);
        const stride = Math.sin(ph);
        tgt.rootY = -Math.abs(stride) * 4.5;
        tgt.rootRot = walkReverse ? -4 : Math.cos(ph) * 2.2;
        tgt.legL = stride * 18;
        tgt.legR = -stride * 18;
        tgt.armL = walkReverse ? 14 + stride * 6 : -stride * 14 - 8;
        tgt.armR = walkReverse ? -10 - stride * 6 : stride * 12;
        tgt.earL = Math.sin(ph - 0.8) * 11;
        tgt.earR = -Math.sin(ph - 0.8) * 9;
        tgt.tail = Math.sin(ph * 1.4) * 18 + 8;
        tgt.headRot = Math.cos(ph) * 3.5;
      }
    }

    // 3. Поверх накладываем хореографию активного комедийного номера!
    if (scene) {
      const p = Math.min(1, (now - scene.start) / scene.duration);
      const sName = scene.name;

      if (sName === "blowdry") {
        tgt.dryerOp = 1;
        if (p < 0.16) {
          // Заносит фен к причёске
          const k = p / 0.16;
          tgt.armL = lerp(6, -12, k);
          tgt.dryerRot = lerp(25, -8, k);
          tgt.headRot = lerp(0, 6, k);
        } else if (p < 0.54) {
          // Поток воздуха! Помпадур и уши сдувает, очки съезжают!
          if (fxWind) fxWind.hidden = false;
          const v = Math.sin(t * 36);
          tgt.armL = -14 + v * 2.5;
          tgt.dryerRot = -6 + v * 2;
          tgt.pompRot = 24 + v * 5;
          tgt.pompSqY = 0.88;
          tgt.earL = 22 + v * 6;
          tgt.earR = 26 + v * 5;
          tgt.headRot = 10 + v * 2;
          tgt.glassesY = 8;
          tgt.glassesRot = -6;
          tgt.rootRot = 6;
          tgt.armR = -12 + Math.sin(t * 22) * 8;
          if (!scene.flags.cue1 && p > 0.28) {
            scene.flags.cue1 = true;
            showCue("Ой! 😅", 1400);
          }
        } else if (p < 0.86) {
          // Убирает фен чуть ниже, достаёт расчёску и спасает помпадур
          if (fxWind) fxWind.hidden = true;
          tgt.dryerOp = 0.25;
          tgt.combOp = 1;
          const stroke = Math.sin((p - 0.54) * 28);
          tgt.combX = -20 + stroke * 7;
          tgt.combY = -6 + stroke * 6;
          tgt.combRot = -26 + stroke * 18;
          tgt.pompRot = 8 - (p - 0.54) * 22;
          tgt.glassesY = 4;
          tgt.armR = -18;
          tgt.headRot = -4 + stroke * 4;
          if (!scene.flags.cue2 && p > 0.68) {
            scene.flags.cue2 = true;
            burstParticles(7, ["✨", "✦", "💛"]);
            playChime();
          }
        } else {
          // Гордый финал + подмигивание!
          wantExpr = "wink";
          tgt.dryerOp = 0;
          tgt.combOp = 0;
          tgt.glassesY = 0;
          tgt.rootY = -6;
          tgt.armL = -16;
          tgt.tail = Math.sin(t * 14) * 20;
        }
      } else if (sName === "fluffhunt") {
        // Охота на летающий кликабельный колтунчик!
        if (fxFluff && p < 0.76) {
          fxFluff.hidden = false;
          const fx = Math.sin(t * 3.4) * 34 - 52;
          const fy = -58 + Math.cos(t * 4.6) * 14;
          fxFluff.style.transform = `translate3d(${fx.toFixed(1)}px, ${fy.toFixed(1)}px, 0) scale(${p > 0.72 ? Math.max(0, 1 - (p - 0.72) * 4) : 1})`;
        }
        tgt.glassesY = 7;
        tgt.headRot = -12 + Math.sin(t * 6) * 8;
        if (p > 0.45 && p < 0.76) {
          tgt.dryerOp = 1;
          tgt.armL = -10;
          if (fxWind) fxWind.hidden = false;
          if (!scene.flags.woosh) {
            scene.flags.woosh = true;
            playWhoosh();
            showCue("Поймай! 🧶", 1600);
          }
        } else if (p >= 0.76) {
          wantExpr = "tongue";
          if (fxWind) fxWind.hidden = true;
          if (fxFluff) fxFluff.hidden = true;
          if (!scene.flags.pop) {
            scene.flags.pop = true;
            burstParticles(10, ["✨", "✦", "🐾"]);
            playChime();
            showCue("Чисто! ✨", 1400);
          }
          tgt.rootY = -10 * Math.sin(((p - 0.76) / 0.24) * Math.PI);
          tgt.tail = Math.sin(t * 16) * 22;
        }
      } else if (sName === "concert") {
        if (fxSpotlight) fxSpotlight.hidden = false;
        tgt.guitarOp = 1;
        if (p < 0.82) {
          wantExpr = "tongue";
          const rock = Math.sin(t * 9.5);
          tgt.rootRot = rock * 5;
          tgt.rootY = -Math.abs(rock) * 5;
          tgt.headRot = rock * 7;
          tgt.earL = Math.sin(t * 9.5 - 0.6) * 12;
          tgt.earR = -Math.sin(t * 9.5 - 0.6) * 11;
          tgt.armL = 22 + Math.sin(t * 19) * 12; // бьёт по струнам!
          tgt.armR = -12;
          tgt.legL = -8 + rock * 9;
          tgt.legR = 8 - rock * 9;
          tgt.guitarRot = -6 + rock * 4;
          tgt.tail = Math.sin(t * 10) * 18;
          if (Math.random() < dt * 3.8) {
            spawnParticle(Math.random() > 0.5 ? "♪" : "♫", 30 + Math.random() * 45, 25, (Math.random() - 0.5) * 70, -55, 24);
          }
        } else {
          // Финальный поклон короля!
          wantExpr = "wink";
          const bow = Math.sin(((p - 0.82) / 0.18) * Math.PI);
          tgt.rootRot = -bow * 14;
          tgt.headRot = -bow * 12;
          tgt.guitarOp = Math.max(0, 1 - bow * 1.4);
          if (!scene.flags.bow) {
            scene.flags.bow = true;
            showCue("Бис! 🎸", 1400);
          }
        }
      } else if (sName === "nap") {
        if (p < 0.64) {
          wantExpr = "sleep";
          if (fxZzz) fxZzz.hidden = false;
          // Клевание носом во сне
          const nod = Math.sin(p * Math.PI * 3.2);
          tgt.headRot = -14 - Math.max(0, nod) * 10;
          tgt.headY = 4 + Math.max(0, nod) * 3;
          tgt.earL = -10;
          tgt.earR = 10;
          tgt.rootRot = -3;
          tgt.tail = Math.sin(t * 1.4) * 3;
          tgt.armL = 16;
        } else if (p < 0.78) {
          wantExpr = "normal";
          if (fxZzz) fxZzz.hidden = true;
          if (!scene.flags.wake) {
            scene.flags.wake = true;
            showCue("Ой, я не сплю! 👀", 1600);
          }
          // Испуганный подскок!
          tgt.rootY = -12;
          tgt.rootSqX = 0.93;
          tgt.rootSqY = 1.07;
          tgt.earL = 18;
          tgt.earR = -18;
          tgt.glassesY = 8;
          tgt.armL = -24;
          tgt.armR = 14;
        } else {
          // Быстро поправляет очки и подмигивает
          wantExpr = "wink";
          tgt.glassesY = 0;
          tgt.headRot = Math.sin((p - 0.78) * 28) * 10;
          tgt.armL = -12;
        }
      } else if (sName === "moonwalk") {
        if (p > 0.72) {
          wantExpr = "wink";
          // Финальный пируэт и звёздная стойка
          faceFlip = false;
          tgt.rootY = -8 * Math.sin(((p - 0.72) / 0.28) * Math.PI);
          tgt.armL = -20;
          tgt.glassesY = 5;
          if (!scene.flags.spin) {
            scene.flags.spin = true;
            burstParticles(7, ["✦", "🕺", "💛"]);
          }
        }
      } else if (sName === "juggle") {
        if (fxFlyingComb) {
          fxFlyingComb.hidden = false;
          const arc = Math.sin(p * Math.PI);
          const cy = -arc * 108;
          const cx = Math.sin(p * Math.PI * 2) * 16;
          fxFlyingComb.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) rotate(${Math.round(p * 1080)}deg)`;
        }
        tgt.headRot = 16 * Math.sin(p * Math.PI); // задирает голову следя за расчёской!
        tgt.glassesY = 5 * Math.sin(p * Math.PI);
        tgt.armL = -22 + Math.sin(t * 14) * 12;
        tgt.armR = -18 - Math.sin(t * 14) * 12;
        tgt.earL = 12 * Math.sin(p * Math.PI);
        tgt.earR = -12 * Math.sin(p * Math.PI);
        if (p > 0.85) {
          wantExpr = "tongue";
          if (fxFlyingComb) fxFlyingComb.hidden = true;
          tgt.rootY = 4;
          tgt.rootSqX = 1.06;
          tgt.rootSqY = 0.94;
          if (!scene.flags.caught) {
            scene.flags.caught = true;
            burstParticles(6, ["✦", "💛"]);
            playChime();
            showCue("Поймал! ✨", 1300);
          }
        }
      } else if (sName === "polish") {
        if (p < 0.72) {
          // Высоко поднимает ногу и натирает туфлю-лофер до блеска!
          const rub = Math.sin(t * 22);
          tgt.legR = -44;
          tgt.rootRot = -8;
          tgt.headRot = -18;
          tgt.armR = -16 + rub * 18;
          if (p > 0.45 && fxShoeSpark) fxShoeSpark.hidden = false;
        } else {
          wantExpr = "wink";
          if (fxShoeSpark) fxShoeSpark.hidden = true;
          tgt.glassesY = 7;
          tgt.headRot = 4;
          tgt.armL = -16;
          if (!scene.flags.bling) {
            scene.flags.bling = true;
            playChime();
            showCue("Туфли блестят! ✨", 1400);
          }
        }
      } else if (sName === "happy" || sName === "salute") {
        wantExpr = "tongue";
        const hop = Math.abs(Math.sin(t * 10));
        tgt.rootY = -hop * 10;
        tgt.rootSqX = 1 - hop * 0.05;
        tgt.rootSqY = 1 + hop * 0.06;
        tgt.armL = -24 + Math.sin(t * 14) * 10;
        tgt.armR = 14;
        tgt.earL = Math.sin(t * 12) * 14;
        tgt.earR = -Math.sin(t * 12) * 14;
        tgt.tail = Math.sin(t * 16) * 22;
        tgt.glassesY = 6;
      }

      if (p >= 1) {
        scene = null;
        clearSceneFx();
      }
    }

    setExpression(wantExpr);

    // 4. Плавная интерполяция всех костей (60 FPS без дёргания!)
    const k = Math.min(1, dt * 13);
    for (const key in cur) {
      cur[key] = lerp(cur[key], tgt[key], k);
    }

    // Применяем трансформации к DOM
    actor.style.transform = `translate3d(${-xPos.toFixed(1)}px, 0, 0)`;

    const dirSign = faceFlip ? -1 : 1;
    if (rigRoot) {
      rigRoot.style.transform = `translate3d(0, ${cur.rootY.toFixed(2)}px, 0) rotate(${cur.rootRot.toFixed(2)}deg) scale(${(dirSign * cur.rootSqX).toFixed(3)}, ${cur.rootSqY.toFixed(3)})`;
    }
    if (rigShadow) {
      const shScale = Math.max(0.65, 1 + cur.rootY * 0.025);
      rigShadow.style.transform = `translateX(-50%) scale(${shScale.toFixed(2)})`;
    }
    if (rigHead) {
      rigHead.style.transform = `translate3d(0, ${cur.headY.toFixed(2)}px, 0) rotate(${cur.headRot.toFixed(2)}deg)`;
    }
    if (rigPomp) {
      rigPomp.style.transform = `rotate(${cur.pompRot.toFixed(2)}deg) scaleY(${cur.pompSqY.toFixed(3)})`;
    }
    if (rigEarL) rigEarL.style.transform = `rotate(${cur.earL.toFixed(2)}deg)`;
    if (rigEarR) rigEarR.style.transform = `rotate(${cur.earR.toFixed(2)}deg)`;
    if (rigGlasses) {
      rigGlasses.style.transform = `translate3d(0, ${cur.glassesY.toFixed(2)}px, 0) rotate(${cur.glassesRot.toFixed(2)}deg)`;
    }
    if (rigArmL) rigArmL.style.transform = `rotate(${cur.armL.toFixed(2)}deg)`;
    if (rigArmR) rigArmR.style.transform = `rotate(${cur.armR.toFixed(2)}deg)`;
    if (rigLegL) rigLegL.style.transform = `rotate(${cur.legL.toFixed(2)}deg)`;
    if (rigLegR) rigLegR.style.transform = `rotate(${cur.legR.toFixed(2)}deg)`;
    if (rigTail) rigTail.style.transform = `rotate(${cur.tail.toFixed(2)}deg)`;

    if (rigGuitar) {
      rigGuitar.style.opacity = cur.guitarOp.toFixed(2);
      rigGuitar.style.transform = `rotate(${cur.guitarRot.toFixed(2)}deg)`;
    }
    if (rigDryer) {
      rigDryer.style.opacity = cur.dryerOp.toFixed(2);
      rigDryer.style.transform = `rotate(${cur.dryerRot.toFixed(2)}deg)`;
    }
    if (rigComb) {
      rigComb.style.opacity = cur.combOp.toFixed(2);
      rigComb.style.transform = `translate3d(${cur.combX.toFixed(1)}px, ${cur.combY.toFixed(1)}px, 0) rotate(${cur.combRot.toFixed(2)}deg)`;
    }

    rafId = requestAnimationFrame(stepFrame);
  };

  const scheduleAutoDirector = () => {
    clearTimeout(directorTimer);
    if (minimized || REDUCED_MOTION) return;
    const delay = 10000 + Math.random() * 6000;
    directorTimer = setTimeout(() => {
      if (
        !minimized &&
        !scene &&
        !videoWatching &&
        walkTarget === null &&
        panel.hidden &&
        !document.body.classList.contains("modal-open") &&
        !document.body.classList.contains("nav-open") &&
        !document.hidden
      ) {
        const pool = ["blowdry", "fluffhunt", "concert", "nap", "moonwalk", "juggle", "polish", "patrol"];
        let idx;
        do {
          idx = Math.floor(Math.random() * pool.length);
        } while (idx === lastSceneIdx);
        lastSceneIdx = idx;
        startScene(pool[idx], false);
      }
      scheduleAutoDirector();
    }, delay);
  };

  // Переключение вкладок и панели
  const switchTab = (tabName) => {
    document.querySelectorAll("[data-elvis-tab]").forEach((b) => {
      const active = b.getAttribute("data-elvis-tab") === tabName;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (menuView) menuView.hidden = tabName !== "elvis";
    if (calcView) calcView.hidden = tabName !== "calc";
    if (guideView) guideView.hidden = tabName !== "guide";
    if (tabName === "calc") renderCalc();
    if (tabName === "elvis" && speechEl && !scene) {
      const href = BRIDGE.getActiveSectionHref ? BRIDGE.getActiveSectionHref() : "";
      speechEl.textContent = SECTION_GREETINGS[href] || "Привет! Запускайте любой номер ниже или доверьтесь моей импровизации 🎸";
    }
  };

  const setOpen = (open) => {
    panel.hidden = !open;
    trigger.setAttribute("aria-expanded", open ? "true" : "false");
    if (speechMini) speechMini.hidden = true;
    if (open) {
      walkTarget = null;
      faceFlip = false;
      if (window.innerWidth <= 680 && xPos > 60) xPos = 16;
      switchTab("elvis");
      if (!scene) startScene("happy", true);
    }
  };

  const setMinimized = (min) => {
    minimized = Boolean(min);
    if (minimized) {
      stopAllMotion();
      setOpen(false);
      if (tracks) tracks.innerHTML = "";
    } else {
      lastFrameTime = performance.now();
      if (!rafId) rafId = requestAnimationFrame(stepFrame);
      scheduleAutoDirector();
    }
    actor.hidden = minimized;
    if (avatarWrap) avatarWrap.hidden = minimized;
    if (miniBtn) miniBtn.hidden = !minimized;
    if (speechMini && minimized) speechMini.hidden = true;
    try {
      sessionStorage.setItem(MINIMIZED_KEY, minimized ? "1" : "0");
    } catch (_) {}
  };

  // Калькулятор цен в панели
  const renderCalc = () => {
    const data = ELVIS_PRICES[calcCat] || ELVIS_PRICES.cut;
    if (calcWeightsWrap) calcWeightsWrap.hidden = Boolean(data.fixed);
    if (!calcResultEl) return;
    const cosmeticNote = calcCat !== "puppy"
      ? `<div class="elvis-calc__cosmetic" style="margin-top:6px;font-size:10.5px;color:rgba(247,239,227,0.78);">🧴 Используемая косметика: Super Star / Cat Star — Artero, Dog-n-Roll / Cat-n-Roll — True Iconic</div>`
      : "";
    if (data.fixed) {
      calcResultEl.innerHTML =
        data.fixed.map(([n, v]) => `<div class="elvis-calc__row"><span>${n}</span><strong>${v}</strong></div>`).join("") +
        cosmeticNote +
        `<div class="elvis-calc__promo">🎁 −500 ₽ новым гостям на полный комплекс с мытьём</div>`;
    } else {
      const vals = data.rows[calcWeight] || data.rows.XS;
      calcResultEl.innerHTML =
        data.names.map((n, i) => `<div class="elvis-calc__row"><span>${n}</span><strong>${vals[i]}</strong></div>`).join("") +
        cosmeticNote +
        `<div class="elvis-calc__promo">🎁 −500 ₽ новым гостям (на комплекс с мытьём)</div>`;
    }
  };

  // События UI
  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(panel.hidden);
  });

  if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
  if (hideBtn) hideBtn.addEventListener("click", (e) => { e.stopPropagation(); setMinimized(true); });
  if (dismissBtn) dismissBtn.addEventListener("click", (e) => { e.stopPropagation(); setMinimized(true); });
  if (miniBtn) {
    miniBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setMinimized(false);
      startScene("happy", false);
    });
  }

  document.querySelectorAll("[data-elvis-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("data-elvis-tab")));
  });

  document.querySelectorAll("[data-season-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      seasonMode = btn.getAttribute("data-season-btn") || "auto";
      try { localStorage.setItem(SEASON_KEY, seasonMode); } catch (_) {}
      const active = applySeasonLook();
      startScene("happy", false);
      const fx = {
        winter: ["❄️", "🎄", "✨"],
        spring: ["🌸", "🌹", "✨"],
        summer: ["☀️", "🌺", "✨"],
        classic: ["🎸", "⚡", "★"],
        "holiday-love": ["💐", "❤️", "✨"],
        "holiday-halloween": ["🎃", "✨", "🦇"],
      };
      burstParticles(10, fx[active] || fx.classic);
      const msgs = {
        winter: "🎅 Зимний образ включён: бархатная шапочка Санты и снежинка на лацкане!",
        spring: "🌹 Весенний образ: алая роза на лацкане и весеннее настроение!",
        summer: "🌺 Летний образ: гавайский цветок и курортный блеск на очках-авиаторах!",
        classic: "🎸 Классический рок-н-ролл: золотой значок короля на бархатном пиджаке!",
        "holiday-love": "💐 Праздничный образ (14 Фев / 8 Марта): золотая корона с рубиновым сердцем!",
        "holiday-halloween": "🎃 Хэллоуин-образ: фиолетовая шляпка, тыковка и праздничный блеск!",
      };
      if (speechEl && msgs[active]) speechEl.textContent = msgs[active];
    });
  });

  // Пункт 2: интерактивный кликабельный колтун -> подарок стикерпак Telegram
  try {
    if (localStorage.getItem(STICKER_KEY) === "1" && stickerUnlockedEl) {
      stickerUnlockedEl.hidden = false;
    }
  } catch (_) {}

  if (fxFluff) {
    fxFluff.addEventListener("click", (e) => {
      e.stopPropagation();
      fxFluff.hidden = true;
      if (fxWind) fxWind.hidden = true;
      scene = null;
      clearSceneFx();
      try { localStorage.setItem(STICKER_KEY, "1"); } catch (_) {}
      if (stickerUnlockedEl) stickerUnlockedEl.hidden = false;
      if (rewardCard) rewardCard.hidden = false;
      burstParticles(16, ["🏆", "🎁", "✦", "🐾", "💛"]);
      playChime();
      setTimeout(() => { playGuitarChord(); }, 380);
      startScene("salute", false);
      if (speechEl) speechEl.textContent = "🏆 Колтун пойман! Награда открыта — забирайте наш стикерпак Элвиса для Telegram!";
    });
  }

  if (rewardCloseBtn && rewardCard) {
    rewardCloseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      rewardCard.hidden = true;
    });
  }

  // Пункт 3: синхронизация с видео на сайте и деликатные контекстные реакции
  const allVideos = Array.from(document.querySelectorAll("video"));
  const syncVideosState = () => {
    const playingAudible = allVideos.some((v) => !v.paused && !v.ended && !v.muted);
    videoWatching = playingAudible;
    if (playingAudible) {
      stopCurrentAudio();
      if (scene && panel.hidden) {
        scene = null;
        clearSceneFx();
      }
    }
  };
  allVideos.forEach((v) => {
    v.addEventListener("play", syncVideosState);
    v.addEventListener("pause", syncVideosState);
    v.addEventListener("volumechange", syncVideosState);
    v.addEventListener("ended", () => {
      syncVideosState();
      if (!minimized && !document.hidden) burstParticles(5, ["👏", "✦", "💛"]);
    });
  });

  const shownCues = new Set();
  const triggerContextCue = (key, text, glyphs) => {
    if (shownCues.has(key) || minimized || !panel.hidden || scene || videoWatching) return;
    if (document.body.classList.contains("modal-open") || document.body.classList.contains("nav-open")) return;
    shownCues.add(key);
    showCue(text, 3500);
    if (glyphs) burstParticles(5, glyphs);
  };

  const contactsEl = document.getElementById("contacts");
  if (contactsEl && "IntersectionObserver" in window) {
    const co = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) {
        triggerContextCue("contacts", "Парковка во дворе — позвоните за минуту 🚗", ["🚗", "🐾"]);
        co.disconnect();
      }
    }, { threshold: 0.25 });
    co.observe(contactsEl);
  }

  document.querySelectorAll("#services .tab-btn[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-tab");
      if (tab === "tab-cats") {
        triggerContextCue("cats", "Для котиков — строго без наркоза и седации 💛", ["🐱", "💛"]);
      } else {
        triggerContextCue("promo", "Новым гостям −500 ₽ на первый комплекс 🎁", ["🎁", "✦"]);
      }
    });
  });

  // Пульт сцен и поглаживание
  document.querySelectorAll("[data-elvis-scene]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sc = btn.getAttribute("data-elvis-scene");
      if (sc === "pet") {
        petClicks += 1;
        if (petCountEl) {
          petCountEl.hidden = false;
          petCountEl.textContent = petClicks >= 5 ? `👑×${petClicks}` : `💛×${petClicks}`;
        }
        if (petClicks === 5) {
          startScene("salute", true);
          burstParticles(16, ["👑", "🎸", "✦", "💛", "★"]);
          if (speechEl) speechEl.textContent = "👑 Король рок-н-ролла в полном восторге! 5 поглаживаний — звёздный салют!";
        } else {
          startScene("happy", true);
          burstParticles(8, ["💛", "🐾", "✦"]);
          if (speechEl) speechEl.textContent = "А-у-уф! Обожаю массаж ушек! Выберите номер ниже или посмотрите цены 🎸";
        }
      } else if (sc) {
        startScene(sc, true);
      }
    });
  });

  // Калькулятор
  document.querySelectorAll("#elvisCalcCats .elvis-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#elvisCalcCats .elvis-chip").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      calcCat = btn.getAttribute("data-cat") || "cut";
      renderCalc();
    });
  });

  document.querySelectorAll("#elvisCalcWeights .elvis-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#elvisCalcWeights .elvis-chip").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      calcWeight = btn.getAttribute("data-w") || "XS";
      renderCalc();
    });
  });

  const openBook = (reason, petText, svcIdx) => {
    setOpen(false);
    if (BRIDGE.openBooking) BRIDGE.openBooking(reason, petText, svcIdx);
  };

  if (calcBookBtn) {
    calcBookBtn.addEventListener("click", () => {
      const info = ELVIS_PRICES[calcCat] || ELVIS_PRICES.cut;
      const reason = info.fixed ? info.bookingReason : `${info.bookingReason} • размер ${calcWeight}`;
      const petText = info.fixed ? "" : `Размер ${calcWeight} (${info.label})`;
      let idx = 0;
      if (calcCat === "cats") idx = 3;
      else if (calcCat === "long" || calcCat === "short") idx = 4;
      else if (calcCat === "puppy") idx = 5;
      else if (calcCat === "cut" || calcCat === "trim") idx = 1;
      openBook(reason, petText, idx);
    });
  }

  const promoBtn = document.getElementById("elvisPromoBtn");
  const certBtn = document.getElementById("elvisCertBtn");
  if (promoBtn) promoBtn.addEventListener("click", () => openBook("Акция: −500 ₽ новым гостям на первый визит", "", 0));
  if (certBtn) certBtn.addEventListener("click", () => openBook("Оформление электронного подарочного сертификата", "", 6));

  // Умный гид
  document.querySelectorAll("#elvisGuideSituations .elvis-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = GUIDE_SITUATIONS[btn.getAttribute("data-situation")];
      if (!item || !guideAnswerEl) return;
      document.querySelectorAll("#elvisGuideSituations .elvis-chip").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      guideAnswerEl.innerHTML = `${item.text}<div style="margin-top:8px;"><button type="button" class="elvis-btn elvis-btn--gold" id="elvisGuideBookBtn">📅 Записаться по совету</button></div>`;
      const b = document.getElementById("elvisGuideBookBtn");
      if (b) b.addEventListener("click", () => openBook(item.reason, "", item.serviceIdx));
      startScene("happy", false);
    });
  });

  document.querySelectorAll("#elvisGuideLinks a").forEach((a) => {
    a.addEventListener("click", () => setOpen(false));
  });

  // Реакция головы на курсор
  if (!REDUCED_MOTION) {
    window.addEventListener("mousemove", (e) => {
      if (minimized || document.hidden) return;
      const rect = trigger.getBoundingClientRect();
      if (!rect.width) return;
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.35;
      pointerDx = Math.max(-1, Math.min(1, (e.clientX - cx) / 360));
      pointerDy = Math.max(-1, Math.min(1, (e.clientY - cy) / 360));
    }, { passive: true });
  }

  window.addEventListener("resize", () => {
    const m = getMaxWalkX();
    if (xPos > m) xPos = m;
  });

  document.addEventListener("click", (e) => {
    if (!panel.hidden && !helper.contains(e.target)) setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) setOpen(false);
  });

  // Инициализация
  try {
    if (sessionStorage.getItem(MINIMIZED_KEY) === "1") {
      setMinimized(true);
    } else {
      setMinimized(false);
      scheduleBlink();
      // Через 3.5 сек на первом экране Элвис сам разыграет первый короткий приветственный жест!
      setTimeout(() => {
        if (!minimized && !scene && !videoWatching && panel.hidden && !document.body.classList.contains("modal-open")) {
          startScene("blowdry", false);
        }
      }, 3800);
    }
  } catch (_) {
    setMinimized(false);
  }
});
