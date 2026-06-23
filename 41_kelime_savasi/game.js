/* ============================================================
   KELİME SAVAŞI - OYUN MANTIĞI (hot-seat / sıralı düello)
   ============================================================ */
const $ = (id) => document.getElementById(id);

const PTS_NORMAL = 10;
const PTS_RARE = 25;

const state = {
  players: ["Oyuncu 1", "Oyuncu 2"],
  rounds: 3,
  duration: 40,
  roundCats: [],      // her tur için kategori indeksi
  roundIndex: 0,
  playerInRound: 0,   // 0 veya 1
  totals: [0, 0],
  // aktif tur
  found: new Set(),
  points: 0,
  foundWords: [],
  timeLeft: 0,
  timer: null,
};

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  $(id).classList.add("active");
}

/* Türkçe duyarsız normalizasyon */
function normalize(s) {
  return s
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g")
    .replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c")
    .replace(/\s+/g, " ")
    .trim();
}

// Kategorilere normalize edilmiş arama setleri ekle
CATEGORIES.forEach((c) => {
  c._set = new Map();         // normWord -> originalWord
  c._rare = new Set();
  c.words.forEach((w) => c._set.set(normalize(w), w));
  (c.rare || []).forEach((w) => c._rare.add(normalize(w)));
});

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------- Oyunu başlat ---------- */
function startGame() {
  state.players[0] = ($("p1-name").value.trim() || "Oyuncu 1").slice(0, 14);
  state.players[1] = ($("p2-name").value.trim() || "Oyuncu 2").slice(0, 14);
  state.rounds = clamp(parseInt($("rounds").value, 10) || 3, 1, 10);
  state.duration = clamp(parseInt($("duration").value, 10) || 40, 15, 120);

  // Tur sayısı kadar (mümkünse farklı) kategori seç
  const order = shuffle(CATEGORIES.map((_, i) => i));
  state.roundCats = [];
  for (let i = 0; i < state.rounds; i++) state.roundCats.push(order[i % order.length]);

  state.roundIndex = 0;
  state.playerInRound = 0;
  state.totals = [0, 0];
  goReady();
}

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

function currentCategory() { return CATEGORIES[state.roundCats[state.roundIndex]]; }

/* ---------- Hazırlık ekranı ---------- */
function goReady() {
  const p = state.playerInRound;
  $("ready-round").textContent = state.roundIndex + 1;
  $("ready-player").textContent = state.players[p];
  $("ready-category").textContent = currentCategory().name;
  showScreen("ready-screen");
}

/* ---------- Turu başlat ---------- */
function beginTurn() {
  state.found = new Set();
  state.points = 0;
  state.foundWords = [];
  state.timeLeft = state.duration;

  $("play-category").textContent = currentCategory().name;
  $("score-pill").textContent = "0 puan";
  $("words-list").innerHTML = "";
  $("feedback").textContent = " ";
  $("feedback").className = "feedback";
  $("word-input").value = "";
  updateTimer();

  showScreen("play-screen");
  setTimeout(() => $("word-input").focus(), 50);

  clearInterval(state.timer);
  state.timer = setInterval(() => {
    state.timeLeft--;
    updateTimer();
    if (state.timeLeft <= 0) endTurn();
  }, 1000);
}

function updateTimer() {
  const t = $("timer");
  t.textContent = state.timeLeft;
  t.classList.toggle("danger", state.timeLeft <= 10);
}

/* ---------- Kelime gönder ---------- */
function submitWord(e) {
  e.preventDefault();
  const raw = $("word-input").value.trim();
  $("word-input").value = "";
  if (!raw) return;

  const norm = normalize(raw);
  const cat = currentCategory();

  if (state.found.has(norm)) {
    feedback("Bunu zaten yazdın!", "bad");
    return;
  }
  if (!cat._set.has(norm)) {
    feedback(`"${raw}" kabul edilmedi`, "bad");
    return;
  }

  state.found.add(norm);
  const isRare = cat._rare.has(norm);
  const pts = isRare ? PTS_RARE : PTS_NORMAL;
  state.points += pts;
  const original = cat._set.get(norm);
  state.foundWords.push({ word: original, pts, rare: isRare });

  $("score-pill").textContent = state.points + " puan";
  feedback(isRare ? `🌟 Nadir kelime! +${pts}` : `+${pts}`, isRare ? "gold" : "ok");
  addWordTag(original, pts, isRare);
}

function feedback(msg, cls) {
  const f = $("feedback");
  f.textContent = msg;
  f.className = "feedback " + (cls || "");
}

function addWordTag(word, pts, rare) {
  const tag = document.createElement("div");
  tag.className = "word-tag" + (rare ? " rare" : "");
  tag.innerHTML = `${word} <span class="pts">+${pts}</span>`;
  $("words-list").prepend(tag);
}

/* ---------- Tur sonu ---------- */
function endTurn() {
  clearInterval(state.timer);
  const p = state.playerInRound;
  state.totals[p] += state.points;

  $("result-title").textContent = "Süre Doldu!";
  $("result-player").textContent = state.players[p];
  $("res-count").textContent = state.found.size;
  $("res-points").textContent = state.points;

  const recap = $("found-recap");
  recap.innerHTML = "";
  if (state.foundWords.length === 0) {
    recap.innerHTML = '<span>Hiç kelime bulunamadı 😅</span>';
  } else {
    state.foundWords.forEach((w) => {
      const s = document.createElement("span");
      s.textContent = w.word + (w.rare ? " 🌟" : "");
      recap.appendChild(s);
    });
  }
  showScreen("result-screen");
}

/* ---------- Sonrası ---------- */
function nextStep() {
  if (state.playerInRound === 0) {
    state.playerInRound = 1;
    goReady();
  } else {
    state.roundIndex++;
    state.playerInRound = 0;
    if (state.roundIndex >= state.rounds) showWinner();
    else goReady();
  }
}

/* ---------- Kazanan ---------- */
function showWinner() {
  const [a, b] = state.totals;
  let title;
  if (a > b) title = state.players[0] + " kazandı!";
  else if (b > a) title = state.players[1] + " kazandı!";
  else title = "Berabere!";
  $("winner-name").textContent = title;

  const max = Math.max(a, b, 1);
  const board = $("final-scoreboard");
  board.innerHTML = "";
  [0, 1].forEach((i) => {
    const row = document.createElement("div");
    row.className = "final-row";
    row.innerHTML = `
      <div class="final-name">${escapeHtml(state.players[i])}</div>
      <div class="final-bar"><span class="final-fill" style="width:${(state.totals[i] / max) * 100}%"></span></div>
      <div class="final-val">${state.totals[i]}</div>`;
    board.appendChild(row);
  });
  showScreen("winner-screen");
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

/* ---------- Olaylar ---------- */
$("start-game-btn").addEventListener("click", startGame);
$("begin-turn-btn").addEventListener("click", beginTurn);
$("word-form").addEventListener("submit", submitWord);
$("result-next-btn").addEventListener("click", nextStep);
$("play-again-btn").addEventListener("click", startGame);
$("back-setup-btn").addEventListener("click", () => showScreen("setup-screen"));
