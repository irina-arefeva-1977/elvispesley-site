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
  // 13. Анимированный 3D-помощник «Элвис-консьерж» и мини-калькулятор
  // ---------------------------------------------------------------------------
  const elvisHelper = document.getElementById("elvisHelper");
  const elvisTrigger = document.getElementById("elvisTrigger");
  const elvisStage = document.getElementById("elvisStage");
  const elvisPanel = document.getElementById("elvisPanel");
  const elvisCloseBtn = document.getElementById("elvisCloseBtn");
  const elvisHideBtn = document.getElementById("elvisHideBtn");
  const elvisMiniBtn = document.getElementById("elvisMiniBtn");
  const elvisAvatarWrap = document.getElementById("elvisAvatarWrap");
  const elvisTeaser = document.getElementById("elvisTeaser");
  const elvisSpeech = document.getElementById("elvisSpeech");
  const elvisParticles = document.getElementById("elvisParticles");
  const elvisSalonStatus = document.getElementById("elvisSalonStatus");
  const elvisMenuView = document.getElementById("elvisMenuView");
  const elvisCalcView = document.getElementById("elvisCalcView");
  const elvisPetBtn = document.getElementById("elvisPetBtn");
  const elvisPetCount = document.getElementById("elvisPetCount");
  const elvisOpenCalcBtn = document.getElementById("elvisOpenCalcBtn");
  const elvisPromoBtn = document.getElementById("elvisPromoBtn");
  const elvisRouteBtn = document.getElementById("elvisRouteBtn");
  const elvisCalcBackBtn = document.getElementById("elvisCalcBackBtn");
  const elvisCalcBookBtn = document.getElementById("elvisCalcBookBtn");
  const elvisCalcWeightsWrap = document.getElementById("elvisCalcWeightsWrap");
  const elvisCalcResult = document.getElementById("elvisCalcResult");

  if (elvisHelper && elvisTrigger && elvisPanel) {
    const ELVIS_MINIMIZED_KEY = "elvis_helper_minimized";
    const ELVIS_TEASER_KEY = "elvis_teaser_seen";

    if (elvisSalonStatus) {
      const mskHour = new Date(Date.now() + 3 * 3600 * 1000).getUTCHours();
      elvisSalonStatus.textContent = mskHour >= 10 && mskHour < 21
        ? "🟢 Салон открыт до 21:00"
        : "🌙 Откроемся в 10:00 • запись 24/7";
    }

    const SECTION_GREETINGS = {
      "#promos": "Смотрите акции! Новым гостям дарим −500 ₽ на первый полный комплекс с мытьём.",
      "#services": "Не знаете вес? Нажмите «Рассчитать цену» — подскажу стоимость и время за 10 секунд!",
      "#gallery": "Все стрижки на фото — реальная работа Ирины и Насти, строго без наркоза и седации!",
      "#videos": "Включите звук на видео 🔊 — у нас в салоне настоящий рок-н-ролл и спокойная атмосфера!",
      "#masters": "Ирина (опыт в ветклинике) и Настя (7 МК) найдут подход даже к самому тревожному пушистику.",
      "#contacts": "Мы в 4 минутах от м. Василеостровская! Позвоните у арки д. 46 — откроем ворота на парковку.",
    };

    const PET_QUOTES = [
      "А-у-уф! Благодарю, это лучше любого массажа ушек! 🎸",
      "Совет дня: чешите корги и шпица гребнем с крутящимися зубьями — шерсть будет как шёлк!",
      "Рок-н-ролл спасёт мир, а экспресс-линька спасёт ваш диван от шерсти! 🐾",
      "Секрет блестящей шубки — маска True Iconic и бережная сушка без перегрева.",
      "Никакого стресса и наркоза — только вкусняшки, ласка и золотые руки мастеров! 💛",
      "Не забывайте про когти раз в 3–4 недели — походка станет лёгкой и здоровой.",
      "Ждём вас во дворе на Среднем, 46 — ворота на бесплатную парковку откроем по звонку!",
      "После ухода обязательно сделаем звёздное фото в нашей королевской фотозоне! 📸",
    ];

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

    let happyTimer = null;
    let petClicks = 0;
    let lastQuoteIdx = -1;
    let calcCat = "cut";
    let calcWeight = "XS";
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const spawnParticles = (count = 7) => {
      if (!elvisParticles || reducedMotion) return;
      const glyphs = ["♪", "♫", "✦", "💛", "🐾"];
      for (let i = 0; i < count; i++) {
        const el = document.createElement("span");
        el.className = "elvis-particle";
        el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
        el.style.left = `${20 + Math.random() * 60}%`;
        el.style.top = `${15 + Math.random() * 40}%`;
        el.style.setProperty("--tx", `${Math.round((Math.random() - 0.5) * 76)}px`);
        el.style.setProperty("--ty", `${Math.round(-36 - Math.random() * 54)}px`);
        el.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 52)}deg`);
        el.style.animationDelay = `${i * 45}ms`;
        elvisParticles.appendChild(el);
        setTimeout(() => el.remove(), 1300);
      }
    };

    const makeElvisHappy = (ms = 2200, particles = 7) => {
      elvisHelper.classList.remove("is-happy");
      void elvisHelper.offsetWidth;
      elvisHelper.classList.add("is-happy");
      spawnParticles(particles);
      clearTimeout(happyTimer);
      happyTimer = setTimeout(() => {
        elvisHelper.classList.remove("is-happy");
      }, ms);
    };

    const getContextGreeting = () => {
      const pos = window.scrollY + window.innerHeight * 0.45;
      for (let i = navSections.length - 1; i >= 0; i--) {
        if (navSections[i].el.offsetTop <= pos) {
          const href = navSections[i].a.getAttribute("href");
          if (SECTION_GREETINGS[href]) return SECTION_GREETINGS[href];
        }
      }
      return "Привет! Я Элвис 🎸 Помогу рассчитать цену по весу, найти парковку или забрать −500 ₽.";
    };

    const switchElvisView = (view) => {
      if (!elvisMenuView || !elvisCalcView) return;
      const showCalc = view === "calc";
      elvisMenuView.hidden = showCalc;
      elvisCalcView.hidden = !showCalc;
      if (elvisSpeech) {
        elvisSpeech.textContent = showCalc
          ? "Выберите породу/тип шерсти и примерный вес — цены точно как в прайсе салона:"
          : getContextGreeting();
      }
    };

    const setElvisOpen = (open) => {
      elvisPanel.hidden = !open;
      elvisTrigger.setAttribute("aria-expanded", open ? "true" : "false");
      if (elvisTeaser) elvisTeaser.hidden = true;
      if (open) {
        switchElvisView("menu");
        makeElvisHappy(1400, 4);
      }
    };

    const setElvisMinimized = (min) => {
      if (min) setElvisOpen(false);
      if (elvisAvatarWrap) elvisAvatarWrap.hidden = min;
      if (elvisMiniBtn) elvisMiniBtn.hidden = !min;
      if (elvisTeaser && min) elvisTeaser.hidden = true;
      try {
        sessionStorage.setItem(ELVIS_MINIMIZED_KEY, min ? "1" : "0");
      } catch (_) {}
    };

    try {
      if (sessionStorage.getItem(ELVIS_MINIMIZED_KEY) === "1") {
        setElvisMinimized(true);
      }
    } catch (_) {}

    const renderCalc = () => {
      const data = ELVIS_PRICES[calcCat] || ELVIS_PRICES.cut;
      if (elvisCalcWeightsWrap) {
        elvisCalcWeightsWrap.hidden = Boolean(data.fixed);
      }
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

    if (elvisCloseBtn) {
      elvisCloseBtn.addEventListener("click", () => setElvisOpen(false));
    }

    if (elvisHideBtn) {
      elvisHideBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setElvisMinimized(true);
      });
    }

    if (elvisMiniBtn) {
      elvisMiniBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setElvisMinimized(false);
        makeElvisHappy(1600, 5);
      });
    }

    if (elvisStage && !reducedMotion) {
      elvisTrigger.addEventListener("mousemove", (e) => {
        const r = elvisTrigger.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 10;
        const dy = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * -8;
        elvisTrigger.style.transform = `perspective(280px) rotateY(${dx.toFixed(1)}deg) rotateX(${dy.toFixed(1)}deg) translateY(-2px)`;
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
          elvisPetCount.textContent = petClicks >= 5 ? `👑 ×${petClicks}` : `💛 ×${petClicks}`;
        }
        if (petClicks === 5) {
          if (elvisSpeech) {
            elvisSpeech.textContent = "👑 Король рок-н-ролла в восторге! Вы погладили Элвиса 5 раз — ловите двойной звёздный салют!";
          }
          makeElvisHappy(2800, 14);
        } else {
          let idx;
          do {
            idx = Math.floor(Math.random() * PET_QUOTES.length);
          } while (idx === lastQuoteIdx && PET_QUOTES.length > 1);
          lastQuoteIdx = idx;
          if (elvisSpeech) elvisSpeech.textContent = PET_QUOTES[idx];
          makeElvisHappy(2200, 8);
        }
      });
    }

    if (elvisOpenCalcBtn) {
      elvisOpenCalcBtn.addEventListener("click", () => {
        renderCalc();
        switchElvisView("calc");
      });
    }

    if (elvisCalcBackBtn) {
      elvisCalcBackBtn.addEventListener("click", () => switchElvisView("menu"));
    }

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

    const triggerBookingWithReason = (reason, presetCat, presetWeight) => {
      setElvisOpen(false);
      if (bookingReasonBadge) bookingReasonBadge.textContent = reason;
      if (petBreedInput && presetCat && presetWeight && !ELVIS_PRICES[presetCat]?.fixed) {
        if (!petBreedInput.value.trim()) {
          petBreedInput.value = `Размер ${presetWeight} (${ELVIS_PRICES[presetCat].label})`;
        }
      }
      if (serviceSelect) {
        const lower = reason.toLowerCase();
        if (lower.includes("кошк")) serviceSelect.selectedIndex = 3;
        else if (lower.includes("линьк")) serviceSelect.selectedIndex = 4;
        else if (lower.includes("new star") || lower.includes("щен")) serviceSelect.selectedIndex = 5;
        else if (lower.includes("super star")) serviceSelect.selectedIndex = 1;
        else serviceSelect.selectedIndex = 0;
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
        triggerBookingWithReason("Акция: −500 ₽ новым гостям на первый визит");
      });
    }

    if (elvisRouteBtn) {
      elvisRouteBtn.addEventListener("click", () => {
        setElvisOpen(false);
        const contacts = document.getElementById("contacts");
        if (contacts) contacts.scrollIntoView({ behavior: "smooth" });
      });
    }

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

    // Однократный ненавязчивый тизер за сессию
    try {
      const seen = sessionStorage.getItem(ELVIS_TEASER_KEY);
      const isMin = sessionStorage.getItem(ELVIS_MINIMIZED_KEY) === "1";
      if (!seen && !isMin && elvisTeaser) {
        setTimeout(() => {
          if (elvisPanel.hidden && !document.body.classList.contains("modal-open") && (!elvisAvatarWrap || !elvisAvatarWrap.hidden)) {
            elvisTeaser.hidden = false;
            try { sessionStorage.setItem(ELVIS_TEASER_KEY, "1"); } catch (_) {}
            setTimeout(() => {
              elvisTeaser.hidden = true;
            }, 5200);
          }
        }, 7000);
      }
    } catch (_) {}
  }
});
