const methods = [
  {
    id: "scrum",
    name: "Scrum",
    type: "Agil",
    useCase: "Komplexe Produktentwicklung mit iterativen Inkrementen",
    keyPoints: [
      "Rollen: Product Owner, Scrum Master, Development Team",
      "Events: Sprint Planning, Daily Scrum, Review, Retrospektive",
      "Artefakte: Product Backlog, Sprint Backlog, Increment"
    ]
  },
  {
    id: "kanban",
    name: "Kanban",
    type: "Lean/Flow",
    useCase: "Kontinuierliche Arbeit mit Fokus auf Durchfluss und WIP-Limits",
    keyPoints: [
      "Visualisierung des Workflows auf einem Board",
      "WIP-Limits reduzieren Kontextwechsel und Engpässe",
      "Kontinuierliche Verbesserung anhand von Flow-Metriken"
    ]
  },
  {
    id: "wasserfall",
    name: "Wasserfallmodell",
    type: "Klassisch",
    useCase: "Planbare Projekte mit stabilen Anforderungen",
    keyPoints: [
      "Phasenorientiert: Analyse, Design, Implementierung, Test, Betrieb",
      "Klare Meilensteine und Dokumentation",
      "Änderungen spät im Prozess sind aufwändig"
    ]
  },
  {
    id: "prince2",
    name: "PRINCE2",
    type: "Prozessorientiert",
    useCase: "Governance-starke Projekte mit klaren Verantwortlichkeiten",
    keyPoints: [
      "Sieben Prinzipien, Themen und Prozesse",
      "Business Case bleibt über gesamte Laufzeit zentral",
      "Steuerung in Managementphasen mit Stage Gates"
    ]
  }
];

const quizQuestions = [
  {
    question: "Welche Methode nutzt typischerweise Sprints?",
    options: ["PRINCE2", "Scrum", "Wasserfall", "Kanban"],
    answer: "Scrum"
  },
  {
    question: "Wofür stehen WIP-Limits?",
    options: ["Budgetgrenzen", "Arbeitsbegrenzung im Prozess", "Risikobewertung", "Teamgröße"],
    answer: "Arbeitsbegrenzung im Prozess"
  },
  {
    question: "Welche Methode ist stark phasenorientiert?",
    options: ["Wasserfall", "Scrum", "Kanban", "Daily"],
    answer: "Wasserfall"
  }
];

const state = {
  selectedMethodId: null,
  progress: JSON.parse(localStorage.getItem("pm_learning_progress") || "{}")
};

const methodList = document.getElementById("method-list");
const detail = document.getElementById("method-detail");
const quiz = document.getElementById("quiz-container");
const progressLabel = document.getElementById("progress-label");
const resetButton = document.getElementById("reset-progress");

function renderMethods() {
  methodList.innerHTML = "";

  methods.forEach((method) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `method-btn ${state.selectedMethodId === method.id ? "active" : ""}`;
    button.innerHTML = `<strong>${method.name}</strong><br><span class="muted">${method.type}</span>`;
    button.addEventListener("click", () => {
      state.selectedMethodId = method.id;
      state.progress[`seen_${method.id}`] = true;
      saveProgress();
      renderMethods();
      renderDetail();
      renderProgress();
    });
    methodList.appendChild(button);
  });
}

function renderDetail() {
  const selected = methods.find((m) => m.id === state.selectedMethodId);
  if (!selected) {
    detail.innerHTML = "<p>Wähle links eine Methode aus.</p>";
    return;
  }

  detail.innerHTML = `
    <h3>${selected.name}</h3>
    <div class="tags">
      <span class="tag">${selected.type}</span>
      <span class="tag">Use Case</span>
    </div>
    <p><strong>Einsatz:</strong> ${selected.useCase}</p>
    <ul>
      ${selected.keyPoints.map((point) => `<li>${point}</li>`).join("")}
    </ul>
  `;
}

function renderQuiz() {
  quiz.innerHTML = "";

  quizQuestions.forEach((q, index) => {
    const card = document.createElement("article");
    card.className = "quiz-card";

    const title = document.createElement("p");
    title.innerHTML = `<strong>Frage ${index + 1}:</strong> ${q.question}`;
    card.appendChild(title);

    const options = document.createElement("div");
    options.className = "options";

    const feedback = document.createElement("p");
    feedback.className = "feedback";

    q.options.forEach((option) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = option;
      btn.addEventListener("click", () => {
        const isCorrect = option === q.answer;
        feedback.textContent = isCorrect
          ? "Richtig!"
          : `Nicht ganz. Richtige Antwort: ${q.answer}`;
        feedback.className = `feedback ${isCorrect ? "correct" : "wrong"}`;
        state.progress[`quiz_${index}`] = isCorrect;
        saveProgress();
        renderProgress();
      });
      options.appendChild(btn);
    });

    card.appendChild(options);
    card.appendChild(feedback);
    quiz.appendChild(card);
  });
}

function renderProgress() {
  const seenCount = methods.filter((m) => state.progress[`seen_${m.id}`]).length;
  const quizCorrectCount = quizQuestions.filter((_, i) => state.progress[`quiz_${i}`]).length;

  const totalSteps = methods.length + quizQuestions.length;
  const completed = seenCount + quizCorrectCount;
  const percentage = Math.round((completed / totalSteps) * 100);

  progressLabel.textContent = `${percentage}%`;
}

function saveProgress() {
  localStorage.setItem("pm_learning_progress", JSON.stringify(state.progress));
}

resetButton.addEventListener("click", () => {
  state.progress = {};
  saveProgress();
  renderProgress();
  renderMethods();
  renderDetail();
});

renderMethods();
renderDetail();
renderQuiz();
renderProgress();
