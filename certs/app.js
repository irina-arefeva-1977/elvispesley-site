// Приложение учёта и выпуска подарочных сертификатов и скидок «Элвис Пёсли» (облако + локальный кэш)
const STORAGE_KEY = "elvis_pesley_certificates_v1";
const ADMIN_KEY_STORAGE = "elvis_admin_key";
const ADMIN_ACTOR_STORAGE = "elvis_admin_actor";
const API_BASE = "https://elvispesley-bot.dimasik10111998.workers.dev";

const R = window.ElvisCardRenderer;

const state = {
  items: [],
  filterType: "all",
  filterStatus: "all",
  sortBy: "newest",
  viewMode: "cards",
  search: "",
  cloudOk: false,
  lastSyncMs: 0,
  redeemCode: null,
};

const escHtml = (s) =>
  String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const toLocalIso = (d) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

const todayIso = () => toLocalIso(new Date());

const addDaysIso = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return toLocalIso(d);
};

const defaultExpiryDate = () => {
  const d = new Date();
  d.setMonth(d.getMonth() + 6);
  return toLocalIso(d);
};

const formatMoney = (val) => {
  const num = Number(val) || 0;
  return `${num.toLocaleString("ru-RU")} ₽`;
};

const daysLeft = (expIso) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(expIso || ""))) return 9999;
  const now = new Date(todayIso() + "T00:00:00Z").getTime();
  const end = new Date(expIso + "T00:00:00Z").getTime();
  return Math.round((end - now) / 86400000);
};

const isExpiringSoon = (it, eff) => {
  if (eff !== "active") return false;
  const dl = daysLeft(it.expires || it.validTo);
  return dl >= 0 && dl <= 14;
};

const getAdminKey = () => (localStorage.getItem(ADMIN_KEY_STORAGE) || "").trim();
const setAdminKey = (k) => {
  const clean = String(k || "").trim();
  if (clean) localStorage.setItem(ADMIN_KEY_STORAGE, clean);
  else localStorage.removeItem(ADMIN_KEY_STORAGE);
};

const getCurrentActor = () => {
  const saved = (localStorage.getItem(ADMIN_ACTOR_STORAGE) || "Ирина").trim();
  return saved || "Администратор";
};

const loadLocalItems = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => x && typeof x === "object").map((it) => ({ type: it.type || "gift", ...it })) : [];
  } catch (_) {
    return [];
  }
};

const saveLocalItems = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
};

const updateCloudUi = (ok, msg) => {
  state.cloudOk = ok;
  const badge = document.getElementById("cloudStatus");
  const setupBar = document.getElementById("cloudSetupBar");
  const uploadBtn = document.getElementById("cloudUploadLocalBtn");
  const logoutBtn = document.getElementById("cloudLogoutBtn");
  const copyGiftBtn = document.getElementById("copyGiftSyncBtn");
  if (badge) {
    badge.className = `cloud-badge ${ok ? "cloud-badge--ok" : "cloud-badge--off"}`;
    badge.textContent = msg || (ok ? "☁️ Облако подключено" : "🔒 Введите ключ");
  }
  if (setupBar) setupBar.style.display = ok ? "none" : "block";
  if (logoutBtn) logoutBtn.style.display = ok ? "inline-flex" : "none";
  if (uploadBtn) {
    const hasDirty = state.items.some((x) => x.dirty);
    uploadBtn.style.display = ok && hasDirty ? "inline-flex" : "none";
  }
  // Если облако подключено, ручная кнопка /sync_add не нужна
  if (copyGiftBtn) copyGiftBtn.style.display = ok ? "none" : "inline-flex";
};

async function apiFetch(path, options = {}) {
  const key = getAdminKey();
  if (!key) throw new Error("no_key");
  if (/[^\x20-\x7E]/.test(key)) throw new Error("non_ascii_key");
  const headers = {
    "Content-Type": "application/json",
    "X-Admin-Key": key,
    "X-Admin-Actor": encodeURIComponent(getCurrentActor()),
    ...(options.headers || {}),
  };
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) {
    setAdminKey("");
    updateCloudUi(false, "🔒 Неверный ключ");
    throw new Error("unauthorized");
  }
  if (!res.ok || !data.ok) {
    const err = new Error(data.error || `HTTP ${res.status}`);
    err.userMessage = data.message || "";
    err.data = data;
    throw err;
  }
  return data;
}

async function syncFromCloud(silent = false) {
  const localBefore = loadLocalItems();
  const key = getAdminKey();
  if (!key) {
    state.items = localBefore;
    updateCloudUi(false, "🔒 Введите ключ");
    renderLedger();
    return false;
  }
  try {
    const data = await apiFetch("/api/certs", { method: "GET" });
    state.lastSyncMs = Date.now();
    const cloudItems = Array.isArray(data.items)
      ? data.items.map((it) => ({ type: it.type || "gift", ...it, dirty: false }))
      : [];
    const cloudCodes = new Set(cloudItems.map((it) => String(it.code || "").toUpperCase()));
    const unsyncedLocal = localBefore
      .filter((it) => it.code && !cloudCodes.has(String(it.code).toUpperCase()))
      .map((it) => ({ ...it, dirty: true }));

    state.items = [...unsyncedLocal, ...cloudItems];
    saveLocalItems();
    updateCloudUi(true, `☁️ Облако (${cloudItems.length})`);
    renderLedger();
    return true;
  } catch (err) {
    state.items = localBefore;
    if (err.message === "non_ascii_key") {
      setAdminKey("");
      updateCloudUi(false, "🔒 Неверная раскладка");
      renderLedger();
      if (!silent) {
        alert("Ключ администратора содержит русские буквы или недопустимые символы. Переключите раскладку на английскую и введите ключ заново.");
      }
      return false;
    }
    if (err.message !== "unauthorized") {
      updateCloudUi(false, "⚠ Нет связи с облаком");
    }
    renderLedger();
    if (!silent) {
      if (err.message === "unauthorized") {
        alert("Неверный ключ администратора. Проверьте ключ и введите его заново в поле выше.");
      } else {
        alert("Не удалось соединиться с облаком (" + (err.message || "ошибка сети") + "). Проверьте интернет или VPN и нажмите 🔄.");
      }
    }
    return false;
  }
}

const getGiftFormData = () => ({
  type: "gift",
  code: document.getElementById("certCode").value.trim().toUpperCase(),
  expires: document.getElementById("certExpires").value,
  validFrom: todayIso(),
  condition: "",
  title: document.getElementById("certTitle").value.trim(),
  amount: Number(document.getElementById("certAmount").value) || 0,
  buyer: document.getElementById("certBuyer").value.trim(),
  phone: document.getElementById("certPhone").value.trim(),
  recipient: document.getElementById("certRecipient").value.trim(),
  wish: document.getElementById("certWish").value.trim(),
  paymentMethod: document.getElementById("certPaymentMethod").value.trim(),
  note: document.getElementById("certNote").value.trim(),
});

const getDiscountFormData = () => ({
  type: "discount",
  promoId: document.getElementById("discPromo").value,
  bday: document.getElementById("discBday").value.trim(),
  confirmNew: document.getElementById("discConfirmNew").checked,
  code: document.getElementById("discCode").value.trim().toUpperCase(),
  validFrom: document.getElementById("discValidFrom").value,
  expires: document.getElementById("discValidTo").value,
  validTo: document.getElementById("discValidTo").value,
  condition: document.getElementById("discCondition").value.trim(),
  title: document.getElementById("discTitle").value.trim(),
  amount: Number(document.getElementById("discAmount").value) || 0,
  buyer: "Акция салона",
  phone: document.getElementById("discPhone").value.trim(),
  recipient: document.getElementById("discRecipient").value.trim(),
  wish: document.getElementById("discWish").value.trim(),
  note: document.getElementById("discNote").value.trim(),
});

const drawGiftPreview = () => {
  const canvas = document.getElementById("certCanvas");
  if (canvas && R) R.drawCertificateCanvas(canvas, getGiftFormData());
};

const drawDiscountPreview = () => {
  const canvas = document.getElementById("discCanvas");
  if (canvas && R) R.drawDiscountCanvas(canvas, getDiscountFormData());
};

const buildSyncCommand = (record) => {
  const payload = {
    code: record.code,
    type: record.type || "gift",
    title: record.title,
    amount: Number(record.amount) || 0,
    buyer: record.buyer || "",
    phone: record.phone || "",
    recipient: record.recipient || "",
    wish: record.wish || "",
    condition: record.condition || "",
    issued: record.issued || todayIso(),
    validFrom: record.validFrom || todayIso(),
    expires: record.expires || record.validTo || "",
    status: record.status || "active",
    usedDate: record.usedDate || "",
  };
  return `/sync_add ${JSON.stringify(payload)}`;
};

const copyText = async (text, toastEl, msg) => {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    if (toastEl) {
      toastEl.textContent = msg;
      setTimeout(() => { toastEl.textContent = ""; }, 5000);
    } else {
      alert(msg);
    }
  } catch (_) {
    prompt("Скопируйте значение:", text);
  }
};

const buildClientMessage = (it) => {
  const isDisc = (it.type || "gift") === "discount";
  const link = `https://elvispesley.ru/card/?code=${encodeURIComponent(it.code)}`;
  if (isDisc) {
    return (
      `🎟 Персональная скидка в груминг-салон «Элвис Пёсли»!\n` +
      `Скидка: ${it.title} (${it.condition || "на полный комплекс с мытьём"})\n` +
      `Действует с ${R.formatRuDate(it.validFrom)} по ${R.formatRuDate(it.expires || it.validTo)}\n` +
      `Ваш купон: ${link}\n\n` +
      `Ждём вас: СПб, Средний пр. В.О., д. 46 (есть бесплатная парковка во дворе).`
    );
  }
  return (
    `🎁 Ваш подарочный сертификат в груминг-салон «Элвис Пёсли»!\n` +
    `Номинал: ${it.title} • Действует до ${R.formatRuDate(it.expires)}\n` +
    `Открыть открытку и QR-код: ${link}\n\n` +
    `Покажите QR-код при визите. Ждём вас по адресу: СПб, Средний пр. В.О., д. 46!`
  );
};

const statusBadgeHtml = (it, eff) => {
  if (eff === "used") return `<span class="badge badge--used">☑ Использован</span>`;
  if (eff === "expired") return `<span class="badge badge--used">⌛ Срок истёк</span>`;
  if (eff === "scheduled") return `<span class="badge badge--used">⏳ С ${escHtml(R.formatRuDate(it.validFrom))}</span>`;
  if (isExpiringSoon(it, eff)) {
    const dl = daysLeft(it.expires || it.validTo);
    return `<span class="badge badge--warn">🔥 Осталось ${dl} дн.</span>`;
  }
  return `<span class="badge badge--active">✅ Активен</span>`;
};

const renderLedger = () => {
  const countBadge = document.getElementById("countBadge");
  const statTotalCount = document.getElementById("statTotalCount");
  const statActiveSum = document.getElementById("statActiveSum");
  const statActiveCount = document.getElementById("statActiveCount");
  const statUsedSum = document.getElementById("statUsedSum");
  const statUsedCount = document.getElementById("statUsedCount");
  const statDiscActive = document.getElementById("statDiscActive");
  const statExpiringSoon = document.getElementById("statExpiringSoon");
  const list = document.getElementById("ledgerList");

  let activeGiftSum = 0;
  let activeGiftCount = 0;
  let usedGiftSum = 0;
  let usedTotalCount = 0;
  let activeDiscCount = 0;
  let expiringCount = 0;

  state.items.forEach((it) => {
    const isDisc = (it.type || "gift") === "discount";
    const eff = R ? R.getCertEffectiveStatus(it) : (it.status === "used" ? "used" : "active");
    if (eff === "used") usedTotalCount += 1;
    if (isExpiringSoon(it, eff)) expiringCount += 1;
    if (isDisc) {
      if (eff === "active") activeDiscCount += 1;
    } else {
      if (eff === "used") usedGiftSum += Number(it.amount) || 0;
      else if (eff === "active") {
        activeGiftSum += Number(it.amount) || 0;
        activeGiftCount += 1;
      }
    }
  });

  countBadge.textContent = String(state.items.length);
  statTotalCount.textContent = `Всего в базе: ${state.items.length}`;
  statActiveSum.textContent = formatMoney(activeGiftSum);
  statActiveCount.textContent = `${activeGiftCount} шт.`;
  statUsedSum.textContent = formatMoney(usedGiftSum);
  statUsedCount.textContent = `${usedTotalCount} шт. (включая скидки)`;
  statDiscActive.textContent = `${activeDiscCount} шт.`;
  statExpiringSoon.textContent = `${expiringCount} шт.`;

  const q = state.search.toLowerCase();
  const filtered = state.items.filter((it) => {
    const kind = it.type || "gift";
    const eff = R ? R.getCertEffectiveStatus(it) : (it.status === "used" ? "used" : "active");
    const matchType = state.filterType === "all" || kind === state.filterType;
    let matchStatus = true;
    if (state.filterStatus === "active") matchStatus = eff === "active";
    else if (state.filterStatus === "used") matchStatus = eff === "used";
    else if (state.filterStatus === "scheduled") matchStatus = eff === "scheduled";
    else if (state.filterStatus === "expired") matchStatus = eff === "expired";
    else if (state.filterStatus === "expiring") matchStatus = isExpiringSoon(it, eff);

    const hay = `${it.code} ${it.buyer || ""} ${it.phone || ""} ${it.recipient || ""} ${it.title || ""} ${it.condition || ""} ${it.issuedBy || ""} ${it.usedBy || ""} ${it.note || ""} ${it.paymentMethod || ""}`.toLowerCase();
    return matchType && matchStatus && (!q || hay.includes(q));
  });

  filtered.sort((a, b) => {
    if (state.sortBy === "expiring") {
      return String(a.expires || a.validTo || "9999").localeCompare(String(b.expires || b.validTo || "9999"));
    }
    if (state.sortBy === "amount") {
      return (Number(b.amount) || 0) - (Number(a.amount) || 0);
    }
    if (state.sortBy === "used_recent") {
      return String(b.usedDate || "0000").localeCompare(String(a.usedDate || "0000"));
    }
    return 0; // По умолчанию порядок из базы (новые сверху)
  });

  if (!filtered.length) {
    list.innerHTML = `<div class="card" style="text-align:center;color:#b2a3c7;">По выбранным фильтрам записей нет.</div>`;
    return;
  }

  if (state.viewMode === "table") {
    const rowsHtml = filtered.map((it) => {
      const eff = R ? R.getCertEffectiveStatus(it) : (it.status === "used" ? "used" : "active");
      const isUsed = it.status === "used";
      const isDisc = (it.type || "gift") === "discount";
      const safeCodeAttr = escHtml(it.code);
      return `
        <tr>
          <td>
            <strong class="ledger-code">${escHtml(it.code)}</strong><br>
            <span class="badge ${isDisc ? "badge--disc" : "badge--gift"}">${isDisc ? "Скидка" : "Подарок"}</span>
          </td>
          <td><strong>${escHtml(it.title)}</strong>${it.paymentMethod ? `<br><span class="brand-sub">${escHtml(it.paymentMethod)}</span>` : ""}</td>
          <td>
            ${it.buyer && !isDisc ? `Купил: ${escHtml(it.buyer)}${it.phone ? ` (${escHtml(it.phone)})` : ""}<br>` : ""}
            ${it.recipient ? `Для: ${escHtml(it.recipient)}` : "—"}
            ${isDisc && it.phone ? ` (${escHtml(it.phone)})` : ""}
          </td>
          <td>${isDisc ? `${escHtml(R.formatRuDate(it.validFrom))} – ${escHtml(R.formatRuDate(it.expires || it.validTo))}` : `до ${escHtml(R.formatRuDate(it.expires))}`}</td>
          <td>${statusBadgeHtml(it, eff)}</td>
          <td>
            ${it.issuedBy ? `Выд: <b>${escHtml(it.issuedBy)}</b> (${escHtml(it.issuedAt || R.formatRuDate(it.issued))})` : `Выд: ${escHtml(R.formatRuDate(it.issued))}`}
            ${isUsed ? `<br>Погаш: <b>${escHtml(it.usedBy || "Админ")}</b> (${escHtml(it.usedAt || R.formatRuDate(it.usedDate))})` : ""}
            ${it.note ? `<br><i>${escHtml(it.note)}</i>` : ""}
          </td>
          <td>
            <div class="ledger-actions">
              ${isUsed
                ? `<button type="button" class="btn-outline btn-sm" data-action="activate" data-code="${safeCodeAttr}">↩ Вернуть</button>`
                : `<button type="button" class="btn-ok" data-action="use" data-code="${safeCodeAttr}">✓ Погасить</button>`}
              <button type="button" class="btn-outline btn-sm" data-action="client_msg" data-code="${safeCodeAttr}" title="Скопировать текст клиенту">💬</button>
              <button type="button" class="btn-outline btn-sm" data-action="png" data-code="${safeCodeAttr}" title="Скачать PNG">⬇</button>
              <button type="button" class="btn-outline btn-sm" data-action="history" data-code="${safeCodeAttr}" title="История">📜</button>
              <button type="button" class="btn-del" data-action="delete" data-code="${safeCodeAttr}" title="Удалить">✕</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    list.innerHTML = `
      <div class="card ledger-table-wrap">
        <table class="ledger-table">
          <thead>
            <tr>
              <th>Код / Тип</th>
              <th>Номинал / Оплата</th>
              <th>Клиент / Получатель</th>
              <th>Срок</th>
              <th>Статус</th>
              <th>Кто выдал / Кто погасил</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
    return;
  }

  list.innerHTML = "";
  filtered.forEach((it) => {
    const card = document.createElement("div");
    card.className = "card ledger-item";
    const eff = R ? R.getCertEffectiveStatus(it) : (it.status === "used" ? "used" : "active");
    const isUsed = it.status === "used";
    const isDisc = (it.type || "gift") === "discount";
    const dirtyBadge = it.dirty ? `<span class="badge badge--warn">Локально</span>` : "";

    const dateLine = isDisc
      ? `Период: <strong>с ${escHtml(R.formatRuDate(it.validFrom))} по ${escHtml(R.formatRuDate(it.expires || it.validTo))}</strong>${it.condition ? ` • ${escHtml(it.condition)}` : ""}`
      : `Выдан: ${escHtml(R.formatRuDate(it.issued))} • Действует до: <strong>${escHtml(R.formatRuDate(it.expires))}</strong>`;

    const safeCodeAttr = escHtml(it.code);

    card.innerHTML = `
      <div class="ledger-main">
        <div class="ledger-top">
          <span class="ledger-code">${escHtml(it.code)}</span>
          <span class="badge ${isDisc ? "badge--disc" : "badge--gift"}">${isDisc ? "Скидка по датам" : "Подарочный"}</span>
          ${statusBadgeHtml(it, eff)}
          ${dirtyBadge}
          <strong class="text-gold">${escHtml(it.title)}</strong>
        </div>
        <div class="ledger-meta">
          ${isDisc ? "" : `Купил: <strong>${escHtml(it.buyer || "—")}</strong> ${it.phone ? `(${escHtml(it.phone)})` : ""} • `}
          ${it.recipient ? `Для: <strong>${escHtml(it.recipient)}</strong>` : "Без имени получателя"}
          ${isDisc && it.phone ? ` (${escHtml(it.phone)})` : ""}<br>
          ${dateLine}
        </div>
        <div class="audit-row">
          <span>✨ Выдал(а): <strong>${escHtml(it.issuedBy || "—")}</strong>${it.issuedAt ? ` (${escHtml(it.issuedAt)})` : ""}</span>
          ${it.paymentMethod ? `<span>💳 Оплата: <strong>${escHtml(it.paymentMethod)}</strong></span>` : ""}
          ${isUsed ? `<span>✅ Погасил(а): <strong>${escHtml(it.usedBy || "Администратор")}</strong> (${escHtml(it.usedAt || R.formatRuDate(it.usedDate))})</span>` : ""}
          ${it.note ? `<span>📝 <i>${escHtml(it.note)}</i></span>` : ""}
        </div>
      </div>
      <div class="ledger-actions">
        ${isUsed
          ? `<button type="button" class="btn-outline btn-sm" data-action="activate" data-code="${safeCodeAttr}">↩ Вернуть в активные</button>`
          : `<button type="button" class="btn-ok" data-action="use" data-code="${safeCodeAttr}">✓ Погасить</button>`}
        <button type="button" class="btn-outline btn-sm" data-action="client_msg" data-code="${safeCodeAttr}">💬 Текст клиенту</button>
        <button type="button" class="btn-outline btn-sm" data-action="png" data-code="${safeCodeAttr}">⬇ PNG</button>
        <button type="button" class="btn-outline btn-sm" data-action="history" data-code="${safeCodeAttr}">📜 История</button>
        <button type="button" class="btn-del" data-action="delete" data-code="${safeCodeAttr}">Удалить</button>
      </div>
    `;
    list.appendChild(card);
  });
};

document.addEventListener("DOMContentLoaded", async () => {
  if (R) {
    R.onLogoReady(() => {
      drawGiftPreview();
      drawDiscountPreview();
    });
  }

  // Настройка выбора администратора
  const actorSelect = document.getElementById("adminActorSelect");
  const actorCustom = document.getElementById("adminActorCustom");
  const savedActor = getCurrentActor();
  const presetActors = Array.from(actorSelect.options).map((o) => o.value).filter((v) => v !== "__custom__");
  if (presetActors.includes(savedActor)) {
    actorSelect.value = savedActor;
  } else {
    actorSelect.value = "__custom__";
    actorCustom.style.display = "inline-block";
    actorCustom.value = savedActor;
  }
  actorSelect.addEventListener("change", () => {
    if (actorSelect.value === "__custom__") {
      actorCustom.style.display = "inline-block";
      actorCustom.focus();
      if (actorCustom.value.trim()) localStorage.setItem(ADMIN_ACTOR_STORAGE, actorCustom.value.trim());
    } else {
      actorCustom.style.display = "none";
      localStorage.setItem(ADMIN_ACTOR_STORAGE, actorSelect.value);
    }
  });
  actorCustom.addEventListener("input", () => {
    const v = actorCustom.value.trim();
    if (v) localStorage.setItem(ADMIN_ACTOR_STORAGE, v);
  });

  // Способ оплаты
  const payInput = document.getElementById("certPaymentMethod");
  document.querySelectorAll(".pay-pills .preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pay-pills .preset-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      payInput.value = btn.dataset.pay || "";
    });
  });

  const codeEl = document.getElementById("certCode");
  const expiresEl = document.getElementById("certExpires");
  const titleEl = document.getElementById("certTitle");
  const amountEl = document.getElementById("certAmount");
  const toastEl = document.getElementById("saveToast");

  const discCodeEl = document.getElementById("discCode");
  const discFromEl = document.getElementById("discValidFrom");
  const discToEl = document.getElementById("discValidTo");
  const discTitleEl = document.getElementById("discTitle");
  const discAmountEl = document.getElementById("discAmount");
  const discToastEl = document.getElementById("discToast");

  let codeEdited = false;
  let discCodeEdited = false;
  codeEl.addEventListener("input", () => { codeEdited = true; });
  discCodeEl.addEventListener("input", () => { discCodeEdited = true; });

  state.items = loadLocalItems();
  codeEl.value = R.generateCryptoCode("EP", state.items);
  expiresEl.value = defaultExpiryDate();

  discCodeEl.value = R.generateCryptoCode("SK", state.items);
  discFromEl.value = todayIso();
  discToEl.value = addDaysIso(14);

  drawGiftPreview();
  drawDiscountPreview();
  renderLedger();

  // Подключение к облачной базе
  await syncFromCloud(true);
  if (!codeEdited) codeEl.value = R.generateCryptoCode("EP", state.items);
  if (!discCodeEdited) discCodeEl.value = R.generateCryptoCode("SK", state.items);
  drawGiftPreview();
  drawDiscountPreview();

  // Автообновление при возврате на вкладку браузера (не чаще раза в 15 сек)
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && getAdminKey() && Date.now() - state.lastSyncMs > 15000) {
      syncFromCloud(true);
    }
  });

  document.getElementById("cloudKeyForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const val = document.getElementById("cloudKeyInput").value.trim();
    if (!val) return;
    setAdminKey(val);
    document.getElementById("cloudKeyInput").value = "";
    const ok = await syncFromCloud(false);
    if (ok) {
      if (!codeEdited) codeEl.value = R.generateCryptoCode("EP", state.items);
      if (!discCodeEdited) discCodeEl.value = R.generateCryptoCode("SK", state.items);
      drawGiftPreview();
      drawDiscountPreview();
    }
  });

  document.getElementById("cloudKeyBtn").addEventListener("click", () => {
    const setupBar = document.getElementById("cloudSetupBar");
    if (setupBar) {
      setupBar.style.display = setupBar.style.display === "none" ? "block" : "none";
      const inp = document.getElementById("cloudKeyInput");
      if (inp && setupBar.style.display === "block") inp.focus();
    }
  });

  document.getElementById("cloudLogoutBtn").addEventListener("click", () => {
    if (!confirm("Отключить ключ облака на этом устройстве?")) return;
    setAdminKey("");
    updateCloudUi(false, "🔒 Ключ отключён");
  });

  document.getElementById("cloudRefreshBtn").addEventListener("click", async () => {
    await syncFromCloud(false);
  });

  document.getElementById("cloudUploadLocalBtn").addEventListener("click", async () => {
    const localDirty = state.items.filter((x) => x.dirty);
    if (!localDirty.length) return;
    try {
      const data = await apiFetch("/api/certs/bulk", {
        method: "POST",
        body: JSON.stringify({ items: localDirty }),
      });
      state.items = (data.items || []).map((it) => ({ type: it.type || "gift", ...it, dirty: false }));
      saveLocalItems();
      updateCloudUi(true, `☁️ Облако (${state.items.length})`);
      renderLedger();
      alert(`Выгружено записей в облако: ${data.added}`);
    } catch (err) {
      alert("Не удалось выгрузить в облако: " + err.message);
    }
  });

  // Переключение вкладок
  const switchTab = async (viewId) => {
    document.querySelectorAll(".nav-tab").forEach((t) => {
      const active = t.dataset.view === viewId;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("is-active", v.id === viewId));
    if (viewId === "ledgerView" && getAdminKey() && Date.now() - state.lastSyncMs > 10000) {
      await syncFromCloud(true);
    }
  };

  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => switchTab(tab.dataset.view));
  });

  // Быстрая фильтрация по карточке "Скоро истекают"
  document.getElementById("statExpiringBtn").addEventListener("click", () => {
    state.filterStatus = state.filterStatus === "expiring" ? "all" : "expiring";
    document.querySelectorAll("#statusFilters .pill-btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.status === state.filterStatus);
    });
    renderLedger();
  });

  // Быстрые номиналы / скидки
  document.querySelectorAll(".preset-btn[data-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.target || "gift";
      document.querySelectorAll(`.preset-btn[data-target="${target}"]`).forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (target === "disc") {
        discTitleEl.value = btn.dataset.label;
        discAmountEl.value = btn.dataset.amount;
        drawDiscountPreview();
      } else {
        titleEl.value = btn.dataset.label;
        amountEl.value = btn.dataset.amount;
        drawGiftPreview();
      }
    });
  });

  titleEl.addEventListener("input", () => {
    document.querySelectorAll('.preset-btn[data-target="gift"]').forEach((b) => b.classList.remove("is-active"));
  });
  // ===== Акции: список приходит с сервера, суммы и сроки вручную не вводятся =====
  const discPromoEl = document.getElementById("discPromo");
  const discBdayEl = document.getElementById("discBday");
  let promoList = [];
  const addDaysLocal = (n) => addDaysIso(n);
  const computePromoDates = (promo) => {
    const today = todayIso();
    if (!promo) return { from: "", to: "" };
    if (promo.rule === "season") {
      const y = Number(today.slice(0, 4));
      const last = new Date(Date.UTC(y, 2, 0)).getUTCDate();
      return { from: today, to: `${y}-02-${String(last).padStart(2, "0")}` };
    }
    if (promo.rule === "bday") {
      const m = discBdayEl.value.trim().match(/^(\d{1,2})\.(\d{1,2})(?:\.\d{2,4})?$/);
      if (!m) return { from: "", to: "" };
      const dd = String(m[1]).padStart(2, "0");
      const mm = String(m[2]).padStart(2, "0");
      let cand = `${today.slice(0, 4)}-${mm}-${dd}`;
      if (cand < today) cand = `${Number(today.slice(0, 4)) + 1}-${mm}-${dd}`;
      return { from: cand, to: cand };
    }
    return { from: today, to: addDaysLocal(30) };
  };
  const refreshPromoUi = () => {
    const promo = promoList.find((p) => p.id === discPromoEl.value);
    document.getElementById("discBdayWrap").style.display = promo && promo.rule === "bday" ? "block" : "none";
    document.getElementById("discPartnerWrap").style.display = promo && promo.rule === "friend" ? "block" : "none";
    document.getElementById("discConfirmWrap").style.display = promo && promo.rule === "first" ? "block" : "none";
    discTitleEl.value = promo ? promo.title : "";
    discAmountEl.value = promo ? promo.amount : 0;
    document.getElementById("discCondition").value = promo ? promo.condition : "";
    const d = computePromoDates(promo);
    discFromEl.value = d.from;
    discToEl.value = d.to;
    drawDiscountPreview();
  };
  const loadPromos = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/promos`);
      const data = await res.json();
      promoList = (data && data.items) || [];
    } catch (e) {
      promoList = [];
    }
    discPromoEl.innerHTML = promoList.length
      ? '<option value="">— выберите акцию —</option>' + promoList.map((p) => `<option value="${p.id}">${p.title}</option>`).join("")
      : '<option value="">Не удалось загрузить акции — обновите страницу</option>';
    refreshPromoUi();
  };
  discPromoEl.addEventListener("change", refreshPromoUi);
  discBdayEl.addEventListener("input", refreshPromoUi);
  loadPromos();

  ["certCode", "certExpires", "certTitle", "certAmount", "certBuyer", "certPhone", "certRecipient", "certWish"].forEach((id) => {
    document.getElementById(id).addEventListener("input", drawGiftPreview);
  });

  ["discCode", "discValidFrom", "discValidTo", "discCondition", "discTitle", "discAmount", "discRecipient", "discPhone", "discWish"].forEach((id) => {
    document.getElementById(id).addEventListener("input", drawDiscountPreview);
  });

  // Сохранение подарочного сертификата
  document.getElementById("certForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const submitBtn = form.querySelector('button[type="submit"]');
    const data = getGiftFormData();
    if (!/^[A-Z0-9_-]{3,32}$/.test(data.code)) {
      alert("Код сертификата может содержать только латинские буквы, цифры, дефис и _ (от 3 до 32 символов).");
      return;
    }

    const actor = getCurrentActor();
    let record = {
      id: Date.now().toString(36),
      ...data,
      actor,
      issuedBy: actor,
      issued: todayIso(),
      status: "active",
      usedDate: "",
      dirty: true,
    };

    if (submitBtn) submitBtn.disabled = true;
    try {
      let savedInCloud = false;
      if (getAdminKey()) {
        try {
          const res = await apiFetch("/api/certs", { method: "POST", body: JSON.stringify(record) });
          record = { ...res.item, dirty: false };
          state.items = (res.items || [record, ...state.items]).map((it) => ({ ...it, dirty: false }));
          savedInCloud = true;
          updateCloudUi(true, `☁️ Облако (${state.items.length})`);
        } catch (err) {
          if (err.message === "code_exists") {
            alert(`Код ${record.code} уже существует в базе! Нажмите или введите другой код.`);
            return;
          }
          alert("⚠ Не удалось сохранить в облако (" + err.message + "). Запись сохранена локально с пометкой «Локально».");
        }
      }
      if (!savedInCloud) {
        if (state.items.some((x) => String(x.code || "").toUpperCase() === record.code)) {
          alert(`Код ${record.code} уже есть в локальном списке! Укажите другой код.`);
          return;
        }
        state.items.unshift(record);
      }
      saveLocalItems();
      updateCloudUi(state.cloudOk, state.cloudOk ? `☁️ Облако (${state.items.filter((x) => !x.dirty).length})` : undefined);
      renderLedger();

      const canvas = document.getElementById("certCanvas");
      R.drawCertificateCanvas(canvas, record);
      R.downloadCanvasPng(canvas, record.code);

      toastEl.textContent = savedInCloud
        ? `☁️ Сертификат ${record.code} сохранён в общую базу (${actor}) и скачан!`
        : `💾 Сертификат ${record.code} сохранён локально и скачан!`;

      codeEdited = false;
      codeEl.value = R.generateCryptoCode("EP", state.items);
      document.getElementById("certBuyer").value = "";
      document.getElementById("certPhone").value = "";
      document.getElementById("certRecipient").value = "";
      document.getElementById("certNote").value = "";
      drawGiftPreview();
      setTimeout(() => { toastEl.textContent = ""; }, 5000);
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  // Сохранение скидки по датам
  document.getElementById("discForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const submitBtn = form.querySelector('button[type="submit"]');
    const data = getDiscountFormData();
    const promo = promoList.find((p) => p.id === data.promoId);
    if (!promo) { alert("Выберите акцию из списка."); return; }
    if (!data.phone || data.phone.replace(/\D/g, "").length < 10) { alert("Укажите телефон клиента."); return; }
    if (promo.rule === "first" && !data.confirmNew) { alert("Подтвердите, что клиент впервые в салоне (проверьте в YCLIENTS)."); return; }
    if (promo.rule === "friend" && data.note.length < 3) { alert("Укажите, кто кого пригласил."); return; }
    if (promo.rule === "bday" && !data.validFrom) { alert("Укажите дату рождения питомца в формате ДД.ММ."); return; }
    if (!getAdminKey()) { alert("Введите ключ облака: купоны выдаются только через общую базу."); return; }

    const actor = getCurrentActor();
    let record = {
      id: Date.now().toString(36),
      ...data,
      actor,
      issuedBy: actor,
      issued: todayIso(),
      status: "active",
      usedDate: "",
      dirty: true,
    };

    if (submitBtn) submitBtn.disabled = true;
    try {
      let savedInCloud = false;
      if (getAdminKey()) {
        try {
          const res = await apiFetch("/api/certs", { method: "POST", body: JSON.stringify(record) });
          record = { ...res.item, dirty: false };
          state.items = (res.items || [record, ...state.items]).map((it) => ({ ...it, dirty: false }));
          savedInCloud = true;
          updateCloudUi(true, `☁️ Облако (${state.items.length})`);
        } catch (err) {
          if (err.message === "code_exists") {
            alert(`Код ${record.code} уже существует в базе! Обновите страницу.`);
            return;
          }
          if (err.message === "duplicate" && err.data && err.data.item) {
            alert(`⛔ Этому клиенту уже выдан купон ${err.data.item.code}. Повторно не выдаётся.`);
            return;
          }
          alert("⛔ Купон не выдан: " + (err.userMessage || err.message));
          return;
        }
      }
      if (!savedInCloud) return;
      saveLocalItems();
      updateCloudUi(state.cloudOk, state.cloudOk ? `☁️ Облако (${state.items.filter((x) => !x.dirty).length})` : undefined);
      renderLedger();

      const canvas = document.getElementById("discCanvas");
      R.drawDiscountCanvas(canvas, record);
      R.downloadCanvasPng(canvas, record.code);

      discToastEl.textContent = savedInCloud
        ? `☁️ Купон ${record.code} сохранён в общую базу (${actor}) и скачан!`
        : `💾 Купон ${record.code} сохранён локально и скачан!`;

      discCodeEdited = false;
      discCodeEl.value = R.generateCryptoCode("SK", state.items);
      document.getElementById("discRecipient").value = "";
      document.getElementById("discPhone").value = "";
      document.getElementById("discNote").value = "";
      document.getElementById("discBday").value = "";
      document.getElementById("discConfirmNew").checked = false;
      refreshPromoUi();
      setTimeout(() => { discToastEl.textContent = ""; }, 5000);
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  document.getElementById("downloadPreviewOnly").addEventListener("click", () => {
    const data = getGiftFormData();
    drawGiftPreview();
    R.downloadCanvasPng(document.getElementById("certCanvas"), data.code);
  });

  document.getElementById("downloadDiscPreviewOnly").addEventListener("click", () => {
    const data = getDiscountFormData();
    drawDiscountPreview();
    R.downloadCanvasPng(document.getElementById("discCanvas"), data.code);
  });

  document.getElementById("copyGiftSyncBtn").addEventListener("click", () => {
    const rec = { ...getGiftFormData(), issued: todayIso(), status: "active" };
    copyText(buildSyncCommand(rec), toastEl, "✓ Команда /sync_add скопирована!");
  });


  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderLedger();
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderLedger();
  });

  document.querySelectorAll(".view-toggle .pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".view-toggle .pill-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.viewMode = btn.dataset.mode || "cards";
      renderLedger();
    });
  });

  document.querySelectorAll("#typeFilters .pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#typeFilters .pill-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.filterType = btn.dataset.type;
      renderLedger();
    });
  });

  document.querySelectorAll("#statusFilters .pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#statusFilters .pill-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.filterStatus = btn.dataset.status;
      renderLedger();
    });
  });

  // Модалка погашения
  const redeemModal = document.getElementById("redeemModal");
  const redeemDesc = document.getElementById("redeemModalDesc");
  const redeemActorInp = document.getElementById("redeemActorInput");
  const redeemNoteInp = document.getElementById("redeemNoteInput");
  const redeemConfirmBtn = document.getElementById("redeemConfirmBtn");

  const openRedeemModal = (item) => {
    state.redeemCode = item.code;
    redeemDesc.innerHTML = `Код: <strong class="text-gold">${escHtml(item.code)}</strong> • <strong>${escHtml(item.title)}</strong>${item.recipient ? `<br>Для: ${escHtml(item.recipient)}` : ""}`;
    redeemActorInp.value = getCurrentActor();
    redeemNoteInp.value = "";
    redeemModal.style.display = "flex";
    redeemNoteInp.focus();
  };

  document.getElementById("redeemCancelBtn").addEventListener("click", () => {
    redeemModal.style.display = "none";
    state.redeemCode = null;
  });

  redeemConfirmBtn.addEventListener("click", async () => {
    const code = state.redeemCode;
    if (!code) return;
    const item = state.items.find((x) => String(x.code).toUpperCase() === String(code).toUpperCase());
    if (!item) return;

    const actor = redeemActorInp.value.trim() || getCurrentActor();
    const note = redeemNoteInp.value.trim();
    redeemConfirmBtn.disabled = true;
    try {
      if (getAdminKey() && !item.dirty) {
        const res = await apiFetch("/api/certs/status", {
          method: "POST",
          body: JSON.stringify({ code: item.code, status: "used", actor, note }),
        });
        if (res.items) state.items = res.items.map((it) => ({ ...it, dirty: false }));
      } else {
        item.status = "used";
        item.usedDate = todayIso();
        item.usedBy = actor;
        if (note) item.note = note;
      }
      saveLocalItems();
      renderLedger();
      redeemModal.style.display = "none";
      state.redeemCode = null;
    } catch (err) {
      alert("Ошибка синхронизации с облаком: " + err.message);
    } finally {
      redeemConfirmBtn.disabled = false;
    }
  });

  // Модалка истории
  const historyModal = document.getElementById("historyModal");
  const historyTitle = document.getElementById("historyModalTitle");
  const historyBody = document.getElementById("historyModalBody");
  document.getElementById("historyCloseBtn").addEventListener("click", () => {
    historyModal.style.display = "none";
  });

  const openHistoryModal = (item) => {
    historyTitle.textContent = `История операций — ${item.code}`;
    const hist = Array.isArray(item.history) ? item.history : [];
    if (!hist.length) {
      historyBody.innerHTML = `
        <div class="history-item">
          <strong>✨ Выдан:</strong> ${escHtml(item.issuedAt || R.formatRuDate(item.issued))} • ${escHtml(item.issuedBy || "—")}
        </div>
        ${item.status === "used" ? `<div class="history-item"><strong>✅ Погашен:</strong> ${escHtml(item.usedAt || R.formatRuDate(item.usedDate))} • ${escHtml(item.usedBy || "Администратор")}</div>` : ""}
      `;
    } else {
      const actLabel = {
        issued: "✨ Выдан",
        used: "✅ Погашен",
        reactivated: "↩ Возвращён в активные",
        updated: "✏️ Обновлён",
      };
      historyBody.innerHTML = hist.map((h) => `
        <div class="history-item">
          <strong>${actLabel[h.action] || escHtml(h.action)}</strong> — ${escHtml(h.at || "")}<br>
          Сотрудник: <strong>${escHtml(h.by || "—")}</strong> (${h.source === "bot" ? "Telegram-бот" : "Веб-кабинет"})
          ${h.note ? `<br><i>${escHtml(h.note)}</i>` : ""}
        </div>
      `).join("");
    }
    historyModal.style.display = "flex";
  };

  // Действия в журнале
  document.getElementById("ledgerList").addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const code = btn.dataset.code;
    const item = state.items.find((x) => String(x.code).toUpperCase() === String(code).toUpperCase());
    if (!item) return;

    const act = btn.dataset.action;
    if (act === "use") {
      openRedeemModal(item);
    } else if (act === "activate") {
      if (!confirm(`Вернуть ${item.code} обратно в активные?`)) return;
      const actor = getCurrentActor();
      if (getAdminKey() && !item.dirty) {
        try {
          const res = await apiFetch("/api/certs/status", {
            method: "POST",
            body: JSON.stringify({ code: item.code, status: "active", actor }),
          });
          if (res.items) state.items = res.items.map((it) => ({ ...it, dirty: false }));
        } catch (err) {
          alert("Ошибка синхронизации с облаком: " + err.message);
          return;
        }
      } else {
        item.status = "active";
        item.usedDate = "";
        item.usedBy = "";
        item.usedAt = "";
      }
      saveLocalItems();
      renderLedger();
    } else if (act === "delete") {
      if (confirm(`Удалить ${item.code} из общей базы?`)) {
        if (getAdminKey() && !item.dirty) {
          try {
            const res = await apiFetch(`/api/certs?code=${encodeURIComponent(item.code)}&actor=${encodeURIComponent(getCurrentActor())}`, { method: "DELETE" });
            if (res.items) state.items = res.items.map((it) => ({ ...it, dirty: false }));
            else state.items = state.items.filter((x) => String(x.code).toUpperCase() !== String(item.code).toUpperCase());
          } catch (err) {
            alert("Ошибка удаления в облаке: " + err.message);
            return;
          }
        } else {
          state.items = state.items.filter((x) => String(x.code).toUpperCase() !== String(item.code).toUpperCase());
        }
        saveLocalItems();
        updateCloudUi(state.cloudOk, state.cloudOk ? `☁️ Облако (${state.items.filter((x) => !x.dirty).length})` : undefined);
        renderLedger();
      }
    } else if (act === "png") {
      const tmpCanvas = document.createElement("canvas");
      tmpCanvas.width = 1600;
      tmpCanvas.height = 960;
      R.renderRecordCanvas(tmpCanvas, item);
      R.downloadCanvasPng(tmpCanvas, item.code);
    } else if (act === "client_msg") {
      await copyText(buildClientMessage(item), null, `Готовый текст со ссылкой для клиента по коду ${item.code} скопирован!`);
    } else if (act === "history") {
      openHistoryModal(item);
    }
  });

  // Экспорт CSV (с защитой от формульных инъекций)
  const csvSafe = (val) => {
    let s = String(val == null ? "" : val);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return `"${s.replace(/"/g, '""')}"`;
  };

  document.getElementById("exportCsvBtn").addEventListener("click", () => {
    const headers = [
      "Тип", "Номер", "Дата выдачи", "Действует с", "Действует до",
      "Номинал / Скидка", "Сумма (₽)", "Условие", "Покупатель", "Телефон",
      "Получатель / Питомец", "Способ оплаты", "Кто выдал", "Дата/время выдачи",
      "Статус", "Кто погасил", "Дата/время погашения", "Заметка"
    ];
    const rows = state.items.map((it) => [
      (it.type || "gift") === "discount" ? "Скидка по датам" : "Подарочный",
      it.code,
      R.formatRuDate(it.issued),
      R.formatRuDate(it.validFrom || it.issued),
      R.formatRuDate(it.expires || it.validTo),
      it.title,
      it.amount,
      it.condition || "",
      it.buyer || "",
      it.phone || "",
      it.recipient || "",
      it.paymentMethod || "",
      it.issuedBy || "",
      it.issuedAt || "",
      it.status === "used" ? "Использован" : "Активен",
      it.usedBy || "",
      it.usedAt || R.formatRuDate(it.usedDate),
      it.note || "",
    ].map(csvSafe).join(";"));
    const csv = "\uFEFF" + headers.map(csvSafe).join(";") + "\n" + rows.join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Сертификаты_и_скидки_Элвис_Пёсли_${todayIso()}.csv`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 1500);
  });

  // Экспорт JSON
  document.getElementById("exportJsonBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state.items, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `certificates_${todayIso()}.json`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 1500);
  });

  // Импорт JSON
  const importJsonBtn = document.getElementById("importJsonBtn");
  if (importJsonBtn) {
    importJsonBtn.addEventListener("click", () => {
      document.getElementById("importJsonInput").click();
    });
  }

  document.getElementById("importJsonInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const imported = JSON.parse(reader.result);
        const list = Array.isArray(imported) ? imported : (Array.isArray(imported.items) ? imported.items : null);
        if (list) {
          const normalized = list
            .filter((it) => it && typeof it === "object" && it.code)
            .map((it) => ({ type: it.type || "gift", ...it, dirty: true }));
          state.items = normalized;
          saveLocalItems();
          if (getAdminKey()) {
            try {
              const res = await apiFetch("/api/certs/bulk", { method: "POST", body: JSON.stringify({ items: normalized }) });
              if (res.items) state.items = res.items.map((it) => ({ ...it, dirty: false }));
              saveLocalItems();
              updateCloudUi(true, `☁️ Облако (${state.items.length})`);
            } catch (_) {}
          }
          renderLedger();
          alert(`Загружено записей: ${state.items.length}`);
        } else {
          alert("Файл не похож на базу сертификатов.");
        }
      } catch (_) {
        alert("Не удалось прочитать JSON-файл.");
      }
    };
    reader.readAsText(file, "utf-8");
  });
});
