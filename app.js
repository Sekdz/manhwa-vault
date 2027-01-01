(function() {
  var tgScript = document.createElement('script');
  tgScript.src = 'https://' + 'telegram.org/js/telegram-web-app.js';
  document.head.appendChild(tgScript);
})();

function s3Pages(folder, count, ext) {
  var arr = new Array();
  for (var i = 1; i <= count; i++) {
    var num = i < 10 ? "0" + i : "" + i;
    arr.push(S3_BASE + folder + num + "." + (ext || "png"));
  }
  return arr;
}

const chapterMap = {};
APP_DATA.titles.forEach(function(t) {
  t.chapters.forEach(function(ch, index) {
    ch.titleObj = t;
    ch.index = index;
    ch.prevChapter = t.chapters[index - 1] || null;
    ch.nextChapter = t.chapters[index + 1] || null;
    chapterMap[ch.id] = ch;
  });
});

let currentUserName = "Читатель";
let isVip = localStorage.getItem("sekdz_vip") === "1";
function updateVipUI() {
  document.getElementById("userStatus").textContent = isVip ? "Статус: Premium активен ✦" : "Статус: Базовый доступ";
}
updateVipUI();

document.getElementById("brandLogo").src = APP_DATA.logo;
document.getElementById("brandSub").textContent = APP_DATA.teamName;

let currentBanner = 0;
const heroImg = document.getElementById("heroImg");
const heroTitle = document.getElementById("heroTitle");
const heroDots = document.getElementById("heroDots");
const heroBanner = document.getElementById("heroBanner");

function renderBanner(idx) {
  currentBanner = idx;
  const t = APP_DATA.titles[idx];
  heroImg.src = t.banner || t.cover;
  heroTitle.textContent = t.title;
  heroBanner.onclick = function() { openTitle(t.id); };
  heroDots.innerHTML = "";
  APP_DATA.titles.forEach(function(_, i) {
    const dot = document.createElement("div");
    dot.className = "dot" + (i === idx ? " active" : "");
    dot.onclick = function(e) { e.stopPropagation(); renderBanner(i); };
    heroDots.appendChild(dot);
  });
}
renderBanner(0);
if (APP_DATA.titles.length > 1) {
  setInterval(function() { renderBanner((currentBanner + 1) % APP_DATA.titles.length); }, 5000);
}

function createCard(t) {
  const div = document.createElement("div");
  div.className = "manga-card";
  const img = document.createElement("img");
  img.className = "manga-cover"; img.src = t.cover; img.alt = t.title;
  const name = document.createElement("div");
  name.className = "manga-name"; name.textContent = t.title;
  div.appendChild(img); div.appendChild(name);
  div.onclick = function() { openTitle(t.id); };
  return div;
}

const continueRow = document.getElementById("continueRow");
const catalogGrid = document.getElementById("catalogGrid");
function renderCatalogGrid(filter) {
  catalogGrid.innerHTML = "";
  const q = (filter || "").toLowerCase().trim();
  APP_DATA.titles.forEach(function(t) {
    if (!q || t.title.toLowerCase().includes(q)) catalogGrid.appendChild(createCard(t));
  });
}
APP_DATA.titles.forEach(function(t) { continueRow.appendChild(createCard(t)); });
renderCatalogGrid("");
document.getElementById("searchInput").oninput = function(e) { renderCatalogGrid(e.target.value); };

function switchTab(tabName) {
  document.querySelectorAll(".tab-view").forEach(function(el) { el.classList.remove("active"); });
  document.getElementById("tab-" + tabName).classList.add("active");
  document.querySelectorAll(".nav-item").forEach(function(el) { el.classList.toggle("active", el.dataset.tab === tabName); });
}
document.querySelectorAll(".nav-item").forEach(function(item) { item.onclick = function() { switchTab(item.dataset.tab); }; });
document.getElementById("openPremBtn").onclick = function() { switchTab("premium"); };
document.getElementById("openCatBtn").onclick = function() { switchTab("catalog"); };

function handlePay(method) {
  const url = APP_DATA.payLinks[method];
  const tg = window.Telegram && window.Telegram.WebApp;
  if (url && tg && tg.openLink) tg.openLink(url);
  else if (url) window.open(url, "_blank");
  else alert("Укажите ссылку на ваш Boosty в APP_DATA.payLinks.boosty в файле data.js.");
}
document.getElementById("payBoosty").onclick = function() { handlePay("boosty"); };
document.getElementById("payVk").onclick = function() { handlePay("vk"); };

document.getElementById("vipActivateBtn").onclick = function() {
  const val = document.getElementById("vipInput").value.trim().toUpperCase();
  if (val === APP_DATA.vipCode.toUpperCase()) {
    isVip = true; localStorage.setItem("sekdz_vip", "1"); updateVipUI();
    alert("Premium успешно активирован! Все закрытые главы открыты.");
  } else {
    alert("Неверный код. Актуальный код можно найти в закрытом посте на Boosty или VK Donut.");
  }
};
const titleScreen = document.getElementById("titleScreen");
let sortOldestFirst = true;
let openedTitle = null;

function renderChaptersList() {
  if (!openedTitle) return;
  const list = document.getElementById("titleChaptersList");
  list.innerHTML = "";
  const arr = sortOldestFirst ? openedTitle.chapters.slice() : openedTitle.chapters.slice().reverse();
  arr.forEach(function(ch) {
    const row = document.createElement("div");
    row.className = "chapter-item";
    const viewsCount = (ch.views || 0) + (localStorage.getItem("view_" + ch.id) ? 1 : 0);
    const tag = ch.vip ? '<span class="chapter-tag vip">Premium 🔒</span>' : '<span class="chapter-tag">Читать</span>';
    row.innerHTML = '<div class="chapter-name">' + ch.name + '</div><div class="chapter-right"><span class="chapter-views">👁 ' + viewsCount + '</span>' + tag + '</div>';
    row.onclick = function() { openChapter(ch.id); };
    list.appendChild(row);
  });
}

document.getElementById("sortChaptersBtn").onclick = function() {
  sortOldestFirst = !sortOldestFirst;
  this.textContent = sortOldestFirst ? "↑ Сначала старые" : "↓ Сначала новые";
  renderChaptersList();
};

function openTitle(titleId) {
  const t = APP_DATA.titles.find(function(x) { return x.id === titleId; });
  if (!t) return;
  openedTitle = t;
  document.getElementById("titleScreenHeader").textContent = t.title;
  document.getElementById("titleCover").src = t.cover;
  document.getElementById("titleName").textContent = t.title;
  document.getElementById("titleDesc").textContent = t.desc || "";
  renderChaptersList();
  titleScreen.style.display = "flex";
  titleScreen.scrollTop = 0;
}
document.getElementById("closeTitleBtn").onclick = function() { titleScreen.style.display = "none"; };

const readerScreen = document.getElementById("readerScreen");
let activeChapter = null;

function updateThanksUI() {
  if (!activeChapter) return;
  const isLiked = localStorage.getItem("like_" + activeChapter.id) === "1";
  const total = (activeChapter.thanks || 0) + (isLiked ? 1 : 0);
  document.getElementById("thanksCount").textContent = total;
  document.getElementById("thanksPillBtn").classList.toggle("liked", isLiked);
  document.getElementById("circleLikeBtn").classList.toggle("liked", isLiked);
  document.getElementById("circleLikeBtn").textContent = isLiked ? "♥" : "♡";
}

function toggleThanks() {
  if (!activeChapter) return;
  const key = "like_" + activeChapter.id;
  if (localStorage.getItem(key) === "1") localStorage.removeItem(key);
  else localStorage.setItem(key, "1");
  updateThanksUI();
}
document.getElementById("thanksPillBtn").onclick = toggleThanks;
document.getElementById("circleLikeBtn").onclick = toggleThanks;
document.getElementById("scrollTopBtn").onclick = function() { readerScreen.scrollTo({ top: 0, behavior: "smooth" }); };

function renderComments() {
  if (!activeChapter) return;
  const listEl = document.getElementById("commentsList");
  listEl.innerHTML = "";
  const raw = localStorage.getItem("comm_" + activeChapter.id);
  const saved = raw ? JSON.parse(raw) : new Array();
  saved.forEach(function(c) {
    const div = document.createElement("div");
    div.className = "comment-item";
    div.innerHTML = '<div class="comment-author">' + c.author + '</div><div class="comment-text">' + c.text + '</div>';
    listEl.appendChild(div);
  });
}

document.getElementById("sendCommentBtn").onclick = function() {
  if (!activeChapter) return;
  const inp = document.getElementById("commentInput");
  const txt = inp.value.trim();
  if (!txt) return;
  const key = "comm_" + activeChapter.id;
  const raw = localStorage.getItem(key);
  const saved = raw ? JSON.parse(raw) : new Array();
  saved.unshift({ author: currentUserName, text: txt });
  localStorage.setItem(key, JSON.stringify(saved));
  inp.value = "";
  renderComments();
};

function openChapter(chId) {
  const ch = chapterMap[chId];
  if (!ch) return;
  if (ch.vip && !isVip) {
    readerScreen.style.display = "none"; titleScreen.style.display = "none";
    switchTab("premium");
    alert("Эта глава доступна только подписчикам Premium. Оформите подписку на Boosty / VK Donut или введите секретный код.");
    return;
  }
  activeChapter = ch;
  localStorage.setItem("view_" + ch.id, "1");
  renderChaptersList();

  document.getElementById("readerTitle").textContent = ch.titleObj.title + " — " + ch.name;
  const readerPages = document.getElementById("readerPages");
  readerPages.innerHTML = "";
  const urls = ch.pages ? ch.pages : s3Pages(ch.folder, ch.count, ch.ext);
  urls.forEach(function(src) {
    const img = document.createElement("img");
    img.src = src; img.loading = "lazy";
    readerPages.appendChild(img);
  });

  const prevBtn = document.getElementById("prevChBtn");
  const nextBtn = document.getElementById("nextChBtn");
  prevBtn.disabled = !ch.prevChapter;
  nextBtn.disabled = !ch.nextChapter;
  prevBtn.onclick = function() { if (ch.prevChapter) openChapter(ch.prevChapter.id); };
  nextBtn.onclick = function() { if (ch.nextChapter) openChapter(ch.nextChapter.id); };
  document.getElementById("chCounterLabel").textContent = (ch.index + 1) + " / " + ch.titleObj.chapters.length;

  updateThanksUI();
  renderComments();
  readerScreen.style.display = "flex";
  readerScreen.scrollTop = 0;
}

document.getElementById("closeReaderBtn").onclick = function() { readerScreen.style.display = "none"; };

window.addEventListener("load", function() {
  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg) {
    tg.ready(); tg.expand();
    if (tg.setHeaderColor) tg.setHeaderColor("#090e1a");
    if (tg.setBackgroundColor) tg.setBackgroundColor("#090e1a");
    const user = tg.initDataUnsafe && tg.initDataUnsafe.user;
    if (user && user.first_name) {
      currentUserName = user.first_name;
      document.getElementById("userName").textContent = user.first_name;
    }
    const startParam = tg.initDataUnsafe && tg.initDataUnsafe.start_param;
    if (startParam) {
      if (startParam.toUpperCase() === APP_DATA.vipCode.toUpperCase()) {
        isVip = true; localStorage.setItem("sekdz_vip", "1"); updateVipUI(); switchTab("account");
      } else if (chapterMap[startParam]) {
        openChapter(startParam);
      }
    }
  }
});
