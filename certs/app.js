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

const todayIso = () => new Date().toISOString().slice(0, 10);

const addDaysIso = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};

const defaultExpiryDate = () => {
  const d = new Date();
  d.setMonth(d.getMonth() + 6);
  return d.toISOString().slice(0, 10);
};

const formatMoney = (val) => {
  const num = Number(val) || 0;
  return `${num.toLocaleString("ru-RU")} ₽`;
};

const getAdminKey = () => (localStorage.getItem(ADMIN_KEY_STORAGE) || "").trim();
const setAdminKey = (k) => localStorage.setItem(ADMIN_KEY_STORAGE, String(k || "").trim());

const loadLocalItems = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map((it) => ({ type: it.type || "gift", ...it })) : [];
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
  if (badge) {
    badge.className = `cloud-badge ${ok ? "cloud-badge--ok" : "cloud-badge--off"}`;
    badge.textContent = msg || (ok ? "☁️ Облако подключено" : "🔒 Введите ключ");
  }
  if (setupBar) {
    setupBar.style.display = ok ? "none" : "block";
  }
  if (uploadBtn) {
    const hasLocal = loadLocalItems().length > 0;
    uploadBtn.style.display = ok && hasLocal ? "inline-flex" : "none";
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
    updateCloudUi(false, "🔒 Неверный ключ");
    throw new Error("unauthorized");
  }
  if (!res.ok || !data.ok) {
    throw new Error(data.error || "api_error");
  }
  return data;
}

async function syncFromCloud(silent = false) {
  const key = getAdminKey();
  if (!key) {
    state.items = loadLocalItems();
    updateCloudUi(false, "🔒 Введите ключ");
    renderLedger();
    return false;
  }
  try {
    const data = await apiFetch("/api/certs", { method: "GET" });
    state.items = Array.isArray(data.items) ? data.items.map((it) => ({ type: it.type || "gift", ...it })) : [];
    saveLocalItems();
    updateCloudUi(true, `☁️ Облако (${state.items.length})`);
    renderLedger();
    return true;
  } catch (err) {
    state.items = loadLocalItems();
    if (err.message !== "unauthorized") {
      updateCloudUi(false, "⚠ Нет связи с облаком");
    }
    renderLedger();
    if (!silent && err.message === "unauthorized") {
      alert("Неверный ключ администратора. Нажмите «🔑 Ключ» и введите правильный ключ.");
    }
    return false;
  }
}

const getGiftFormData = () => ({
  type: "gift",
  code: document.getElementById("certCode").value.trim(),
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
  code: document.getElementById("discCode").value.trim(),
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
    if (isDisc) {
      if (it.status !== "used") activeDiscCount += 1;
    } else {
      if (it.status === "used") usedGiftSum += Number(it.amount) || 0;
      else activeGiftSum += Number(it.amount) || 0;
    }
  });

  countBadge.textContent = String(state.items.length);
  statTotalCount.textContent = String(state.items.length);
  statActiveSum.textContent = formatMoney(activeGiftSum);
  statUsedSum.textContent = `${formatMoney(usedGiftSum)} / ${activeDiscCount} шт.`;

  const q = state.search.toLowerCase();
  const filtered = state.items.filter((it) => {
    const kind = it.type || "gift";
    const matchType = state.filterType === "all" || kind === state.filterType;
    const matchStatus = state.filterStatus === "all" || it.status === state.filterStatus;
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
    const isUsed = it.status === "used";
    const isDisc = (it.type || "gift") === "discount";

    const dateLine = isDisc
      ? `Период: <strong>с ${R.formatRuDate(it.validFrom)} по ${R.formatRuDate(it.expires || it.validTo)}</strong>${it.condition ? ` • ${it.condition}` : ""}`
      : `Выдан: ${R.formatRuDate(it.issued)} • Действует до: ${R.formatRuDate(it.expires)}`;

    card.innerHTML = `
      <div class="ledger-main">
        <div class="ledger-top">
          <span class="ledger-code">${it.code}</span>
          <span class="badge ${isDisc ? "badge--disc" : "badge--gift"}">${isDisc ? "Скидка по датам" : "Подарочный"}</span>
          <span class="badge ${isUsed ? "badge--used" : "badge--active"}">${isUsed ? "Использован" : "Активен"}</span>
          <strong class="text-gold">${it.title}</strong>
        </div>
        <div class="ledger-meta">
          ${isDisc ? "" : `Купил: <strong>${it.buyer || "—"}</strong> ${it.phone ? `(${it.phone})` : ""} • `}
          ${it.recipient ? `Для: <strong>${it.recipient}</strong>` : "Без имени получателя"}
          ${isDisc && it.phone ? ` (${it.phone})` : ""}<br>
          ${dateLine}
          ${isUsed && it.usedDate ? ` • Погашен: ${R.formatRuDate(it.usedDate)}` : ""}
        </div>
      </div>
      <div class="ledger-actions">
        ${isUsed
          ? `<button type="button" class="btn-outline btn-sm" data-action="activate" data-code="${it.code}">Вернуть в активные</button>`
          : `<button type="button" class="btn-ok" data-action="use" data-code="${it.code}">✓ Погасить</button>`}
        <button type="button" class="btn-outline btn-sm" data-action="png" data-code="${it.code}">⬇ PNG</button>
        <button type="button" class="btn-outline btn-sm" data-action="link" data-code="${it.code}">🔗 Ссылка</button>
        <button type="button" class="btn-del" data-action="delete" data-code="${it.code}">Удалить</button>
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
  codeEl.value = R.generateCryptoCode("EP", state.items);
  discCodeEl.value = R.generateCryptoCode("SK", state.items);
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
      codeEl.value = R.generateCryptoCode("EP", state.items);
      discCodeEl.value = R.generateCryptoCode("SK", state.items);
      drawGiftPreview();
      drawDiscountPreview();
    }
  });

  document.getElementById("cloudKeyBtn").addEventListener("click", async () => {
    const val = prompt("Введите секретный ключ администратора для синхронизации с облаком:", "");
    if (val === null) return;
    setAdminKey(val.trim());
    await syncFromCloud(false);
  });

  document.getElementById("cloudRefreshBtn").addEventListener("click", async () => {
    await syncFromCloud(false);
  });

  document.getElementById("cloudUploadLocalBtn").addEventListener("click", async () => {
    const local = loadLocalItems();
    if (!local.length) return;
    try {
      const data = await apiFetch("/api/certs/bulk", {
        method: "POST",
        body: JSON.stringify({ items: local }),
      });
      state.items = data.items || state.items;
      saveLocalItems();
      updateCloudUi(true, `☁️ Облако (${state.items.length})`);
      renderLedger();
      alert(`Выгружено новых записей в облако: ${data.added}`);
    } catch (err) {
      alert("Не удалось выгрузить в облако: " + err.message);
    }
  });

  // Переключение вкладок
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".nav-tab").forEach((t) => t.classList.remove("is-active"));
      document.querySelectorAll(".view").forEach((v) => v.classList.remove("is-active"));
      tab.classList.add("is-active");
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

  ["certCode", "certExpires", "certTitle", "certAmount", "certBuyer", "certPhone", "certRecipient", "certWish"].forEach((id) => {
    document.getElementById(id).addEventListener("input", drawGiftPreview);
  });

  ["discCode", "discValidFrom", "discValidTo", "discCondition", "discTitle", "discAmount", "discRecipient", "discPhone", "discWish"].forEach((id) => {
    document.getElementById(id).addEventListener("input", drawDiscountPreview);
  });

  // Сохранение подарочного сертификата
  document.getElementById("certForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = getGiftFormData();
    const record = {
      id: Date.now().toString(36),
      ...data,
      issued: todayIso(),
      status: "active",
      usedDate: "",
    };

    let savedInCloud = false;
    if (getAdminKey()) {
      try {
        const res = await apiFetch("/api/certs", { method: "POST", body: JSON.stringify(record) });
        state.items = res.items || [res.item, ...state.items];
        savedInCloud = true;
        updateCloudUi(true, `☁️ Облако (${state.items.length})`);
      } catch (_) {}
    }
    if (!savedInCloud) {
      state.items.unshift(record);
    }
    saveLocalItems();
    renderLedger();

    const canvas = document.getElementById("certCanvas");
    R.drawCertificateCanvas(canvas, record);
    R.downloadCanvasPng(canvas, record.code);

    toastEl.textContent = savedInCloud
      ? `☁️ Сертификат ${record.code} сохранён в облако и скачан!`
      : `💾 Сертификат ${record.code} сохранён локально и скачан (ключ облака не задан).`;

    codeEl.value = R.generateCryptoCode("EP", state.items);
    document.getElementById("certBuyer").value = "";
    document.getElementById("certPhone").value = "";
    document.getElementById("certRecipient").value = "";
    drawGiftPreview();
    setTimeout(() => { toastEl.textContent = ""; }, 5000);
  });

  // Сохранение скидки по датам
  document.getElementById("discForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = getDiscountFormData();
    const record = {
      id: Date.now().toString(36),
      ...data,
      issued: todayIso(),
      status: "active",
      usedDate: "",
    };

    let savedInCloud = false;
    if (getAdminKey()) {
      try {
        const res = await apiFetch("/api/certs", { method: "POST", body: JSON.stringify(record) });
        state.items = res.items || [res.item, ...state.items];
        savedInCloud = true;
        updateCloudUi(true, `☁️ Облако (${state.items.length})`);
      } catch (_) {}
    }
    if (!savedInCloud) {
      state.items.unshift(record);
    }
    saveLocalItems();
    renderLedger();

    const canvas = document.getElementById("discCanvas");
    R.drawDiscountCanvas(canvas, record);
    R.downloadCanvasPng(canvas, record.code);

    discToastEl.textContent = savedInCloud
      ? `☁️ Купон ${record.code} сохранён в облако и скачан!`
      : `💾 Купон ${record.code} сохранён локально и скачан (ключ облака не задан).`;

    discCodeEl.value = R.generateCryptoCode("SK", state.items);
    document.getElementById("discRecipient").value = "";
    document.getElementById("discPhone").value = "";
    drawDiscountPreview();
    setTimeout(() => { discToastEl.textContent = ""; }, 5000);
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
      item.status = nextStatus;
      item.usedDate = nextStatus === "used" ? todayIso() : "";
      if (getAdminKey()) {
        try {
          const res = await apiFetch("/api/certs/status", {
            method: "POST",
            body: JSON.stringify({ code: item.code, status: nextStatus }),
          });
          if (res.items) state.items = res.items;
        } catch (err) {
          alert("Ошибка синхронизации статуса с облаком: " + err.message);
        }
      }
      saveLocalItems();
      renderLedger();
    } else if (act === "delete") {
      if (confirm(`Удалить ${item.code} из базы?`)) {
        state.items = state.items.filter((x) => String(x.code).toUpperCase() !== String(item.code).toUpperCase());
        if (getAdminKey()) {
          try {
            const res = await apiFetch(`/api/certs?code=${encodeURIComponent(item.code)}`, { method: "DELETE" });
            if (res.items) state.items = res.items;
          } catch (err) {
            alert("Ошибка удаления в облаке: " + err.message);
          }
        }
        saveLocalItems();
        updateCloudUi(state.cloudOk, state.cloudOk ? `☁️ Облако (${state.items.length})` : undefined);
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

  // Экспорт CSV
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
    ].map((v) => `"${String(v || "").replace(/"/g, '""')}"`).join(";"));
    const csv = "\uFEFF" + headers.join(";") + "\n" + rows.join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `Сертификаты_и_скидки_Элвис_Пёсли_${todayIso()}.csv`;
    a.click();
  });

  // Экспорт JSON
  document.getElementById("exportJsonBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state.items, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `certificates_${todayIso()}.json`;
    a.click();
  });

  // Импорт JSON
  document.getElementById("importJsonInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const imported = JSON.parse(reader.result);
        const list = Array.isArray(imported) ? imported : (Array.isArray(imported.items) ? imported.items : null);
        if (list) {
          state.items = list.map((it) => ({ type: it.type || "gift", ...it }));
          saveLocalItems();
          if (getAdminKey()) {
            try {
              const res = await apiFetch("/api/certs/bulk", { method: "POST", body: JSON.stringify({ items: state.items }) });
              if (res.items) state.items = res.items;
              saveLocalItems();
            } catch (_) {}
          }
          renderLedger();
          codeEl.value = R.generateCryptoCode("EP", state.items);
          discCodeEl.value = R.generateCryptoCode("SK", state.items);
          alert(`Загружено записей: ${list.length}`);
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
