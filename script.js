// === 1. ВИНИЛОВЫЙ ПРОИГРЫВАТЕЛЬ ===
const tracks = [
  { title: "Полночный Синтвейв", year: "1985", notes: [220, 261.63, 329.63, 392.00] },
  { title: "Кассетный Лоу-Фай", year: "1994", notes: [196.00, 246.94, 293.66, 349.23] },
  { title: "Неоновый Горизонт", year: "2001", notes: [174.61, 220.00, 261.63, 329.63] }
];

let currentTrack = 0;
let isPlaying = false;
let audioCtx = null;
let noteInterval = null;
let step = 0;

const vinylDisc = document.getElementById("vinylDisc");
const tonearm = document.getElementById("tonearm");
const lampGlow = document.getElementById("lampGlow");
const trackTitle = document.getElementById("trackTitle");
const trackYear = document.getElementById("trackYear");
const playBtn = document.getElementById("playBtn");

function updateTrackUI() {
  trackTitle.textContent = `${tracks[currentTrack].title} (${tracks[currentTrack].year})`;
  trackYear.textContent = tracks[currentTrack].year;
}

function playRetroNote() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "triangle";
  const notes = tracks[currentTrack].notes;
  osc.frequency.value = notes[step % notes.length];

  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.55);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.6);
  step++;
}

function togglePlay() {
  isPlaying = !isPlaying;
  if (isPlaying) {
    vinylDisc.classList.add("spinning");
    tonearm.classList.add("active");
    lampGlow.classList.add("on");
    playBtn.textContent = "⏸ Поднять иглу";
    playRetroNote();
    noteInterval = setInterval(playRetroNote, 600);
  } else {
    vinylDisc.classList.remove("spinning");
    tonearm.classList.remove("active");
    lampGlow.classList.remove("on");
    playBtn.textContent = "▶ Опустить иглу";
    clearInterval(noteInterval);
  }
}

playBtn.addEventListener("click", togglePlay);
document.getElementById("nextBtn").addEventListener("click", () => {
  currentTrack = (currentTrack + 1) % tracks.length;
  updateTrackUI();
});
document.getElementById("prevBtn").addEventListener("click", () => {
  currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
  updateTrackUI();
});

// === 2. ФОТОАЛЬБОМ И МОДАЛЬНОЕ ОКНО ===
const artifacts = [
  {
    era: "80s", img: "img1.jpg", height: "250px",
    title: "Плёночный фотоаппарат",
    desc: "Аналоговая фотография с тёплой зернистостью и мягким светом.",
    fullText: "В 1980-е годы каждый кадр на 35-мм плёнке был на вес золота: в катушке всего 36 кадров, а результат можно было увидеть только после проявки."
  },
  {
    era: "80s", img: "img2.jpg", height: "190px",
    title: "Винил и аналоговый звук",
    desc: "Тёплое потрескивание пластинки и культура коллекционирования музыки.",
    fullText: "Несмотря на появление цифровых носителей, виниловые проигрыватели стали символом «живого» звука и особого ритуала прослушивания музыки."
  },
  {
    era: "90s", img: "img3.jpg", height: "270px",
    title: "Кассетный плеер и микстейпы",
    desc: "Символ музыкальной свободы 90-х и любимые треки на магнитной ленте.",
    fullText: "Запись любимых песен на аудиокассеты и создание собственных сборников (микстейпов) было главным способом делиться музыкой до эпохи интернета."
  },
  {
    era: "90s", img: "img4.jpg", height: "210px",
    title: "Ретро-кинематограф",
    desc: "Культовые фильмы прошлого века, ставшие частью мирового культурного кода.",
    fullText: "Образы классического кино и ретро-постеры регулярно переосмысляются в современной поп-культуре, вдохновляя режиссёров и дизайнеров."
  },
  {
    era: "00s", img: "img5.jpg", height: "245px",
    title: "Старые книги и письма",
    desc: "Бумажные страницы, архивные пластинки и атмосфера ушедших эпох.",
    fullText: "В эпоху информационной перегрузки обращение к бумажным архивам, письмам и старым записям дарит чувство психологического комфорта."
  },
  {
    era: "00s", img: "img6.jpg", height: "185px",
    title: "Эстетика классики и Dark Academia",
    desc: "Винтажные костюмы, сдержанная сепия и дух университетских традиций.",
    fullText: "Эстетика Dark Academia возвращает моду на классический стиль, твидовые пиджаки и интеллектуальную атмосферу прошлых десятилетий."
  }
];

const galleryGrid = document.getElementById("galleryGrid");
const filterBtns = document.querySelectorAll(".era-tab");
const photoModal = document.getElementById("photoModal");

function openModal(item) {
  document.getElementById("modalImg").src = item.img;
  document.getElementById("modalEra").textContent = `АРХИВ • ${item.era}`;
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalFullText").textContent = item.fullText;
  photoModal.classList.remove("hidden");
}

document.getElementById("closeModalBtn").addEventListener("click", () => {
  photoModal.classList.add("hidden");
});
photoModal.addEventListener("click", (e) => {
  if (e.target === photoModal) photoModal.classList.add("hidden");
});

function renderGallery(filter = "all") {
  galleryGrid.innerHTML = "";
  const filtered = filter === "all" ? artifacts : artifacts.filter(item => item.era === filter);
  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "film-snapshot";
    card.innerHTML = `
      <img src="${item.img}" alt="${item.title}" style="height: ${item.height};">
      <div class="snapshot-caption">
        <span class="snapshot-year">АРХИВ • ${item.era}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
    `;
    card.addEventListener("click", () => openModal(item));
    galleryGrid.appendChild(card);
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderGallery(btn.dataset.era);
  });
});

renderGallery();

// === 3. ВИКТОРИНА И СОХРАНЕНИЕ РЕКОРДА В LOCALSTORAGE ===
const quizData = [
  {
    q: "Какой исследователь разделил ностальгию на «реставрирующую» и «рефлексивную»?",
    options: ["Фред Дэвис", "Светлана Бойм", "Иоганн Хофер"],
    correct: 1
  },
  {
    q: "Сколько лет составляет классический «цикл ностальгии» в поп-культуре?",
    options: ["10 лет", "25–30 лет", "50 лет"],
    correct: 1
  },
  {
    q: "Какой предмет использовали для ручной перемотки зажёванной аудиокассеты?",
    options: ["Карандаш или ручку", "Скрепку", "Монету"],
    correct: 0
  },
  {
    q: "Какая стандартная скорость вращения у долгоиграющей виниловой пластинки LP?",
    options: ["16 об/мин", "33 ⅓ об/мин", "100 об/мин"],
    correct: 1
  },
  {
    q: "Какой современный музыкальный жанр вдохновлён саундтреками фильмов 1980-х?",
    options: ["Синтвейв (Synthwave)", "Гранж", "Диско-панк"],
    correct: 0
  }
];

let qIndex = 0;
let score = 0;

const questionCounter = document.getElementById("questionCounter");
const scoreDisplay = document.getElementById("scoreDisplay");
const questionText = document.getElementById("questionText");
const optionsList = document.getElementById("optionsList");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");
const quizBox = document.getElementById("quizBox");
const quizResult = document.getElementById("quizResult");
const bestRecord = document.getElementById("bestRecord");

function updateBestRecord() {
  const saved = localStorage.getItem("nostalgiaBestScore");
  if (saved !== null) {
    bestRecord.textContent = `(Ваш лучший рекорд: ${saved} из ${quizData.length})`;
  }
}

function loadQuestion() {
  nextQuestionBtn.classList.add("hidden");
  const current = quizData[qIndex];
  questionCounter.textContent = `Карточка ${qIndex + 1} из ${quizData.length}`;
  questionText.textContent = current.q;
  optionsList.innerHTML = "";

  current.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => selectAnswer(btn, idx));
    optionsList.appendChild(btn);
  });
}

function selectAnswer(selectedBtn, idx) {
  const correctIdx = quizData[qIndex].correct;
  const allBtns = optionsList.querySelectorAll(".option-btn");
  allBtns.forEach(b => b.disabled = true);

  if (idx === correctIdx) {
    selectedBtn.classList.add("correct");
    score++;
    scoreDisplay.textContent = `Счёт: ${score}`;
  } else {
    selectedBtn.classList.add("wrong");
    allBtns[correctIdx].classList.add("correct");
  }
  nextQuestionBtn.classList.remove("hidden");
}

nextQuestionBtn.addEventListener("click", () => {
  qIndex++;
  if (qIndex < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizBox.classList.add("hidden");
  quizResult.classList.remove("hidden");
  document.getElementById("finalScoreText").textContent = `Вы набрали ${score} из ${quizData.length} баллов!`;
  const rank = score >= 4 ? "Знаток ретро-эпохи и хранитель винила!" : "Начинающий исследователь поп-культуры прошлого.";
  document.getElementById("finalRankText").textContent = rank;

  const prevBest = Number(localStorage.getItem("nostalgiaBestScore") || 0);
  if (score > prevBest) {
    localStorage.setItem("nostalgiaBestScore", score);
  }
  updateBestRecord();
}

document.getElementById("restartQuizBtn").addEventListener("click", () => {
  qIndex = 0;
  score = 0;
  scoreDisplay.textContent = "Счёт: 0";
  quizResult.classList.add("hidden");
  quizBox.classList.remove("hidden");
  loadQuestion();
});

updateBestRecord();
loadQuestion();