(function() {
  var s = document.createElement("script");
  s.src = "https://telegram.org" + "/js/telegram-web-app.js";
  document.head.appendChild(s);
})();

const $ = (id) => document.getElementById(id);

function s3Pages(folder, count, ext, prefix) {
  const arr = [], p = prefix || "";
  for (let i = 1; i <= count; i++) {
    arr.push(S3_BASE + folder + p + (i < 10 ? "0" + i : i) + "." + (ext || "png"));
  }
  return arr;
}

const chapterMap = {};
APP_DATA.titles.forEach((t) => {
  t.chapters.forEach((ch, idx) => {
    Object.assign(ch, { titleObj: t, index: idx, prevChapter: t.chapters[idx - 1] || null, nextChapter: t.chapters[idx + 1] || null });
    chapterMap[ch.id] = ch;
  });
});

let currentUserName = "Читатель", isVip = localStorage.getItem("sekdz_vip") === "1";
const updateVipUI = () => { $("userStatus").textContent = isVip ? "Статус: Premium активен ✦" : "Статус: Базовый доступ"; };
updateVipUI();

$("brandLogo").src = APP_DATA.logo;
$("brandSub").textContent = APP_DATA.teamName;

let currentBanner = 0;
function renderBanner(idx) {
  currentBanner = idx;
  const t = APP_DATA.titles[idx];
  $("heroImg").src = t.banner || t.cover;
  $("heroTitle").textContent = t.title;
  $("heroBanner").onclick = () => openTitle(t.id);
  $("heroDots").innerHTML = "";
  APP_DATA.titles.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = "dot" + (i === idx ? " active" : "");
    dot.onclick = (e) => { e.stopPropagation(); renderBanner(i); };
    $("heroDots").appendChild(dot);
  });
}
renderBanner(0);
if (APP_DATA.titles.length > 1) setInterval(() => renderBanner((currentBanner + 1) % APP_DATA.titles.length), 5000);

function createCard(t) {
  const div = document.createElement("div");
  div.className = "manga-card";
  div.innerHTML = `<img class="manga-cover" src="${t.cover}" alt="${t.title}"><div class="manga-name">${t.title}</div>`;
  div.onclick = () => openTitle(t.id);
  return div;
}

function renderCatalogGrid(filter) {
  $("catalogGrid").innerHTML = "";
  const q = (filter || "").toLowerCase().trim();
  APP_DATA.titles.forEach((t) => { if (!q || t.title.toLowerCase().includes(q)) $("catalogGrid").appendChild(createCard(t)); });
}
APP_DATA.titles.forEach((t) => $("continueRow").appendChild(createCard(t)));
renderCatalogGrid("");
$("searchInput").oninput = (e) => renderCatalogGrid(e.target.value);

function switchTab(tabName) {
  document.querySelectorAll(".tab-view").forEach((el) => el.classList.remove("active"));
  $("tab-" + tabName).classList.add("active");
  document.querySelectorAll(".nav-item").forEach((el) => el.classList.toggle("active", el.dataset.tab === tabName));
}
document.querySelectorAll(".nav-item").forEach((el) => { el.onclick = () => switchTab(el.dataset.tab); });
$("openPremBtn").onclick = () => switchTab("premium");
$("openCatBtn").onclick = () => switchTab("catalog");

function handlePay(method) {
  const url = APP_DATA.payLinks[method], tg = window.Telegram && window.Telegram.WebApp;
  if (url && tg && tg.openLink) tg.openLink(url);
  else if (url) window.open(url, "_blank");
  else alert("Укажите ссылку в APP_DATA.payLinks в файле data.js.");
}
$("payBoosty").onclick = () => handlePay("boosty");
$("payVk").onclick = () => handlePay("vk");

$("vipActivateBtn").onclick = () => {
  if ($("vipInput").value.trim().toUpperCase() === APP_DATA.vipCode.toUpperCase()) {
    isVip = true; localStorage.setItem("sekdz_vip", "1"); updateVipUI();
    alert("Premium успешно активирован! Все закрытые главы открыты.");
  } else alert("Неверный код. Актуальный код можно найти в закрытом посте на Boosty или VK Donut.");
};

let sortOldestFirst = true, openedTitle = null;
function renderChaptersList() {
  if (!openedTitle) return;
  const list = $("titleChaptersList");
  list.innerHTML = "";
  const arr = sortOldestFirst ? openedTitle.chapters.slice() : openedTitle.chapters.slice().reverse();
  arr.forEach((ch) => {
    const row = document.createElement("div");
    row.className = "chapter-item";
    const tag = ch.vip ? '<span class="chapter-tag vip">Premium 🔒</span>' : '<span class="chapter-tag">Читать</span>';
    row.innerHTML = `<div class="chapter-name">${ch.name}</div><div class="chapter-right">${tag}</div>`;
    row.onclick = () => openChapter(ch.id);
    list.appendChild(row);
  });
}

$("sortChaptersBtn").onclick = function() {
  sortOldestFirst = !sortOldestFirst;
  this.textContent = sortOldestFirst ? "↑ Сначала старые" : "↓ Сначала новые";
  renderChaptersList();
};

function openTitle(titleId) {
  const t = APP_DATA.titles.find((x) => x.id === titleId);
  if (!t) return;
  openedTitle = t;
  $("titleScreenHeader").textContent = t.title;
  $("titleCover").src = t.cover;
  $("titleName").textContent = t.title;
  $("titleDesc").textContent = t.desc || "";
  renderChaptersList();
  $("titleScreen").style.display = "flex";
  $("titleScreen").scrollTop = 0;
}
$("closeTitleBtn").onclick = () => { $("titleScreen").style.display = "none"; };

let activeChapter = null;
function updateThanksUI() {
  if (!activeChapter) return;
  const isLiked = localStorage.getItem("like_" + activeChapter.id) === "1";
  $("thanksCount").textContent = (activeChapter.thanks || 0) + (isLiked ? 1 : 0);
  $("thanksPillBtn").classList.toggle("liked", isLiked);
  $("circleLikeBtn").classList.toggle("liked", isLiked);
  $("circleLikeBtn").textContent = isLiked ? "♥" : "♡";
}

function toggleThanks() {
  if (!activeChapter) return;
  const key = "like_" + activeChapter.id;
  localStorage.getItem(key) === "1" ? localStorage.removeItem(key) : localStorage.setItem(key, "1");
  updateThanksUI();
}
$("thanksPillBtn").onclick = toggleThanks;
$("circleLikeBtn").onclick = toggleThanks;
$("scrollTopBtn").onclick = () => $("readerScreen").scrollTo({ top: 0, behavior: "smooth" });

function renderComments() {
  if (!activeChapter) return;
  $("commentsList").innerHTML = "";
  const saved = JSON.parse(localStorage.getItem("comm_" + activeChapter.id) || "[]");
  saved.forEach((c) => {
    const div = document.createElement("div");
    div.className = "comment-item";
    div.innerHTML = `<div class="comment-author">${c.author}</div><div class="comment-text">${c.text}</div>`;
    $("commentsList").appendChild(div);
  });
}

$("sendCommentBtn").onclick = () => {
  if (!activeChapter) return;
  const txt = $("commentInput").value.trim();
  if (!txt) return;
  const key = "comm_" + activeChapter.id;
  const saved = JSON.parse(localStorage.getItem(key) || "[]");
  saved.unshift({ author: currentUserName, text: txt });
  localStorage.setItem(key, JSON.stringify(saved));
  $("commentInput").value = "";
  renderComments();
};

function openChapter(chId) {
  const ch = chapterMap[chId];
  if (!ch) return;
  if (ch.vip && !isVip) {
    $("readerScreen").style.display = "none";
    $("titleScreen").style.display = "none";
    switchTab("premium");
    alert("Эта глава доступна только подписчикам Premium. Оформите подписку на Boosty / VK Donut или введите секретный код.");
    return;
  }
  activeChapter = ch;
  $("readerTitle").textContent = ch.titleObj.title + " — " + ch.name;
  $("readerPages").innerHTML = "";
  const urls = ch.pages ? ch.pages : s3Pages(ch.folder, ch.count, ch.ext, ch.prefix);
  urls.forEach((src) => {
    const img = document.createElement("img");
    img.src = src; img.loading = "lazy";
    $("readerPages").appendChild(img);
  });
  $("prevChBtn").disabled = !ch.prevChapter;
  $("nextChBtn").disabled = !ch.nextChapter;
  $("prevChBtn").onclick = () => { if (ch.prevChapter) openChapter(ch.prevChapter.id); };
  $("nextChBtn").onclick = () => { if (ch.nextChapter) openChapter(ch.nextChapter.id); };
  $("chCounterLabel").textContent = (ch.index + 1) + " / " + ch.titleObj.chapters.length;
  updateThanksUI();
  renderComments();
  $("readerScreen").style.display = "flex";
  $("readerScreen").scrollTop = 0;
}
$("closeReaderBtn").onclick = () => { $("readerScreen").style.display = "none"; };

window.addEventListener("load", () => {
  const tg = window.Telegram && window.Telegram.WebApp;
  if (!tg) return;
  tg.ready(); tg.expand();
  if (tg.setHeaderColor) tg.setHeaderColor("#090e1a");
  if (tg.setBackgroundColor) tg.setBackgroundColor("#090e1a");
  const u = tg.initDataUnsafe && tg.initDataUnsafe.user;
  if (u && u.first_name) { currentUserName = u.first_name; $("userName").textContent = u.first_name; }
  const sp = tg.initDataUnsafe && tg.initDataUnsafe.start_param;
  if (sp) {
    if (sp.toUpperCase() === APP_DATA.vipCode.toUpperCase()) { isVip = true; localStorage.setItem("sekdz_vip", "1"); updateVipUI(); switchTab("account"); }
    else if (chapterMap[sp]) openChapter(sp);
  }
});

