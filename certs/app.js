// Приложение учёта и выпуска подарочных сертификатов и скидок «Элвис Пёсли» (облако + локальный кэш)
const STORAGE_KEY = "elvis_pesley_certificates_v1";
const ADMIN_KEY_STORAGE = "elvis_admin_key";
const API_BASE = "https://elvispesley-bot.dimasik10111998.workers.dev";

const R = window.ElvisCardRenderer;

const state = {
  items: [],
  filterType: "all",
  filterStatus: "all",
  search: "",
  cloudOk: false,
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

const getAdminKey = () => (localStorage.getItem(ADMIN_KEY_STORAGE) || "").trim();
const setAdminKey = (k) => {
  const clean = String(k || "").trim();
  if (clean) localStorage.setItem(ADMIN_KEY_STORAGE, clean);
  else localStorage.removeItem(ADMIN_KEY_STORAGE);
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
  if (badge) {
    badge.className = `cloud-badge ${ok ? "cloud-badge--ok" : "cloud-badge--off"}`;
    badge.textContent = msg || (ok ? "☁️ Облако подключено" : "🔒 Введите ключ");
  }
  if (setupBar) {
    setupBar.style.display = ok ? "none" : "block";
  }
  if (logoutBtn) {
    logoutBtn.style.display = ok ? "inline-flex" : "none";
  }
  if (uploadBtn) {
    const hasDirty = state.items.some((x) => x.dirty);
    uploadBtn.style.display = ok && hasDirty ? "inline-flex" : "none";
  }
};

async function apiFetch(path, options = {}) {
  const key = getAdminKey();
  if (!key) throw new Error("no_key");
  const headers = {
    "Content-Type": "application/json",
    "X-Admin-Key": key,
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
    throw new Error(data.error || `HTTP ${res.status}`);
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
    const cloudItems = Array.isArray(data.items)
      ? data.items.map((it) => ({ type: it.type || "gift", ...it, dirty: false }))
      : [];
    const cloudCodes = new Set(cloudItems.map((it) => String(it.code || "").toUpperCase()));
    const unsyncedLocal = localBefore.filter(
      (it) => it.code && !cloudCodes.has(String(it.code).toUpperCase())
    ).map((it) => ({ ...it, dirty: true }));

    state.items = [...unsyncedLocal, ...cloudItems];
    saveLocalItems();
    updateCloudUi(true, `☁️ Облако (${cloudItems.length})`);
    renderLedger();
    return true;
  } catch (err) {
    state.items = localBefore;
    if (err.message !== "unauthorized") {
      updateCloudUi(false, "⚠ Нет связи с облаком");
    }
    renderLedger();
    if (!silent && err.message === "unauthorized") {
      alert("Неверный ключ администратора. Введите правильный ключ в панели выше.");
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
});

const getDiscountFormData = () => ({
  type: "discount",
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

const renderLedger = () => {
  const countBadge = document.getElementById("countBadge");
  const statTotalCount = document.getElementById("statTotalCount");
  const statActiveSum = document.getElementById("statActiveSum");
  const statUsedSum = document.getElementById("statUsedSum");
  const list = document.getElementById("ledgerList");

  let activeGiftSum = 0;
  let usedGiftSum = 0;
  let activeDiscCount = 0;

  state.items.forEach((it) => {
    const isDisc = (it.type || "gift") === "discount";
    const eff = R ? R.getCertEffectiveStatus(it) : (it.status === "used" ? "used" : "active");
    if (isDisc) {
      if (eff === "active") activeDiscCount += 1;
    } else {
      if (eff === "used") usedGiftSum += Number(it.amount) || 0;
      else if (eff === "active") activeGiftSum += Number(it.amount) || 0;
    }
  });

  countBadge.textContent = String(state.items.length);
  statTotalCount.textContent = String(state.items.length);
  statActiveSum.textContent = formatMoney(activeGiftSum);
  statUsedSum.textContent = `${formatMoney(usedGiftSum)} / ${activeDiscCount} шт.`;

  const q = state.search.toLowerCase();
  const filtered = state.items.filter((it) => {
    const kind = it.type || "gift";
    const eff = R ? R.getCertEffectiveStatus(it) : (it.status === "used" ? "used" : "active");
    const matchType = state.filterType === "all" || kind === state.filterType;
    const matchStatus =
      state.filterStatus === "all" ||
      (state.filterStatus === "active" && eff === "active") ||
      (state.filterStatus === "used" && eff !== "active");
    const hay = `${it.code} ${it.buyer} ${it.phone} ${it.recipient} ${it.title} ${it.condition || ""}`.toLowerCase();
    return matchType && matchStatus && (!q || hay.includes(q));
  });

  if (!filtered.length) {
    list.innerHTML = `<div class="card" style="text-align:center;color:#b2a3c7;">Записей пока нет. Выдайте подарочный сертификат или скидку по датам на первых двух вкладках.</div>`;
    return;
  }

  list.innerHTML = "";
  filtered.forEach((it) => {
    const card = document.createElement("div");
    card.className = "card ledger-item";
    const eff = R ? R.getCertEffectiveStatus(it) : (it.status === "used" ? "used" : "active");
    const isUsed = eff === "used";
    const isDisc = (it.type || "gift") === "discount";

    let statusBadge = `<span class="badge badge--active">Активен</span>`;
    if (eff === "used") statusBadge = `<span class="badge badge--used">Использован</span>`;
    else if (eff === "expired") statusBadge = `<span class="badge badge--used">⌛ Срок истёк</span>`;
    else if (eff === "scheduled") statusBadge = `<span class="badge badge--used">⏳ С ${escHtml(R.formatRuDate(it.validFrom))}</span>`;

    const dirtyBadge = it.dirty ? `<span class="badge badge--used">Локально</span>` : "";

    const dateLine = isDisc
      ? `Период: <strong>с ${escHtml(R.formatRuDate(it.validFrom))} по ${escHtml(R.formatRuDate(it.expires || it.validTo))}</strong>${it.condition ? ` • ${escHtml(it.condition)}` : ""}`
      : `Выдан: ${escHtml(R.formatRuDate(it.issued))} • Действует до: ${escHtml(R.formatRuDate(it.expires))}`;

    const safeCodeAttr = escHtml(it.code);

    card.innerHTML = `
      <div class="ledger-main">
        <div class="ledger-top">
          <span class="ledger-code">${escHtml(it.code)}</span>
          <span class="badge ${isDisc ? "badge--disc" : "badge--gift"}">${isDisc ? "Скидка по датам" : "Подарочный"}</span>
          ${statusBadge}
          ${dirtyBadge}
          <strong class="text-gold">${escHtml(it.title)}</strong>
        </div>
        <div class="ledger-meta">
          ${isDisc ? "" : `Купил: <strong>${escHtml(it.buyer || "—")}</strong> ${it.phone ? `(${escHtml(it.phone)})` : ""} • `}
          ${it.recipient ? `Для: <strong>${escHtml(it.recipient)}</strong>` : "Без имени получателя"}
          ${isDisc && it.phone ? ` (${escHtml(it.phone)})` : ""}<br>
          ${dateLine}
          ${isUsed && it.usedDate ? ` • Погашен: ${escHtml(R.formatRuDate(it.usedDate))}` : ""}
        </div>
      </div>
      <div class="ledger-actions">
        ${isUsed
          ? `<button type="button" class="btn-outline btn-sm" data-action="activate" data-code="${safeCodeAttr}">Вернуть в активные</button>`
          : `<button type="button" class="btn-ok" data-action="use" data-code="${safeCodeAttr}">✓ Погасить</button>`}
        <button type="button" class="btn-outline btn-sm" data-action="png" data-code="${safeCodeAttr}">⬇ PNG</button>
        <button type="button" class="btn-outline btn-sm" data-action="link" data-code="${safeCodeAttr}">🔗 Ссылка</button>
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
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".nav-tab").forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".view").forEach((v) => v.classList.remove("is-active"));
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      document.getElementById(tab.dataset.view).classList.add("is-active");
    });
  });

  // Быстрые номиналы / скидки
  document.querySelectorAll(".preset-btn").forEach((btn) => {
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
  discTitleEl.addEventListener("input", () => {
    document.querySelectorAll('.preset-btn[data-target="disc"]').forEach((b) => b.classList.remove("is-active"));
  });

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

    let record = {
      id: Date.now().toString(36),
      ...data,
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
        ? `☁️ Сертификат ${record.code} сохранён в облако и скачан!`
        : `💾 Сертификат ${record.code} сохранён локально и скачан!`;

      codeEdited = false;
      codeEl.value = R.generateCryptoCode("EP", state.items);
      document.getElementById("certBuyer").value = "";
      document.getElementById("certPhone").value = "";
      document.getElementById("certRecipient").value = "";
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
    if (!/^[A-Z0-9_-]{3,32}$/.test(data.code)) {
      alert("Код купона может содержать только латинские буквы, цифры, дефис и _ (от 3 до 32 символов).");
      return;
    }
    if (data.validFrom && data.validTo && data.validTo < data.validFrom) {
      alert("Дата окончания действия не может быть раньше даты начала!");
      return;
    }

    let record = {
      id: Date.now().toString(36),
      ...data,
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
            alert(`Код ${record.code} уже существует в базе! Укажите другой код.`);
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

      const canvas = document.getElementById("discCanvas");
      R.drawDiscountCanvas(canvas, record);
      R.downloadCanvasPng(canvas, record.code);

      discToastEl.textContent = savedInCloud
        ? `☁️ Купон ${record.code} сохранён в облако и скачан!`
        : `💾 Купон ${record.code} сохранён локально и скачан!`;

      discCodeEdited = false;
      discCodeEl.value = R.generateCryptoCode("SK", state.items);
      document.getElementById("discRecipient").value = "";
      document.getElementById("discPhone").value = "";
      drawDiscountPreview();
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

  document.getElementById("copyDiscSyncBtn").addEventListener("click", () => {
    const rec = { ...getDiscountFormData(), issued: todayIso(), status: "active" };
    copyText(buildSyncCommand(rec), discToastEl, "✓ Команда /sync_add скопирована!");
  });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderLedger();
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

  // Действия в журнале
  document.getElementById("ledgerList").addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const code = btn.dataset.code;
    const item = state.items.find((x) => String(x.code).toUpperCase() === String(code).toUpperCase());
    if (!item) return;

    const act = btn.dataset.action;
    if (act === "use" || act === "activate") {
      const nextStatus = act === "use" ? "used" : "active";
      if (getAdminKey() && !item.dirty) {
        try {
          const res = await apiFetch("/api/certs/status", {
            method: "POST",
            body: JSON.stringify({ code: item.code, status: nextStatus }),
          });
          if (res.items) state.items = res.items.map((it) => ({ ...it, dirty: false }));
          else {
            item.status = nextStatus;
            item.usedDate = nextStatus === "used" ? todayIso() : "";
          }
        } catch (err) {
          alert("Ошибка синхронизации статуса с облаком: " + err.message);
          return;
        }
      } else {
        item.status = nextStatus;
        item.usedDate = nextStatus === "used" ? todayIso() : "";
      }
      saveLocalItems();
      renderLedger();
    } else if (act === "delete") {
      if (confirm(`Удалить ${item.code} из базы?`)) {
        if (getAdminKey() && !item.dirty) {
          try {
            const res = await apiFetch(`/api/certs?code=${encodeURIComponent(item.code)}`, { method: "DELETE" });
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
    } else if (act === "link") {
      const url = `https://elvispesley.ru/card/?code=${encodeURIComponent(item.code)}`;
      copyText(url, null, `Ссылка на сертификат ${item.code} скопирована!\n${url}`);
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
      "Получатель / Питомец", "Статус", "Дата погашения"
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
      it.status === "used" ? "Использован" : "Активен",
      R.formatRuDate(it.usedDate),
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
            } catch (err) {
              alert("Импортировано локально, но не удалось выгрузить в облако: " + err.message);
            }
          }
          renderLedger();
          if (!codeEdited) codeEl.value = R.generateCryptoCode("EP", state.items);
          if (!discCodeEdited) discCodeEl.value = R.generateCryptoCode("SK", state.items);
          alert(`Загружено записей: ${normalized.length}`);
        } else {
          alert("Неверный формат JSON.");
        }
      } catch (_) {
        alert("Не удалось прочитать файл базы (.JSON).");
      }
    };
    reader.readAsText(file, "utf-8");
  });
});
