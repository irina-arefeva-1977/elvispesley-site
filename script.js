// Интерактивные модули сайта груминг-салона «Элвис Пёсли»
document.addEventListener("DOMContentLoaded", () => {
  // ---------------------------------------------------------------------------
  // 1. Интерактивный слайдер-шторка «До / После» (все 16 пар)
  // ---------------------------------------------------------------------------
  const baPairs = [
    {
      before: "img/ba-1-before.jpg",
      after: "img/ba-1-after.jpg",
      badge: "Пара 1 из 16 • Стрижка",
      title: "Первая стрижка у рыжего малыша — плюшевый стиль",
      desc: "Бережный разбор колтунов, объёмная сушка и мягкие округлые линии мордочки без единого резкого перехода."
    },
    {
      before: "img/ba-2-before.jpg",
      after: "img/ba-2-after.jpg",
      badge: "Пара 2 из 16 • Королевский образ",
      title: "Серебристый пудель — породная геометрия",
      desc: "Оформление лапок, ушек и топ-нота на косметике премиум-класса + памятная фотосессия в нашей королевской фотозоне."
    },
    {
      before: "img/ba-3-before.jpg",
      after: "img/ba-3-after.jpg",
      badge: "Пара 3 из 16 • Комплекс Dog-n-Roll",
      title: "Абрикосовый пудель — идеальные контуры",
      desc: "Шерсть после глубокого увлажнения и сушки феном стала воздушной, ровной и бархатистой на ощупь."
    },
    {
      before: "img/ba-4-before.jpg",
      after: "img/ba-4-after.jpg",
      badge: "Пара 4 из 16 • Гигиена + модель",
      title: "Карамельный пушистик — свежая линия",
      desc: "Открыли взгляд, выровняли силуэт по корпусу и бережно подпилили коготки гриндером без стресса."
    },
    {
      before: "img/ba-5-before.jpg",
      after: "img/ba-5-after.jpg",
      badge: "Пара 5 из 16 • Нежный уход",
      title: "Золотистый малыш — образ «плюшевого мишки»",
      desc: "Максимально аккуратная работа с мягкой длинной шерстью и комфортной адаптацией на столе."
    },
    {
      before: "img/ba-6-before.jpg",
      after: "img/ba-6-after.jpg",
      badge: "Пара 6 из 16 • Груминг на столе",
      title: "Дымчатый мальтипу — чистый контур лап и мордочки",
      desc: "Привели в порядок спутанную шерсть без боли и жёсткой фиксации, подчеркнули выразительные глазки."
    },
    {
      before: "img/ba-7-before.jpg",
      after: "img/ba-7-after.jpg",
      badge: "Пара 7 из 16 • Породный груминг",
      title: "Вест-хайленд-уайт-терьер — белоснежный джентльмен",
      desc: "Правильный породный силуэт головы-хризантемы, аккуратная юбочка и праздничная бабочка после SPA."
    },
    {
      before: "img/ba-8-before.jpg",
      after: "img/ba-8-after.jpg",
      badge: "Пара 8 из 16 • Стрижка + укладка",
      title: "Кремовый мальтипу — воздушное облачко",
      desc: "Вычесали подпушек, придали мягкую круглую форму ушкам и открыли улыбчивый взгляд."
    },
    {
      before: "img/ba-9-before.jpg",
      after: "img/ba-9-after.jpg",
      badge: "Пара 9 из 16 • Модельная стрижка",
      title: "Рыжий кавапу — бархатная фактура",
      desc: "Убрали переросшую кудрявую массу, сохранив мягкость и естественный объём щенячьей стрижки."
    },
    {
      before: "img/ba-10-before.jpg",
      after: "img/ba-10-after.jpg",
      badge: "Пара 10 из 16 • Шелковистая шерсть",
      title: "Американский кокер-спаниель — шёлковый каскад",
      desc: "Разбор длинных очесов и украшающего волоса на ушах с профессиональной восстанавливающей маской."
    },
    {
      before: "img/ba-11-before.jpg",
      after: "img/ba-11-after.jpg",
      badge: "Пара 11 из 16 • Комфорт и стиль",
      title: "Петербургская орхидея — сияющий финиш",
      desc: "Глубокое очищение и вытягивание шерсти с сохранением натуральной лёгкости и блеска."
    },
    {
      before: "img/ba-12-before.jpg",
      after: "img/ba-12-after.jpg",
      badge: "Пара 12 из 16 • Порода + линька",
      title: "Рыжий померанский шпиц — плюшевая шубка",
      desc: "Выдувание старого подшёрстка без вреда для остевого волоса и деликатная окантовка лапок."
    },
    {
      before: "img/ba-13-before.jpg",
      after: "img/ba-13-after.jpg",
      badge: "Пара 13 из 16 • VIP-уход",
      title: "Кремовый шпиц — королевская укладка",
      desc: "Преобразили спутанную шерсть в идеальный плотный шарик с кружевным аксессуаром на фотосессию."
    },
    {
      before: "img/ba-14-before.jpg",
      after: "img/ba-14-after.jpg",
      badge: "Пара 14 из 16 • Лёгкий образ",
      title: "Чёрно-подпалый метис — открытая мордочка",
      desc: "Убрали лишнюю длину вокруг глаз и щёк, сформировав аккуратные «столбики» на лапках."
    },
    {
      before: "img/ba-15-before.jpg",
      after: "img/ba-15-after.jpg",
      badge: "Пара 15 из 16 • Породный уход",
      title: "Кавалер-кинг-чарльз-спаниель — звёздный блеск",
      desc: "Бережное мытьё и полировка длинных ушек и очесов на испанской косметике Artero."
    },
    {
      before: "img/ba-16-before.jpg",
      after: "img/ba-16-after.jpg",
      badge: "Пара 16 из 16 • Азиатский стиль",
      title: "Дымчатая петербургская орхидея — мягкий силуэт",
      desc: "Плавно сгладили линии ушек и лап, вернув шерсти чистоту, упругость и приятный аромат."
    }
  ];

  const baSlider = document.getElementById("baSlider");
  const baBeforeImg = document.getElementById("baBeforeImg");
  const baAfterImg = document.getElementById("baAfterImg");
  const baBadge = document.getElementById("baBadge");
  const baTitle = document.getElementById("baTitle");
  const baDesc = document.getElementById("baDesc");
  const baThumbs = document.querySelectorAll(".ba-thumb");
  const baPrevBtn = document.getElementById("baPrevBtn");
  const baNextBtn = document.getElementById("baNextBtn");

  let activePairIndex = 0;
  let sliderPos = 50;

  const setSliderPos = (percent) => {
    if (!baSlider) return;
    sliderPos = Math.max(4, Math.min(96, percent));
    baSlider.style.setProperty("--pos", `${sliderPos.toFixed(2)}%`);
    baSlider.setAttribute("aria-valuenow", String(Math.round(sliderPos)));
  };

  const selectPair = (index) => {
    if (!baSlider || !baBeforeImg || !baAfterImg) return;
    activePairIndex = (index + baPairs.length) % baPairs.length;
    const item = baPairs[activePairIndex];

    baBeforeImg.src = item.before;
    baBeforeImg.alt = `${item.title} — фото ДО`;
    baAfterImg.src = item.after;
    baAfterImg.alt = `${item.title} — фото ПОСЛЕ`;

    if (baBadge) baBadge.textContent = item.badge;
    if (baTitle) baTitle.textContent = item.title;
    if (baDesc) baDesc.textContent = item.desc;

    baThumbs.forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === activePairIndex);
    });
    setSliderPos(50);
  };

  if (baSlider) {
    let isDragging = false;

    const updateByClientX = (clientX) => {
      const rect = baSlider.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setSliderPos(pct);
    };

    baSlider.addEventListener("pointerdown", (e) => {
      isDragging = true;
      baSlider.classList.add("is-dragging");
      if (baSlider.setPointerCapture) {
        try {
          baSlider.setPointerCapture(e.pointerId);
        } catch (_) {
          // Игнорируем, если capture не поддерживается
        }
      }
      updateByClientX(e.clientX);
    });

    baSlider.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      updateByClientX(e.clientX);
    });

    const stopDragging = () => {
      isDragging = false;
      baSlider.classList.remove("is-dragging");
    };

    baSlider.addEventListener("pointerup", stopDragging);
    baSlider.addEventListener("pointercancel", stopDragging);

    baSlider.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSliderPos(sliderPos - 5);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setSliderPos(sliderPos + 5);
      } else if (e.key === "Home") {
        e.preventDefault();
        setSliderPos(8);
      } else if (e.key === "End") {
        e.preventDefault();
        setSliderPos(92);
      }
    });

    baThumbs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-pair"));
        if (!Number.isNaN(idx)) selectPair(idx);
      });
    });

    if (baPrevBtn) baPrevBtn.addEventListener("click", () => selectPair(activePairIndex - 1));
    if (baNextBtn) baNextBtn.addEventListener("click", () => selectPair(activePairIndex + 1));

    setSliderPos(50);
  }

  // ---------------------------------------------------------------------------
  // 2. Студийная галерея (32 модели): фильтры и кнопка «Показать все»
  // ---------------------------------------------------------------------------
  const INITIAL_VISIBLE = 10;
  const filterBtns = document.querySelectorAll("#galleryFilters .filter-btn");
  const galleryCards = Array.from(document.querySelectorAll("#galleryGrid .gallery-card"));
  const galleryMoreBtn = document.getElementById("galleryMoreBtn");

  let activeFilter = "all";
  let isExpanded = false;

  const renderGallery = () => {
    galleryCards.forEach((card, idx) => {
      const cat = card.getAttribute("data-cat") || "other";
      const matchFilter = activeFilter === "all" || cat === activeFilter;
      const hiddenByLimit = activeFilter === "all" && !isExpanded && idx >= INITIAL_VISIBLE;
      card.classList.toggle("is-hidden", !matchFilter || hiddenByLimit);
    });

    if (galleryMoreBtn) {
      if (activeFilter !== "all" || galleryCards.length <= INITIAL_VISIBLE) {
        galleryMoreBtn.style.display = "none";
      } else {
        galleryMoreBtn.style.display = "inline-flex";
        galleryMoreBtn.textContent = isExpanded
          ? "Свернуть галерею ↑"
          : `Показать всю галерею (${galleryCards.length}) ↓`;
      }
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.getAttribute("data-filter") || "all";
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderGallery();
    });
  });

  if (galleryMoreBtn) {
    galleryMoreBtn.addEventListener("click", () => {
      isExpanded = !isExpanded;
      renderGallery();
    });
  }

  renderGallery();

  // ---------------------------------------------------------------------------
  // 3. Интерактивные вкладки прайса и переходы из футера
  // ---------------------------------------------------------------------------
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  const activateTab = (target) => {
    if (!target) return;
    tabBtns.forEach((b) => {
      const active = b.getAttribute("data-tab") === target;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    tabPanels.forEach((p) => {
      p.classList.toggle("is-active", p.id === target);
    });
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activateTab(btn.getAttribute("data-tab"));
    });
  });

  document.querySelectorAll("[data-open-tab]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetTab = link.getAttribute("data-open-tab");
      const servicesSection = document.getElementById("services");
      if (targetTab) activateTab(targetTab);
      if (servicesSection) {
        e.preventDefault();
        servicesSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Раскрытие подробных цен по весу (XS–XXL) в прайсе
  document.querySelectorAll(".price-item--expandable .price-item__head").forEach((headBtn) => {
    headBtn.addEventListener("click", () => {
      const card = headBtn.closest(".price-item--expandable");
      if (!card) return;
      const willOpen = !card.classList.contains("is-open");
      card.classList.toggle("is-open", willOpen);
      headBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  });

  // ---------------------------------------------------------------------------
  // 4. Мобильное бургер-меню
  // ---------------------------------------------------------------------------
  const burger = document.getElementById("burgerBtn");
  const nav = document.getElementById("mainNav");
  const headerEl = document.querySelector(".header");
  const setMenuOpen = (open) => {
    if (!burger || !nav) return;
    nav.classList.toggle("is-open", open);
    burger.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    burger.textContent = open ? "✕" : "☰";
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  };
  if (burger && nav) {
    burger.addEventListener("click", (e) => {
      e.stopPropagation();
      setMenuOpen(!nav.classList.contains("is-open"));
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setMenuOpen(false));
    });
    document.addEventListener("click", (e) => {
      if (nav.classList.contains("is-open") && headerEl && !headerEl.contains(e.target)) {
        setMenuOpen(false);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 5. Вспомогательная логика модальных окон
  // ---------------------------------------------------------------------------
  const openModal = (modal) => {
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";
  };

  const closeModal = (modal) => {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal.is-open")) {
      document.body.classList.remove("modal-open");
      document.body.style.overflow = "";
    }
  };

  document.querySelectorAll(".modal").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest("[data-close]")) {
        closeModal(modal);
      }
    });
  });

  // ---------------------------------------------------------------------------
  // 6. Попап онлайн-записи с динамическим текстом для Telegram / WhatsApp
  // ---------------------------------------------------------------------------
  const bookingModal = document.getElementById("bookingModal");
  const bookingReasonBadge = document.getElementById("bookingReasonBadge");
  const petBreedInput = document.getElementById("petBreedInput");
  const serviceSelect = document.getElementById("serviceSelect");
  const masterSelect = document.getElementById("masterSelect");
  const sendTgBooking = document.getElementById("sendTgBooking");
  const sendWaBooking = document.getElementById("sendWaBooking");
  const sendMaxBooking = document.getElementById("sendMaxBooking");
  const bookingPrimaryBtn = document.getElementById("bookingPrimaryBtn");
  let lastBookingMessage = "";

  const updateMessengerLinks = () => {
    if (!sendTgBooking || !sendWaBooking) return;
    const pet = (petBreedInput && petBreedInput.value.trim()) || "не указан";
    const service = (serviceSelect && serviceSelect.value) || "Груминг";
    const master = (masterSelect && masterSelect.value) || "Любой мастер";
    const isCert = service.toLowerCase().includes("сертификат");
    if (bookingPrimaryBtn) {
      if (isCert) {
        bookingPrimaryBtn.href = "https://t.me/elvispesley_bot?start=promos";
        bookingPrimaryBtn.textContent = "🎁 Оформить сертификат в Telegram-боте (СБП) →";
        bookingPrimaryBtn.setAttribute("data-goal", "click_cert_order");
      } else {
        bookingPrimaryBtn.href = "https://n1264072.yclients.ru/";
        bookingPrimaryBtn.textContent = "📅 Выбрать время в YCLIENTS →";
        bookingPrimaryBtn.setAttribute("data-goal", "click_yclients");
      }
    }
    const msg = isCert
      ? `Здравствуйте! Хочу оформить электронный подарочный сертификат в «Элвис Пёсли».${pet !== "не указан" ? ` Питомец/получатель: ${pet}` : ""}`
      : `Здравствуйте! Хочу записаться в «Элвис Пёсли».\nПитомец: ${pet}\nУслуга/акция: ${service}\nМастер: ${master}`;
    lastBookingMessage = msg;
    const encoded = encodeURIComponent(msg);
    sendWaBooking.href = `https://wa.me/79623445402?text=${encoded}`;
    sendTgBooking.href = `https://t.me/elvispesleygrooming?text=${encoded}`;
  };

  if (sendMaxBooking) {
    sendMaxBooking.addEventListener("click", () => {
      if (lastBookingMessage && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastBookingMessage).catch(() => {});
      }
    });
  }

  if (petBreedInput) petBreedInput.addEventListener("input", updateMessengerLinks);
  if (serviceSelect) serviceSelect.addEventListener("change", updateMessengerLinks);
  if (masterSelect) masterSelect.addEventListener("change", updateMessengerLinks);

  document.querySelectorAll("[data-open-booking]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const reason = trigger.getAttribute("data-open-booking") || "Онлайн-запись 24/7";
      if (bookingReasonBadge) bookingReasonBadge.textContent = reason;

      if (serviceSelect) {
        const lower = reason.toLowerCase();
        if (lower.includes("кошк") || lower.includes("мейн")) {
          serviceSelect.selectedIndex = 3;
        } else if (lower.includes("сертификат")) {
          serviceSelect.selectedIndex = 6;
        } else if (lower.includes("приведи друга")) {
          serviceSelect.selectedIndex = 7;
        } else if (lower.includes("день рождения")) {
          serviceSelect.selectedIndex = 8;
        } else if (lower.includes("сезонн")) {
          serviceSelect.selectedIndex = 9;
        } else if (lower.includes("spa") || lower.includes("dog-n-roll")) {
          serviceSelect.selectedIndex = 2;
        } else {
          serviceSelect.selectedIndex = 0;
        }
      }

      updateMessengerLinks();
      openModal(bookingModal);
    });
  });

  // ---------------------------------------------------------------------------
  // 7. Лайтбокс студийной галереи с листанием
  // ---------------------------------------------------------------------------
  const lightbox = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCap = document.getElementById("lightboxCap");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let lightboxList = [];
  let lightboxIndex = 0;

  const showLightboxAt = (idx) => {
    if (!lightboxList.length || !lightboxImg) return;
    lightboxIndex = (idx + lightboxList.length) % lightboxList.length;
    const card = lightboxList[lightboxIndex];
    const img = card.querySelector("img");
    if (!img) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    if (lightboxCap) {
      lightboxCap.textContent = card.getAttribute("data-caption") || img.alt || "";
    }
    if (lightboxCounter) {
      lightboxCounter.textContent = `${lightboxIndex + 1} / ${lightboxList.length}`;
    }
  };

  if (lightbox && lightboxImg) {
    galleryCards.forEach((card) => {
      card.addEventListener("click", () => {
        // При открытии из отфильтрованной категории листаем внутри текущей выборки (или всех моделей в "all")
        lightboxList = activeFilter === "all"
          ? galleryCards
          : galleryCards.filter((c) => !c.classList.contains("is-hidden"));
        const pos = Math.max(0, lightboxList.indexOf(card));
        showLightboxAt(pos);
        openModal(lightbox);
      });
    });

    if (lightboxPrev) {
      lightboxPrev.addEventListener("click", (e) => {
        e.stopPropagation();
        showLightboxAt(lightboxIndex - 1);
      });
    }

    if (lightboxNext) {
      lightboxNext.addEventListener("click", (e) => {
        e.stopPropagation();
        showLightboxAt(lightboxIndex + 1);
      });
    }

    const entranceCards = Array.from(document.querySelectorAll(".entrance-photo-card"));
    entranceCards.forEach((card, idx) => {
      card.addEventListener("click", () => {
        lightboxList = entranceCards;
        showLightboxAt(idx);
        openModal(lightbox);
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 7.5. Живая видео-галерея (загрузка и старт строго по клику, взаимоисключающий звук)
  // ---------------------------------------------------------------------------
  const videoFrames = Array.from(document.querySelectorAll(".video-frame"));
  if (videoFrames.length > 0) {
    const allVideos = videoFrames.map((f) => f.querySelector("video")).filter(Boolean);

    const updateSoundUI = () => {
      videoFrames.forEach((frame) => {
        const video = frame.querySelector("video");
        const btn = frame.querySelector(".video-sound-btn");
        if (!video || !btn) return;
        const isFeatured = frame.classList.contains("video-featured__frame");
        if (video.muted) {
          btn.classList.remove("is-unmuted");
          btn.textContent = isFeatured ? "🔇 Включить звук" : "🔇 Звук";
        } else {
          btn.classList.add("is-unmuted");
          btn.innerHTML = `<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span> Звук вкл`;
        }
      });
    };

    const pauseOtherVideos = (activeVideo) => {
      videoFrames.forEach((otherFrame) => {
        const otherVideo = otherFrame.querySelector("video");
        if (otherVideo && otherVideo !== activeVideo && !otherVideo.paused) {
          otherVideo.pause();
          otherFrame.classList.add("is-paused");
        }
      });
    };

    videoFrames.forEach((frame) => {
      const video = frame.querySelector("video");
      const soundBtn = frame.querySelector(".video-sound-btn");
      if (!video) return;

      frame.addEventListener("click", (e) => {
        if (e.target.closest(".video-sound-btn")) return;
        if (video.paused) {
          pauseOtherVideos(video);
          video.play().catch(() => {});
          frame.classList.remove("is-paused");
        } else {
          video.pause();
          frame.classList.add("is-paused");
        }
      });

      if (soundBtn) {
        soundBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const willUnmute = video.muted;
          allVideos.forEach((v) => {
            v.muted = true;
          });
          if (willUnmute) {
            video.muted = false;
            if (video.paused) {
              pauseOtherVideos(video);
              video.play().catch(() => {});
              frame.classList.remove("is-paused");
            }
          }
          updateSoundUI();
        });
      }
    });

    if ("IntersectionObserver" in window) {
      const videoObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const frame = entry.target;
            const video = frame.querySelector("video");
            if (!video) return;
            if (!entry.isIntersecting && !video.paused) {
              video.pause();
              frame.classList.add("is-paused");
            }
          });
        },
        { threshold: 0.2 }
      );
      videoFrames.forEach((frame) => videoObserver.observe(frame));
    }

    updateSoundUI();
  }

  // ---------------------------------------------------------------------------
  // 7.6. Аккордеон частых вопросов (FAQ)
  // ---------------------------------------------------------------------------
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-btn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      item.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (nav && nav.classList.contains("is-open")) {
        setMenuOpen(false);
      }
      document.querySelectorAll(".modal.is-open").forEach(closeModal);
      return;
    }
    if (lightbox && lightbox.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        showLightboxAt(lightboxIndex - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showLightboxAt(lightboxIndex + 1);
      }
    }
  });

  // ---------------------------------------------------------------------------
  // 8. Модалка политики конфиденциальности (152-ФЗ)
  // ---------------------------------------------------------------------------
  const policyModal = document.getElementById("policyModal");
  const openPolicy = document.getElementById("openPolicyBtn");
  if (policyModal && openPolicy) {
    openPolicy.addEventListener("click", () => openModal(policyModal));
  }

  // ---------------------------------------------------------------------------
  // 9. Плавное появление секций при прокрутке (с мгновенной реакцией при якорях)
  // ---------------------------------------------------------------------------
  const reveals = document.querySelectorAll(".reveal");
  const revealAllAboveOrNearViewport = () => {
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 220) {
        el.classList.add("is-visible");
      }
    });
  };
  if ("IntersectionObserver" in window && reveals.length > 0) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "160px 0px 160px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
    window.addEventListener("hashchange", () => setTimeout(revealAllAboveOrNearViewport, 120));
    revealAllAboveOrNearViewport();
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // ---------------------------------------------------------------------------
  // 10. Кнопка «Наверх»
  // ---------------------------------------------------------------------------
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  if (scrollTopBtn) {
    const toggleScrollTop = () => {
      scrollTopBtn.classList.toggle("is-visible", window.scrollY > 520);
    };
    window.addEventListener("scroll", toggleScrollTop, { passive: true });
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    toggleScrollTop();
  }

  // ---------------------------------------------------------------------------
  // 11. Яндекс Метрика: отслеживание конверсионных целей (reachGoal)
  // ---------------------------------------------------------------------------
  const trackGoal = (goalName) => {
    if (!goalName) return;
    if (typeof window.ym === "function" && /^\d+$/.test(String(window.YM_ID))) {
      try {
        window.ym(Number(window.YM_ID), "reachGoal", goalName);
      } catch (_) {
        // Игнорируем, если счётчик ещё не инициализирован
      }
    }
  };

  document.addEventListener("click", (e) => {
    const targetEl = e.target.closest("[data-goal], a[href]");
    if (!targetEl) return;

    const explicitGoal = targetEl.getAttribute("data-goal");
    if (explicitGoal) {
      trackGoal(explicitGoal);
      return;
    }

    const href = targetEl.getAttribute("href") || "";
    if (href.startsWith("tel:")) {
      trackGoal("click_phone");
    } else if (href.includes("yclients.ru")) {
      trackGoal("click_yclients");
    } else if (href.includes("t.me/")) {
      trackGoal("click_telegram");
    } else if (href.includes("wa.me/")) {
      trackGoal("click_whatsapp");
    } else if (href.includes("max.ru")) {
      trackGoal("click_max");
    }
  });

  // ---------------------------------------------------------------------------
  // 12. Маленькие детали UX: прогресс чтения, статус салона по МСК, scroll-spy
  // ---------------------------------------------------------------------------
  const scrollProgress = document.getElementById("scrollProgress");
  const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
  const navSections = navLinks
    .map((a) => ({ a, el: document.querySelector(a.getAttribute("href")) }))
    .filter((item) => item.el);

  const updateScrollDetails = () => {
    if (headerEl) {
      headerEl.classList.toggle("is-scrolled", window.scrollY > 18);
    }
    if (scrollProgress) {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
      scrollProgress.style.width = `${pct.toFixed(1)}%`;
    }
    if (navSections.length) {
      const pos = window.scrollY + 140;
      let current = null;
      for (const s of navSections) {
        if (s.el.offsetTop <= pos) current = s;
      }
      navLinks.forEach((a) => a.classList.toggle("is-active", Boolean(current && current.a === a)));
    }
  };
  window.addEventListener("scroll", updateScrollDetails, { passive: true });
  updateScrollDetails();

  const liveEl = document.getElementById("salonLiveStatus");
  if (liveEl) {
    const mskHour = new Date(Date.now() + 3 * 3600 * 1000).getUTCHours();
    const isOpen = mskHour >= 10 && mskHour < 21;
    liveEl.innerHTML = isOpen
      ? `• <span class="live-dot" aria-hidden="true"></span> Открыто до 21:00`
      : `• <span class="live-dot live-dot--closed" aria-hidden="true"></span> Откроемся в 10:00`;
  }

  // ---------------------------------------------------------------------------
  // 13. Живой гуляющий 3D-маскот «Элвис-консьерж» (6 поз, сценки, калькулятор и гид)
  // ---------------------------------------------------------------------------
  const elvisHelper = document.getElementById("elvisHelper");
  const elvisActor = document.getElementById("elvisActor");
  const elvisTracks = document.getElementById("elvisTracks");
  const elvisTrigger = document.getElementById("elvisTrigger");
  const elvisStage = document.getElementById("elvisStage");
  const elvisPanel = document.getElementById("elvisPanel");
  const elvisCloseBtn = document.getElementById("elvisCloseBtn");
  const elvisHideBtn = document.getElementById("elvisHideBtn");
  const elvisDismissBtn = document.getElementById("elvisDismissBtn");
  const elvisMiniBtn = document.getElementById("elvisMiniBtn");
  const elvisAvatarWrap = document.getElementById("elvisAvatarWrap");
  const elvisSpeechMini = document.getElementById("elvisSpeechMini");
  const elvisSpeech = document.getElementById("elvisSpeech");
  const elvisParticles = document.getElementById("elvisParticles");
  const elvisSalonStatus = document.getElementById("elvisSalonStatus");
  const elvisMenuView = document.getElementById("elvisMenuView");
  const elvisCalcView = document.getElementById("elvisCalcView");
  const elvisGuideView = document.getElementById("elvisGuideView");
  const elvisPetBtn = document.getElementById("elvisPetBtn");
  const elvisPetCount = document.getElementById("elvisPetCount");
  const elvisGuitarBtn = document.getElementById("elvisGuitarBtn");
  const elvisGroomBtn = document.getElementById("elvisGroomBtn");
  const elvisWalkBtn = document.getElementById("elvisWalkBtn");
  const elvisStoryBtn = document.getElementById("elvisStoryBtn");
  const elvisPromoBtn = document.getElementById("elvisPromoBtn");
  const elvisCertBtn = document.getElementById("elvisCertBtn");
  const elvisCalcBookBtn = document.getElementById("elvisCalcBookBtn");
  const elvisCalcWeightsWrap = document.getElementById("elvisCalcWeightsWrap");
  const elvisCalcResult = document.getElementById("elvisCalcResult");
  const elvisGuideAnswer = document.getElementById("elvisGuideAnswer");

  if (elvisHelper && elvisActor && elvisTrigger && elvisPanel) {
    const ELVIS_MINIMIZED_KEY = "elvis_helper_minimized";

    if (elvisSalonStatus) {
      const mskHour = new Date(Date.now() + 3 * 3600 * 1000).getUTCHours();
      elvisSalonStatus.textContent = mskHour >= 10 && mskHour < 21
        ? "🟢 Салон открыт до 21:00"
        : "🌙 Откроемся в 10:00 • запись 24/7";
    }

    const SECTION_GREETINGS = {
      "#promos": "Смотрите акции! Новым гостям дарим −500 ₽ на первый полный комплекс с мытьём.",
      "#services": "Откройте вкладку «🧮 Цены» — сразу посчитаем стоимость и время по весу без Telegram!",
      "#gallery": "Все 31 модель и пары До/После — реальная работа Ирины и Насти, строго без наркоза!",
      "#videos": "Включите звук на видео 🔊 — услышите нашу фирменную музыку и атмосферу салона!",
      "#masters": "Ирина (опыт в ветклинике) и Настя (7 МК) бережно работают даже с пугливыми хвостиками.",
      "#contacts": "До нас 4 минуты от м. Василеостровская! Позвоните у арки д. 46 — откроем ворота на парковку.",
    };

    const SALON_STORIES = [
      "📖 История из салона: к нам пришёл кот Марс, который дома шипел на всех. Ирина спокойно поговорила с ним — и Марс мурчал всю процедуру без воротника!",
      "📖 Секрет красоты: после вычёсывания и маски True Iconic корги сияют так, что не хотят уходить из нашей королевской фотозоны 📸",
      "📖 Забавный факт: щенки на программе «New Star» часто засыпают прямо под тёплым феном — так тихо и бережно мы их приучаем к уходу.",
      "📖 Правило рок-н-ролла: ни один питомец со двойной шерстью (корги, шпиц) не видел у нас машинки — только бережная экспресс-линька!",
      "📖 Именинникам везёт: в сам день рождения питомца дарим −1 000 ₽ на полный комплекс с мытьём по ветпаспорту 🎂",
      "📖 Маленькая тайна: если погладить меня 5 раз подряд, я устраиваю настоящий золотой рок-н-ролльный салют 👑",
    ];

    const GUIDE_SITUATIONS = {
      shed: {
        text: "🏠 <b>Много шерсти дома?</b><br>Подойдёт <b>Экспресс-линька с мытьём</b> (убираем до 90% подшёрстка без машинки). Для корги/шпица M–L: <b>3 000 – 5 000 ₽</b>. Новым гостям −500 ₽!",
        reason: "Экспресс-линька",
        serviceIdx: 4,
      },
      tangle: {
        text: "✂️ <b>Заросла шерсть или колтуны?</b><br>Рекомендуем VIP-комплекс <b>Dog-n-Roll</b> на косметике True Iconic с восстанавливающей SPA-маской (от <b>3 700 ₽</b>), бережным разбором колтунов и стрижкой!",
        reason: "VIP-комплекс Dog-n-Roll / SPA (True Iconic)",
        serviceIdx: 2,
      },
      cat: {
        text: "🐱 <b>Котик или мейн-кун?</b><br>Работаем <b>строго без наркоза и седации</b>! Вычес, Cat Star или Cat-n-Roll: от <b>2 500 ₽</b>, длинношёрстные и мейн-куны от <b>3 000 ₽</b>. Новым гостям −500 ₽.",
        reason: "Груминг для кошки / мейн-куна",
        serviceIdx: 3,
      },
      puppy: {
        text: "🍼 <b>Щенок или котёнок до 6 мес.?</b><br>Идеально для первого визита — адаптационный комплекс <b>«New Star» за 2 500 ₽</b> (1,5 часа): мягкое купание, сушка и знакомство со столом без страха!",
        reason: "Комплекс New Star для щенка / котёнка (2 500 ₽)",
        serviceIdx: 5,
      },
    };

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
          ["Короткошёрстные (вычес / Cat Star / VIP)", "2 500 – 4 000 ₽"],
          ["Длинношёрстные (вычес / Cat Star / VIP)", "3 000 – 4 500 ₽"],
          ["Мейн-куны (вычес / Cat Star / VIP)", "3 000 – 5 500 ₽"],
        ],
      },
      puppy: {
        label: "Щенки и котята до 6 мес.",
        bookingReason: "Комплекс New Star для щенка / котёнка (2 500 ₽)",
        fixed: [
          ["Комплекс «New Star» (знакомство, мытьё, сушка, гигиена)", "2 500 ₽ (1 ч 30 м)"],
        ],
      },
    };

    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let poseTimer = null;
    let miniSpeechTimer = null;
    let walkAnimFrame = null;
    let walkStepTimer = null;
    let pawSpawnTimer = null;
    let autoDirectorTimer = null;
    let isWalking = false;
    let walkX = 0; // сдвиг влево от правого края (>= 0)
    let petClicks = 0;
    let lastStoryIdx = -1;
    let lastSceneIdx = -1;
    let calcCat = "cut";
    let calcWeight = "XS";
    let minimized = false;

    const getMaxWalkX = () => {
      if (window.innerWidth <= 680) {
        return Math.max(40, Math.min(130, window.innerWidth - 170));
      }
      return Math.max(80, Math.min(460, window.innerWidth - 200));
    };

    const setPose = (pose, durationMs = 0) => {
      clearTimeout(poseTimer);
      elvisHelper.setAttribute("data-pose", pose);
      if (durationMs > 0) {
        poseTimer = setTimeout(() => {
          if (!isWalking) elvisHelper.setAttribute("data-pose", "stand");
        }, durationMs);
      }
    };

    const spawnParticles = (count = 7, glyphs = ["♪", "♫", "✦", "💛", "🐾"]) => {
      if (!elvisParticles || reducedMotion) return;
      for (let i = 0; i < count; i++) {
        const el = document.createElement("span");
        el.className = "elvis-particle";
        el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
        el.style.left = `${18 + Math.random() * 64}%`;
        el.style.top = `${10 + Math.random() * 44}%`;
        el.style.setProperty("--tx", `${Math.round((Math.random() - 0.5) * 82)}px`);
        el.style.setProperty("--ty", `${Math.round(-36 - Math.random() * 58)}px`);
        el.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 56)}deg`);
        el.style.animationDelay = `${i * 45}ms`;
        elvisParticles.appendChild(el);
        setTimeout(() => el.remove(), 1300);
      }
    };

    const spawnFootprint = () => {
      if (!elvisTracks || reducedMotion || minimized) return;
      const rect = elvisTrigger.getBoundingClientRect();
      if (!rect.width) return;
      const paw = document.createElement("span");
      paw.className = "elvis-track-paw";
      paw.textContent = "🐾";
      paw.style.left = `${Math.round(rect.left + rect.width * 0.45)}px`;
      paw.style.top = `${Math.round(rect.bottom - 14)}px`;
      elvisTracks.appendChild(paw);
      setTimeout(() => paw.remove(), 1500);
    };

    const showMiniSpeech = (text, ms = 4200) => {
      if (!elvisSpeechMini || minimized || !elvisPanel.hidden) return;
      elvisSpeechMini.textContent = text;
      elvisSpeechMini.hidden = false;
      clearTimeout(miniSpeechTimer);
      miniSpeechTimer = setTimeout(() => {
        elvisSpeechMini.hidden = true;
      }, ms);
    };

    const stopWalking = () => {
      if (walkAnimFrame) cancelAnimationFrame(walkAnimFrame);
      walkAnimFrame = null;
      clearInterval(walkStepTimer);
      clearInterval(pawSpawnTimer);
      isWalking = false;
      elvisHelper.classList.remove("is-walking");
      if (elvisHelper.getAttribute("data-pose") === "walk1" || elvisHelper.getAttribute("data-pose") === "walk2") {
        elvisHelper.setAttribute("data-pose", "stand");
      }
    };

    const walkTo = (targetX, onArrive) => {
      if (reducedMotion || minimized) {
        if (onArrive) onArrive();
        return;
      }
      stopWalking();
      const clamped = Math.max(0, Math.min(getMaxWalkX(), targetX));
      const dist = Math.abs(clamped - walkX);
      if (dist < 18) {
        if (onArrive) onArrive();
        return;
      }

      isWalking = true;
      const goingLeft = clamped > walkX;
      // Базовые спрайты смотрят вправо (3/4), поэтому при движении влево отражаем по X
      elvisHelper.classList.toggle("is-flipped", goingLeft);
      elvisHelper.classList.add("is-walking");

      let stepToggle = false;
      setPose("walk1");
      walkStepTimer = setInterval(() => {
        stepToggle = !stepToggle;
        setPose(stepToggle ? "walk2" : "walk1");
      }, 175);

      pawSpawnTimer = setInterval(spawnFootprint, 360);

      const startX = walkX;
      const startTime = performance.now();
      const duration = Math.min(3400, Math.max(950, dist * 13));

      const frame = (now) => {
        if (!isWalking) return;
        const t = Math.min(1, (now - startTime) / duration);
        // Плавная синусоида в начале и конце шага
        const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        walkX = startX + (clamped - startX) * ease;
        elvisActor.style.transform = `translate3d(${-walkX.toFixed(1)}px, 0, 0)`;

        if (t < 1) {
          walkAnimFrame = requestAnimationFrame(frame);
        } else {
          stopWalking();
          elvisHelper.classList.remove("is-flipped");
          if (onArrive) onArrive();
        }
      };

      walkAnimFrame = requestAnimationFrame(frame);
    };

    const runScene = (kind, fromUserClick = false) => {
      if (minimized) return;
      stopWalking();
      if (kind === "guitar") {
        setPose("guitar", 4800);
        spawnParticles(9, ["♪", "♫", "🎸", "✦"]);
        const msg = "🎸 Рок-н-ролл пауза! Сыграю хит, пока вы выбираете образ для хвостика!";
        if (fromUserClick && elvisSpeech) elvisSpeech.textContent = msg;
        else showMiniSpeech(msg, 4600);
      } else if (kind === "groom") {
        setPose("groom", 4600);
        spawnParticles(8, ["✨", "💨", "✦", "💛"]);
        const msg = "💨 Пш-ш-ш! Поправляю помпадур на Artero — скоро встречаем гостей в салоне!";
        if (fromUserClick && elvisSpeech) elvisSpeech.textContent = msg;
        else showMiniSpeech(msg, 4400);
      } else if (kind === "happy") {
        elvisHelper.classList.remove("is-bouncing");
        void elvisHelper.offsetWidth;
        elvisHelper.classList.add("is-bouncing");
        setTimeout(() => elvisHelper.classList.remove("is-bouncing"), 700);
        setPose("happy", 3400);
        spawnParticles(9, ["👍", "✦", "💛", "★"]);
        const msg = "👍 Всё готово! Приедете на авто — позвоните у арки д. 46, откроем бесплатную парковку!";
        if (fromUserClick && elvisSpeech) elvisSpeech.textContent = msg;
        else showMiniSpeech(msg, 4200);
      } else if (kind === "story") {
        let idx;
        do {
          idx = Math.floor(Math.random() * SALON_STORIES.length);
        } while (idx === lastStoryIdx && SALON_STORIES.length > 1);
        lastStoryIdx = idx;
        setPose("stand");
        spawnParticles(5, ["✦", "🐾"]);
        if (fromUserClick && elvisSpeech) elvisSpeech.textContent = SALON_STORIES[idx];
        else showMiniSpeech(SALON_STORIES[idx], 5400);
      } else if (kind === "walk") {
        const maxX = getMaxWalkX();
        const target = walkX > maxX * 0.45 ? Math.random() * (maxX * 0.25) : maxX * (0.45 + Math.random() * 0.5);
        if (fromUserClick && elvisSpeech) elvisSpeech.textContent = "🚶 Пройдусь по нижней полосе экрана — следите за золотыми следами 🐾!";
        walkTo(target, () => {
          setPose("stand");
        });
      }
    };

    const scheduleAutoDirector = () => {
      clearTimeout(autoDirectorTimer);
      if (minimized || reducedMotion) return;
      const delay = 14000 + Math.random() * 8000;
      autoDirectorTimer = setTimeout(() => {
        if (
          !minimized &&
          elvisPanel.hidden &&
          !document.body.classList.contains("modal-open") &&
          !document.body.classList.contains("nav-open") &&
          !document.hidden
        ) {
          const scenes = ["walk", "guitar", "groom", "happy", "story", "walk"];
          let idx;
          do {
            idx = Math.floor(Math.random() * scenes.length);
          } while (idx === lastSceneIdx);
          lastSceneIdx = idx;
          runScene(scenes[idx], false);
        }
        scheduleAutoDirector();
      }, delay);
    };

    const getContextGreeting = () => {
      const pos = window.scrollY + window.innerHeight * 0.45;
      for (let i = navSections.length - 1; i >= 0; i--) {
        if (navSections[i].el.offsetTop <= pos) {
          const href = navSections[i].a.getAttribute("href");
          if (SECTION_GREETINGS[href]) return SECTION_GREETINGS[href];
        }
      }
      return "Привет! Я Элвис 🎸 Управляйте моими сценками или рассчитайте цену за 10 секунд!";
    };

    const switchElvisTab = (tabName) => {
      document.querySelectorAll("[data-elvis-tab]").forEach((btn) => {
        const active = btn.getAttribute("data-elvis-tab") === tabName;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
      if (elvisMenuView) elvisMenuView.hidden = tabName !== "elvis";
      if (elvisCalcView) elvisCalcView.hidden = tabName !== "calc";
      if (elvisGuideView) elvisGuideView.hidden = tabName !== "guide";
      if (tabName === "calc") renderCalc();
      if (tabName === "elvis" && elvisSpeech) elvisSpeech.textContent = getContextGreeting();
    };

    const setElvisOpen = (open) => {
      elvisPanel.hidden = !open;
      elvisTrigger.setAttribute("aria-expanded", open ? "true" : "false");
      if (elvisSpeechMini) elvisSpeechMini.hidden = true;
      if (open) {
        stopWalking();
        elvisHelper.classList.remove("is-flipped");
        switchElvisTab("elvis");
        setPose("happy", 1600);
        spawnParticles(5, ["♪", "✦"]);
      } else {
        setPose("stand");
      }
    };

    const setElvisMinimized = (min) => {
      minimized = Boolean(min);
      if (minimized) {
        stopWalking();
        clearTimeout(autoDirectorTimer);
        clearTimeout(poseTimer);
        clearTimeout(miniSpeechTimer);
        setElvisOpen(false);
        if (elvisTracks) elvisTracks.innerHTML = "";
      } else {
        scheduleAutoDirector();
      }
      if (elvisActor) elvisActor.hidden = minimized;
      if (elvisAvatarWrap) elvisAvatarWrap.hidden = minimized;
      if (elvisMiniBtn) elvisMiniBtn.hidden = !minimized;
      if (elvisSpeechMini && minimized) elvisSpeechMini.hidden = true;
      try {
        sessionStorage.setItem(ELVIS_MINIMIZED_KEY, minimized ? "1" : "0");
      } catch (_) {}
    };

    try {
      if (sessionStorage.getItem(ELVIS_MINIMIZED_KEY) === "1") {
        setElvisMinimized(true);
      } else {
        scheduleAutoDirector();
        setTimeout(() => {
          if (!minimized && elvisPanel.hidden && !document.body.classList.contains("modal-open")) {
            showMiniSpeech("Привет! Я Элвис 🎸 Нажми на меня — подскажу цену и уход!", 4500);
          }
        }, 5500);
      }
    } catch (_) {
      scheduleAutoDirector();
    }

    const renderCalc = () => {
      const data = ELVIS_PRICES[calcCat] || ELVIS_PRICES.cut;
      if (elvisCalcWeightsWrap) elvisCalcWeightsWrap.hidden = Boolean(data.fixed);
      if (!elvisCalcResult) return;
      if (data.fixed) {
        elvisCalcResult.innerHTML =
          data.fixed.map(([n, v]) => `<div class="elvis-calc__row"><span>${n}</span><strong>${v}</strong></div>`).join("") +
          `<div class="elvis-calc__promo">🎁 −500 ₽ новым гостям на полный комплекс с мытьём</div>`;
      } else {
        const vals = data.rows[calcWeight] || data.rows.XS;
        elvisCalcResult.innerHTML =
          data.names.map((n, idx) => `<div class="elvis-calc__row"><span>${n}</span><strong>${vals[idx]}</strong></div>`).join("") +
          `<div class="elvis-calc__promo">🎁 −500 ₽ новым гостям (на комплекс с мытьём)</div>`;
      }
    };

    elvisTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      setElvisOpen(elvisPanel.hidden);
    });

    if (elvisCloseBtn) elvisCloseBtn.addEventListener("click", () => setElvisOpen(false));

    if (elvisHideBtn) {
      elvisHideBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setElvisMinimized(true);
      });
    }

    if (elvisDismissBtn) {
      elvisDismissBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setElvisMinimized(true);
      });
    }

    if (elvisMiniBtn) {
      elvisMiniBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setElvisMinimized(false);
        setPose("happy", 1800);
        spawnParticles(6, ["♪", "✦", "🐾"]);
      });
    }

    document.querySelectorAll("[data-elvis-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchElvisTab(btn.getAttribute("data-elvis-tab")));
    });

    if (elvisStage && !reducedMotion) {
      elvisTrigger.addEventListener("mousemove", (e) => {
        if (isWalking) return;
        const r = elvisTrigger.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 14;
        const dy = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * -10;
        elvisTrigger.style.transform = `perspective(320px) rotateY(${dx.toFixed(1)}deg) rotateX(${dy.toFixed(1)}deg) translateY(-2px)`;
      });
      elvisTrigger.addEventListener("mouseleave", () => {
        elvisTrigger.style.transform = "";
      });
    }

    if (elvisPetBtn) {
      elvisPetBtn.addEventListener("click", () => {
        petClicks += 1;
        if (elvisPetCount) {
          elvisPetCount.hidden = false;
          elvisPetCount.textContent = petClicks >= 5 ? `👑×${petClicks}` : `💛×${petClicks}`;
        }
        if (petClicks === 5) {
          elvisHelper.classList.remove("is-bouncing");
          void elvisHelper.offsetWidth;
          elvisHelper.classList.add("is-bouncing");
          setTimeout(() => elvisHelper.classList.remove("is-bouncing"), 700);
          setPose("happy", 3400);
          spawnParticles(15, ["👑", "🎸", "✦", "💛", "★"]);
          if (elvisSpeech) {
            elvisSpeech.textContent = "👑 Король рок-н-ролла в восторге! Вы погладили Элвиса 5 раз — ловите звёздный салют!";
          }
        } else {
          runScene("happy", true);
        }
      });
    }

    if (elvisGuitarBtn) elvisGuitarBtn.addEventListener("click", () => runScene("guitar", true));
    if (elvisGroomBtn) elvisGroomBtn.addEventListener("click", () => runScene("groom", true));
    if (elvisWalkBtn) elvisWalkBtn.addEventListener("click", () => runScene("walk", true));
    if (elvisStoryBtn) elvisStoryBtn.addEventListener("click", () => runScene("story", true));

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

    const triggerBookingWithReason = (reason, presetCat, presetWeight, explicitIdx) => {
      setElvisOpen(false);
      if (bookingReasonBadge) bookingReasonBadge.textContent = reason;
      if (petBreedInput && presetCat && presetWeight && !ELVIS_PRICES[presetCat]?.fixed) {
        if (!petBreedInput.value.trim()) {
          petBreedInput.value = `Размер ${presetWeight} (${ELVIS_PRICES[presetCat].label})`;
        }
      }
      if (serviceSelect) {
        if (typeof explicitIdx === "number") {
          serviceSelect.selectedIndex = explicitIdx;
        } else {
          const lower = reason.toLowerCase();
          if (lower.includes("сертификат")) serviceSelect.selectedIndex = 6;
          else if (lower.includes("кошк")) serviceSelect.selectedIndex = 3;
          else if (lower.includes("линьк")) serviceSelect.selectedIndex = 4;
          else if (lower.includes("new star") || lower.includes("щен")) serviceSelect.selectedIndex = 5;
          else if (lower.includes("super star")) serviceSelect.selectedIndex = 1;
          else serviceSelect.selectedIndex = 0;
        }
      }
      updateMessengerLinks();
      openModal(bookingModal);
    };

    if (elvisCalcBookBtn) {
      elvisCalcBookBtn.addEventListener("click", () => {
        const info = ELVIS_PRICES[calcCat] || ELVIS_PRICES.cut;
        const reason = info.fixed ? info.bookingReason : `${info.bookingReason} • размер ${calcWeight}`;
        triggerBookingWithReason(reason, calcCat, calcWeight);
      });
    }

    if (elvisPromoBtn) {
      elvisPromoBtn.addEventListener("click", () => {
        triggerBookingWithReason("Акция: −500 ₽ новым гостям на первый визит", null, null, 0);
      });
    }

    if (elvisCertBtn) {
      elvisCertBtn.addEventListener("click", () => {
        triggerBookingWithReason("Оформление электронного подарочного сертификата", null, null, 6);
      });
    }

    document.querySelectorAll("#elvisGuideSituations .elvis-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-situation");
        const item = GUIDE_SITUATIONS[key];
        if (!item || !elvisGuideAnswer) return;
        document.querySelectorAll("#elvisGuideSituations .elvis-chip").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        elvisGuideAnswer.innerHTML = `${item.text}<div style="margin-top:8px;"><button type="button" class="elvis-btn elvis-btn--gold" id="elvisGuideBookBtn">📅 Записаться по этому совету</button></div>`;
        const bBtn = document.getElementById("elvisGuideBookBtn");
        if (bBtn) {
          bBtn.addEventListener("click", () => triggerBookingWithReason(item.reason, null, null, item.serviceIdx));
        }
        setPose("happy", 1600);
      });
    });

    document.querySelectorAll("#elvisGuideLinks a").forEach((a) => {
      a.addEventListener("click", () => setElvisOpen(false));
    });

    window.addEventListener("resize", () => {
      const maxX = getMaxWalkX();
      if (walkX > maxX) {
        walkX = maxX;
        elvisActor.style.transform = `translate3d(${-walkX.toFixed(1)}px, 0, 0)`;
      }
    });

    document.addEventListener("click", (e) => {
      if (!elvisPanel.hidden && !elvisHelper.contains(e.target)) {
        setElvisOpen(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !elvisPanel.hidden) {
        setElvisOpen(false);
      }
    });
  }
});
