// Сквозное отслеживание целей Яндекс Метрики на всех SEO-страницах «Элвис Пёсли»
(function () {
  function reachGoal(name) {
    if (typeof window.ym === "function") {
      try {
        window.ym(114951646, "reachGoal", name);
      } catch (_) {}
    }
  }

  document.addEventListener("click", function (e) {
    const link = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!link) return;
    const href = String(link.getAttribute("href") || "").toLowerCase();
    if (href.includes("yclients.ru")) reachGoal("click_yclients");
    else if (href.includes("t.me/elvispesley_bot")) reachGoal("click_bot_calc");
    else if (href.includes("t.me/elvispesleygrooming")) reachGoal("click_telegram");
    else if (href.includes("wa.me/")) reachGoal("click_whatsapp");
    else if (href.startsWith("tel:")) reachGoal("click_phone");
    else if (href.includes("yandex.ru/maps")) reachGoal("click_review_yandex");
  });
})();
