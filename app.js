// Quiz State Management & Timer Enforcement
const QUIZ_DURATION_SECONDS = 300; // 5 minutes
const STORAGE_KEY = "banking_efcore_quiz_v1";

let currentQuestionIndex = 0;
let userAnswers = {}; // { qId: answerValue }
let timerInterval = null;
let remainingSeconds = QUIZ_DURATION_SECONDS;
let isSubmitted = false;

// DOM Elements
const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const startBtn = document.getElementById("startBtn");

const timerBadge = document.getElementById("timerBadge");
const timerDisplay = document.getElementById("timerDisplay");

const categoryBadge = document.getElementById("categoryBadge");
const qCounterText = document.getElementById("qCounterText");
const progressBar = document.getElementById("progressBar");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const gridNav = document.getElementById("gridNav");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");

// Initialize on DOM Ready
document.addEventListener("DOMContentLoaded", () => {
  initQuizState();
  bindEvents();
});

function initQuizState() {
  const savedState = localStorage.getItem(STORAGE_KEY);

  if (savedState) {
    try {
      const state = JSON.parse(savedState);
      const now = Math.floor(Date.now() / 1000);
      const elapsed = now - state.startTimestamp;

      if (state.isSubmitted) {
        // Already finished, show results
        userAnswers = state.answers || {};
        isSubmitted = true;
        showResultsScreen(state.elapsedTime || QUIZ_DURATION_SECONDS);
        return;
      }

      if (elapsed < QUIZ_DURATION_SECONDS) {
        // Resume active quiz session
        remainingSeconds = QUIZ_DURATION_SECONDS - elapsed;
        userAnswers = state.answers || {};
        startQuizSession(true);
        return;
      } else {
        // Time expired while away
        userAnswers = state.answers || {};
        isSubmitted = true;
        saveState(QUIZ_DURATION_SECONDS, true);
        showResultsScreen(QUIZ_DURATION_SECONDS);
        return;
      }
    } catch (e) {
      console.error("Failed to parse saved state:", e);
      localStorage.removeItem(STORAGE_KEY);
    }
  }
}

function bindEvents() {
  startBtn.addEventListener("click", () => {
    startQuizSession(false);
  });

  prevBtn.addEventListener("click", () => {
    if (currentQuestionIndex > 0) {
      currentQuestionIndex--;
      renderQuestion();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      currentQuestionIndex++;
      renderQuestion();
    }
  });

  submitBtn.addEventListener("click", () => {
    confirmAndSubmit();
  });
}

function startQuizSession(isResumed) {
  if (!isResumed) {
    userAnswers = {};
    remainingSeconds = QUIZ_DURATION_SECONDS;
    const now = Math.floor(Date.now() / 1000);
    saveState(0, false, now);
  }

  startScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  quizScreen.classList.add("active");
  timerBadge.style.display = "flex";

  startTimer();
  renderGridNav();
  renderQuestion();
}

function startTimer() {
  updateTimerUI();
  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    remainingSeconds--;
    updateTimerUI();

    const stateStr = localStorage.getItem(STORAGE_KEY);
    if (stateStr) {
      const state = JSON.parse(stateStr);
      state.answers = userAnswers;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      alert("Waktu 5 menit telah habis! Jawaban Anda akan di-submit secara otomatis.");
      autoSubmitQuiz();
    }
  }, 1000);
}

function updateTimerUI() {
  const mins = Math.floor(remainingSeconds / 60);
  const secs = remainingSeconds % 60;
  const timeFormatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  timerDisplay.textContent = timeFormatted;

  if (remainingSeconds <= 60) {
    timerBadge.classList.add("warning");
  } else {
    timerBadge.classList.remove("warning");
  }
}

function saveState(elapsedTime, submitted, startTimestamp = null) {
  const existing = localStorage.getItem(STORAGE_KEY);
  let startTs = startTimestamp;

  if (!startTs && existing) {
    try {
      startTs = JSON.parse(existing).startTimestamp;
    } catch (e) {}
  }
  if (!startTs) {
    startTs = Math.floor(Date.now() / 1000);
  }

  const state = {
    startTimestamp: startTs,
    elapsedTime: elapsedTime,
    answers: userAnswers,
    isSubmitted: !!submitted
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function renderQuestion() {
  const q = quizQuestions[currentQuestionIndex];

  // Header badges & progress
  categoryBadge.textContent = q.category;
  qCounterText.textContent = `Soal ${currentQuestionIndex + 1} dari ${quizQuestions.length}`;
  const pct = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
  progressBar.style.width = `${pct}%`;

  // Question Text
  questionText.innerHTML = `${currentQuestionIndex + 1}. ${q.question}`;

  // Options or Essay Render
  optionsContainer.innerHTML = "";

  if (q.type === "mcq") {
    const optionsList = document.createElement("div");
    optionsList.className = "options-list";

    q.options.forEach((optText, index) => {
      const isSelected = userAnswers[q.id] === index;
      const optEl = document.createElement("div");
      optEl.className = `option-item ${isSelected ? 'selected' : ''}`;
      optEl.innerHTML = `
        <div class="option-radio"></div>
        <div>${optText}</div>
      `;

      optEl.addEventListener("click", () => {
        userAnswers[q.id] = index;
        renderQuestion();
        updateGridNavStatus();
      });

      optionsList.appendChild(optEl);
    });

    optionsContainer.appendChild(optionsList);
  } else if (q.type === "essay") {
    const essayWrapper = document.createElement("div");
    essayWrapper.className = "essay-input-wrapper";
    
    const currentVal = userAnswers[q.id] !== undefined ? userAnswers[q.id] : "";
    
    essayWrapper.innerHTML = `
      <label class="essay-label">Ketikkan kata/istilah yang tepat untuk melengkapi bagian kosong di atas:</label>
      <input type="text" id="essayInputField" class="essay-input" placeholder="Jawaban Anda..." value="${escapeHtml(currentVal)}">
    `;

    optionsContainer.appendChild(essayWrapper);

    const inputField = document.getElementById("essayInputField");
    inputField.addEventListener("input", (e) => {
      userAnswers[q.id] = e.target.value;
      updateGridNavStatus();
    });
  }

  // Nav Buttons
  prevBtn.disabled = currentQuestionIndex === 0;
  if (currentQuestionIndex === quizQuestions.length - 1) {
    nextBtn.style.display = "none";
  } else {
    nextBtn.style.display = "inline-flex";
  }

  updateGridNavStatus();
}

function renderGridNav() {
  gridNav.innerHTML = "";
  quizQuestions.forEach((q, index) => {
    const btn = document.createElement("div");
    btn.className = "grid-nav-item";
    btn.textContent = index + 1;
    btn.dataset.index = index;

    btn.addEventListener("click", () => {
      currentQuestionIndex = index;
      renderQuestion();
    });

    gridNav.appendChild(btn);
  });
}

function updateGridNavStatus() {
  const items = gridNav.querySelectorAll(".grid-nav-item");
  items.forEach((item, idx) => {
    const q = quizQuestions[idx];
    const isCurrent = idx === currentQuestionIndex;
    const hasAnswer = userAnswers[q.id] !== undefined && userAnswers[q.id] !== "";

    item.className = "grid-nav-item";
    if (isCurrent) item.classList.add("current");
    if (hasAnswer) item.classList.add("answered");
  });
}

function confirmAndSubmit() {
  const answeredCount = Object.keys(userAnswers).filter(k => userAnswers[k] !== "").length;
  const total = quizQuestions.length;

  let msg = "Apakah Anda yakin ingin menyelesaikan kuis ini?";
  if (answeredCount < total) {
    msg = `Anda baru menjawab ${answeredCount} dari ${total} soal. Yakin ingin submit sekarang?`;
  }

  if (confirm(msg)) {
    autoSubmitQuiz();
  }
}

function autoSubmitQuiz() {
  clearInterval(timerInterval);
  isSubmitted = true;
  const timeSpent = QUIZ_DURATION_SECONDS - remainingSeconds;
  saveState(timeSpent, true);
  showResultsScreen(timeSpent);
}

function showResultsScreen(timeSpentSeconds) {
  quizScreen.classList.remove("active");
  startScreen.classList.remove("active");
  resultScreen.classList.add("active");
  timerBadge.style.display = "none";

  // Evaluate answers
  let correctCount = 0;

  quizQuestions.forEach(q => {
    const userAns = userAnswers[q.id];
    if (q.type === "mcq") {
      if (userAns === q.answer) {
        correctCount++;
      }
    } else if (q.type === "essay") {
      if (typeof userAns === "string") {
        const cleanUser = userAns.trim().toLowerCase();
        const isCorrect = q.keywords.some(kw => cleanUser.includes(kw.toLowerCase()));
        if (isCorrect) correctCount++;
      }
    }
  });

  const percentage = Math.round((correctCount / quizQuestions.length) * 100);
  const incorrectCount = quizQuestions.length - correctCount;

  // Render score overview
  document.getElementById("scorePercent").textContent = `${percentage}%`;
  document.getElementById("scoreDetail").textContent = `${correctCount} / ${quizQuestions.length} Benar`;
  document.getElementById("statCorrect").textContent = correctCount;
  document.getElementById("statIncorrect").textContent = incorrectCount;

  const mins = Math.floor(timeSpentSeconds / 60);
  const secs = timeSpentSeconds % 60;
  document.getElementById("statTime").textContent = `${mins}m ${secs}s`;

  // Status title & text
  const statusTitle = document.getElementById("scoreStatusTitle");
  const statusDesc = document.getElementById("scoreStatusDesc");

  if (percentage >= 80) {
    statusTitle.textContent = "Luar Biasa! (Sangat Baik)";
    statusTitle.style.color = "var(--success-color)";
    statusDesc.textContent = "Selamat! Anda memiliki pemahaman mendalam tentang Sistem Informasi Perbankan dan EF Core.";
  } else if (percentage >= 60) {
    statusTitle.textContent = "Bagus! (Cukup Baik)";
    statusTitle.style.color = "var(--primary-accent)";
    statusDesc.textContent = "Pemahaman Anda sudah baik. Pelajari pembahasan di bawah untuk memperdalam topik yang salah.";
  } else {
    statusTitle.textContent = "Perlu Tinjauan Ulang";
    statusTitle.style.color = "var(--danger-color)";
    statusDesc.textContent = "Disarankan untuk membaca kembali pembahasan konsep ACID, EF Core Transactions, dan Concurrency di bawah ini.";
  }

  // Render Explanations
  renderExplanations();
}

function renderExplanations() {
  const container = document.getElementById("explanationsList");
  container.innerHTML = "";

  quizQuestions.forEach((q, index) => {
    const userAns = userAnswers[q.id];
    let isCorrect = false;
    let userAnsText = "";
    let correctAnsText = "";

    if (q.type === "mcq") {
      isCorrect = userAns === q.answer;
      userAnsText = userAns !== undefined ? q.options[userAns] : "<em>Tidak Dijawab</em>";
      correctAnsText = q.options[q.answer];
    } else if (q.type === "essay") {
      if (typeof userAns === "string" && userAns.trim() !== "") {
        const cleanUser = userAns.trim().toLowerCase();
        isCorrect = q.keywords.some(kw => cleanUser.includes(kw.toLowerCase()));
        userAnsText = escapeHtml(userAns);
      } else {
        userAnsText = "<em>Tidak Dijawab</em>";
      }
      correctAnsText = q.keywords[0];
    }

    const card = document.createElement("div");
    card.className = `explanation-card ${isCorrect ? 'correct' : 'incorrect'}`;

    card.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
        <span class="badge-cat">${q.category}</span>
        <span style="font-weight: 700; color: ${isCorrect ? 'var(--success-color)' : 'var(--danger-color)'}">
          ${isCorrect ? '✓ Benar' : '✗ Salah'}
        </span>
      </div>
      <h5 class="explanation-q-title">Soal ${index + 1}: ${q.question}</h5>
      <div class="ans-row ans-user">
        <strong>Jawaban Anda:</strong> ${userAnsText}
      </div>
      ${!isCorrect ? `
        <div class="ans-row ans-correct">
          <strong>Jawaban Benar:</strong> ${correctAnsText}
        </div>
      ` : ''}
      <div class="explanation-box">
        <strong>Penjelasan:</strong><br>
        ${q.explanation}
      </div>
    `;

    container.appendChild(card);
  });
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
