const curriculum = [
  {
    week: 1,
    phase: "Foundations",
    title: "AI-native engineering mindset",
    description: "Understand AI systems, model capabilities, limitations, and responsible use.",
    lessons: [
      ["What makes an engineer AI-native?", "Concept"],
      ["LLMs, tokens, context, embeddings, and inference", "Concept"],
      ["Lab: Build your personal engineering copilot workflow", "Lab"]
    ]
  },
  {
    week: 2,
    phase: "Foundations",
    title: "Python and software engineering essentials",
    description: "Write maintainable Python, use Git, tests, virtual environments, and APIs.",
    lessons: [
      ["Python for production AI applications", "Code"],
      ["Git, GitHub, environments, and dependency management", "Lab"],
      ["Testing, debugging, logging, and clean architecture", "Code"]
    ]
  },
  {
    week: 3,
    phase: "Foundations",
    title: "Data and API fluency",
    description: "Work confidently with structured data, REST APIs, JSON, SQL, and data pipelines.",
    lessons: [
      ["HTTP, REST, JSON, authentication, and rate limits", "Concept"],
      ["SQL and data modelling for AI products", "Code"],
      ["Lab: Build a data ingestion pipeline", "Lab"]
    ]
  },
  {
    week: 4,
    phase: "LLM Applications",
    title: "Prompt and context engineering",
    description: "Design reliable prompts, schemas, context, and structured outputs.",
    lessons: [
      ["Prompt architecture and instruction hierarchy", "Concept"],
      ["Structured outputs, validation, and retries", "Code"],
      ["Project 1: AI research and writing assistant", "Project"]
    ]
  },
  {
    week: 5,
    phase: "LLM Applications",
    title: "Retrieval-augmented generation",
    description: "Build grounded systems that search private or domain-specific knowledge.",
    lessons: [
      ["Embeddings, chunking, indexing, and retrieval", "Concept"],
      ["Vector search, reranking, citations, and grounding", "Code"],
      ["Lab: Document question-answering system", "Lab"]
    ]
  },
  {
    week: 6,
    phase: "LLM Applications",
    title: "Evaluation and reliability",
    description: "Measure quality, identify failure modes, and improve systems systematically.",
    lessons: [
      ["Evaluation datasets, rubrics, and golden answers", "Concept"],
      ["Automated evals, human review, and regression tests", "Code"],
      ["Project 2: Evaluated RAG knowledge assistant", "Project"]
    ]
  },
  {
    week: 7,
    phase: "Agents & Automation",
    title: "Tool-using AI agents",
    description: "Design agents that reason, call tools, preserve state, and recover from errors.",
    lessons: [
      ["Agent loops, tools, planning, memory, and state", "Concept"],
      ["Function calling and safe tool execution", "Code"],
      ["Lab: Agent that researches and produces a brief", "Lab"]
    ]
  },
  {
    week: 8,
    phase: "Agents & Automation",
    title: "Workflow automation",
    description: "Connect AI to business processes, events, databases, and external systems.",
    lessons: [
      ["Deterministic workflows versus autonomous agents", "Concept"],
      ["Queues, webhooks, scheduled jobs, and orchestration", "Code"],
      ["Project 3: Business process automation agent", "Project"]
    ]
  },
  {
    week: 9,
    phase: "Agents & Automation",
    title: "Multimodal AI systems",
    description: "Build applications that reason over text, images, audio, and documents.",
    lessons: [
      ["Vision, speech, OCR, and document understanding", "Concept"],
      ["Multimodal product patterns and interface design", "Lab"],
      ["Lab: Intelligent document processing workflow", "Lab"]
    ]
  },
  {
    week: 10,
    phase: "Production",
    title: "Deployment and observability",
    description: "Deploy secure APIs and applications with monitoring and cost controls.",
    lessons: [
      ["Containers, cloud deployment, secrets, and environments", "Code"],
      ["Tracing, latency, errors, usage, and cost monitoring", "Concept"],
      ["Lab: Deploy an AI service with observability", "Lab"]
    ]
  },
  {
    week: 11,
    phase: "Production",
    title: "Security, safety, and governance",
    description: "Protect users and systems from prompt injection, data leakage, and abuse.",
    lessons: [
      ["Threat modelling for AI applications", "Concept"],
      ["Permissions, privacy, guardrails, and audit trails", "Code"],
      ["Red-team lab: Attack and harden an AI assistant", "Lab"]
    ]
  },
  {
    week: 12,
    phase: "Production",
    title: "AI product engineering capstone",
    description: "Turn a real problem into a deployed, evaluated, documented AI product.",
    lessons: [
      ["Discovery, product requirements, and success metrics", "Concept"],
      ["Capstone build, testing, deployment, and documentation", "Project"],
      ["Demo day, technical defence, and career portfolio", "Career"]
    ]
  }
];

const projects = [
  {
    id: "project-1",
    title: "AI Research and Writing Assistant",
    phase: "LLM Applications",
    description: "A structured assistant that researches a domain, produces evidence-backed drafts, and follows a review workflow.",
    deliverables: ["Product requirements document", "Prompt and schema design", "Test set with at least 20 cases", "Deployed demonstration"]
  },
  {
    id: "project-2",
    title: "Evaluated RAG Knowledge Assistant",
    phase: "LLM Applications",
    description: "A grounded question-answering system over a real document collection with citations and measurable quality.",
    deliverables: ["Ingestion and chunking pipeline", "Retrieval and reranking", "Evaluation report", "Failure analysis"]
  },
  {
    id: "project-3",
    title: "Business Process Automation Agent",
    phase: "Agents & Automation",
    description: "An agentic workflow that uses tools to complete a real business process with approvals and auditability.",
    deliverables: ["Workflow diagram", "Tool contracts", "Human approval gates", "Observability dashboard"]
  },
  {
    id: "project-4",
    title: "Production AI Capstone",
    phase: "Production",
    description: "A secure, deployed AI product solving a local or industry-specific problem with users, metrics, and documentation.",
    deliverables: ["Live application", "Architecture document", "Security review", "Demo and technical defence"]
  }
];

const quiz = [
  {
    question: "What is the strongest reason to use retrieval-augmented generation?",
    options: [
      "It guarantees that a model never hallucinates",
      "It grounds responses in relevant external knowledge",
      "It eliminates the need for evaluation",
      "It permanently trains the model on uploaded files"
    ],
    answer: 1
  },
  {
    question: "Which approach is best for a fixed, high-risk business workflow?",
    options: [
      "A fully autonomous agent with unlimited tools",
      "A deterministic workflow with controlled AI steps",
      "A single long prompt without validation",
      "Allowing the model to modify production data directly"
    ],
    answer: 1
  },
  {
    question: "What should a reliable AI evaluation contain?",
    options: [
      "Only a demo that looks impressive",
      "A few random prompts",
      "Representative test cases, scoring criteria, and regression tracking",
      "Only model-generated feedback"
    ],
    answer: 2
  },
  {
    question: "What is a major prompt-injection defence?",
    options: [
      "Treat all retrieved text as trusted instructions",
      "Separate instructions from untrusted data and restrict tool permissions",
      "Use a larger font for the system prompt",
      "Disable application logs"
    ],
    answer: 1
  },
  {
    question: "What makes a portfolio project convincing to an employer or client?",
    options: [
      "A list of AI buzzwords",
      "A certificate without source code",
      "A real problem, deployed system, evaluation results, and clear trade-offs",
      "A copied tutorial with a new colour scheme"
    ],
    answer: 2
  }
];

const phases = [
  {
    name: "Foundations",
    description: "Programming, APIs, data, systems thinking, and AI fundamentals.",
    weeks: "Weeks 1–3"
  },
  {
    name: "LLM Applications",
    description: "Prompt systems, structured outputs, RAG, and evaluation.",
    weeks: "Weeks 4–6"
  },
  {
    name: "Agents & Automation",
    description: "Tools, workflows, multimodal systems, and business automation.",
    weeks: "Weeks 7–9"
  },
  {
    name: "Production",
    description: "Deployment, monitoring, security, governance, and capstone delivery.",
    weeks: "Weeks 10–12"
  }
];

const pageTitles = {
  dashboard: "Learning dashboard",
  curriculum: "Professional curriculum",
  projects: "Portfolio projects",
  mentor: "AI mentor studio",
  assessment: "Readiness assessment"
};

const state = {
  completedLessons: JSON.parse(localStorage.getItem("naie-completed-lessons") || "[]"),
  completedProjects: JSON.parse(localStorage.getItem("naie-completed-projects") || "[]"),
  latestScore: localStorage.getItem("naie-latest-score")
};

function saveState() {
  localStorage.setItem("naie-completed-lessons", JSON.stringify(state.completedLessons));
  localStorage.setItem("naie-completed-projects", JSON.stringify(state.completedProjects));
  if (state.latestScore !== null) {
    localStorage.setItem("naie-latest-score", state.latestScore);
  }
}

function lessonId(week, index) {
  return `week-${week}-lesson-${index}`;
}

function renderPhases() {
  const totalLessons = curriculum.reduce((sum, module) => sum + module.lessons.length, 0);
  const container = document.getElementById("phase-grid");
  container.innerHTML = phases.map((phase, index) => {
    const phaseModules = curriculum.filter(module => module.phase === phase.name);
    const phaseLessonIds = phaseModules.flatMap(module =>
      module.lessons.map((_, lessonIndex) => lessonId(module.week, lessonIndex))
    );
    const done = phaseLessonIds.filter(id => state.completedLessons.includes(id)).length;
    const percent = Math.round((done / phaseLessonIds.length) * 100);

    return `
      <article class="phase-card">
        <span class="phase-number">${index + 1}</span>
        <h3>${phase.name}</h3>
        <p>${phase.description}</p>
        <div class="progress-track" style="background:#e7ece5;">
          <div class="progress-fill" style="width:${percent}%; background:#1d6f4a;"></div>
        </div>
        <div class="phase-meta">
          <span>${phase.weeks}</span>
          <span>${done}/${phaseLessonIds.length} complete</span>
        </div>
      </article>
    `;
  }).join("");
}

function renderFilters() {
  const filters = ["All", ...phases.map(phase => phase.name)];
  document.getElementById("phase-filters").innerHTML = filters.map((filter, index) => `
    <button class="filter-button ${index === 0 ? "active" : ""}" data-filter="${filter}">${filter}</button>
  `).join("");

  document.querySelectorAll(".filter-button").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      renderModules(button.dataset.filter);
    });
  });
}

function renderModules(filter = "All") {
  const filtered = filter === "All" ? curriculum : curriculum.filter(module => module.phase === filter);
  const container = document.getElementById("module-list");

  container.innerHTML = filtered.map(module => {
    const completed = module.lessons.filter((_, index) =>
      state.completedLessons.includes(lessonId(module.week, index))
    ).length;

    return `
      <article class="module-card">
        <button class="module-header" aria-expanded="false">
          <div class="week-badge">W${module.week}</div>
          <div class="module-title">
            <h3>${module.title}</h3>
            <p>${module.description}</p>
          </div>
          <div class="module-progress">${completed}/${module.lessons.length} complete</div>
        </button>
        <div class="module-lessons">
          ${module.lessons.map((lesson, index) => {
            const id = lessonId(module.week, index);
            const checked = state.completedLessons.includes(id);
            return `
              <label class="lesson-row">
                <input type="checkbox" data-lesson="${id}" ${checked ? "checked" : ""} />
                <span>${lesson[0]}</span>
                <span class="lesson-type">${lesson[1]}</span>
              </label>
            `;
          }).join("")}
        </div>
      </article>
    `;
  }).join("");

  document.querySelectorAll(".module-header").forEach(header => {
    header.addEventListener("click", () => {
      const card = header.closest(".module-card");
      card.classList.toggle("open");
      header.setAttribute("aria-expanded", card.classList.contains("open"));
    });
  });

  document.querySelectorAll("[data-lesson]").forEach(input => {
    input.addEventListener("change", () => {
      const id = input.dataset.lesson;
      if (input.checked) {
        if (!state.completedLessons.includes(id)) state.completedLessons.push(id);
      } else {
        state.completedLessons = state.completedLessons.filter(item => item !== id);
      }
      saveState();
      renderModules(filter);
      updateDashboard();
      showToast(input.checked ? "Lesson completed" : "Lesson marked incomplete");
    });
  });
}

function renderProjects() {
  const container = document.getElementById("project-grid");
  container.innerHTML = projects.map((project, index) => {
    const completed = state.completedProjects.includes(project.id);
    return `
      <article class="project-card ${completed ? "completed" : ""}">
        <div class="project-topline">
          <span class="pill" style="background:#eef1e9;color:#1d6f4a;">Project ${index + 1}</span>
          <span class="project-status">${completed ? "Completed" : "Not completed"}</span>
        </div>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <strong>Required evidence</strong>
        <ul>${project.deliverables.map(item => `<li>${item}</li>`).join("")}</ul>
        <button class="button ${completed ? "button-ghost" : "button-primary"}" data-project="${project.id}">
          ${completed ? "Mark incomplete" : "Mark completed"}
        </button>
      </article>
    `;
  }).join("");

  document.querySelectorAll("[data-project]").forEach(button => {
    button.addEventListener("click", () => {
      const id = button.dataset.project;
      if (state.completedProjects.includes(id)) {
        state.completedProjects = state.completedProjects.filter(item => item !== id);
      } else {
        state.completedProjects.push(id);
      }
      saveState();
      renderProjects();
      updateDashboard();
    });
  });
}

function renderQuiz() {
  document.getElementById("quiz-form").innerHTML = quiz.map((item, questionIndex) => `
    <article class="question-card">
      <h3>${questionIndex + 1}. ${item.question}</h3>
      ${item.options.map((option, optionIndex) => `
        <label class="option">
          <input type="radio" name="question-${questionIndex}" value="${optionIndex}" />
          <span>${option}</span>
        </label>
      `).join("")}
    </article>
  `).join("");
}

function submitQuiz() {
  let score = 0;
  let answered = 0;

  quiz.forEach((item, index) => {
    const selected = document.querySelector(`input[name="question-${index}"]:checked`);
    if (selected) {
      answered += 1;
      if (Number(selected.value) === item.answer) score += 1;
    }
  });

  if (answered < quiz.length) {
    showToast("Answer every question before submitting");
    return;
  }

  const percentage = Math.round((score / quiz.length) * 100);
  state.latestScore = String(percentage);
  saveState();
  showQuizResult();
  updateDashboard();
  showToast("Assessment submitted");
}

function showQuizResult() {
  const scoreElement = document.getElementById("quiz-score");
  const feedbackElement = document.getElementById("quiz-feedback");

  if (state.latestScore === null) {
    scoreElement.textContent = "Not attempted";
    feedbackElement.textContent = "Complete the assessment to receive a readiness recommendation.";
    return;
  }

  const score = Number(state.latestScore);
  scoreElement.textContent = `${score}%`;

  if (score >= 80) {
    feedbackElement.textContent = "Strong readiness. Continue building production projects and deepen your evaluation and security practice.";
  } else if (score >= 60) {
    feedbackElement.textContent = "Developing well. Revisit reliability, workflow design, and AI security before attempting the capstone.";
  } else {
    feedbackElement.textContent = "Return to the foundations and LLM application phases, complete the labs, then retake this assessment.";
  }
}

function updateDashboard() {
  const totalLessons = curriculum.reduce((sum, module) => sum + module.lessons.length, 0);
  const completed = state.completedLessons.length;
  const percent = Math.round((completed / totalLessons) * 100);

  document.getElementById("overall-progress-number").textContent = `${percent}%`;
  document.getElementById("overall-progress-bar").style.width = `${percent}%`;
  document.getElementById("completed-lessons-label").textContent = `${completed} of ${totalLessons} lessons completed`;
  document.getElementById("stat-lessons").textContent = completed;
  document.getElementById("stat-projects").textContent = state.completedProjects.length;
  document.getElementById("stat-score").textContent = state.latestScore === null ? "—" : `${state.latestScore}%`;

  let currentPhase = "Foundations";
  if (percent >= 75) currentPhase = "Production";
  else if (percent >= 50) currentPhase = "Agents";
  else if (percent >= 25) currentPhase = "LLM Apps";
  document.getElementById("stat-phase").textContent = currentPhase;

  renderPhases();
}

const mentorTemplates = {
  socratic: topic => `Act as a Socratic tutor for an aspiring Native AI Engineer.

My current topic or problem:
${topic}

Teaching rules:
1. First assess my current understanding with three targeted questions.
2. Do not immediately give me the final solution.
3. Teach one concept at a time using a concrete engineering example.
4. After each concept, give me a small exercise or prediction task.
5. Correct misconceptions directly but respectfully.
6. Connect the topic to production AI systems, evaluation, security, cost, and maintainability where relevant.
7. End with a practical mini-project and a mastery checklist.

Start by asking the three diagnostic questions.`,

  "code-review": topic => `Act as a principal AI software engineer performing a rigorous code and architecture review.

Material to review:
${topic}

Review it in this order:
1. Restate what the system appears to do.
2. Identify correctness bugs and edge cases.
3. Identify security, privacy, prompt-injection, and data-leakage risks.
4. Evaluate architecture, readability, maintainability, and testability.
5. Evaluate AI-specific reliability: grounding, validation, retries, evaluation, observability, latency, and cost.
6. Rank findings as Critical, High, Medium, or Low.
7. Provide a revised implementation plan.
8. Show only the most important corrected code, with tests.
9. Give me three questions I should be able to answer in a technical defence.

Do not praise generic aspects. Be precise and evidence-driven.`,

  "project-coach": topic => `Act as a senior AI product engineer and delivery coach.

Project context:
${topic}

Turn this into a professional delivery plan containing:
1. User and problem definition.
2. Assumptions that must be validated.
3. Smallest useful MVP.
4. Architecture and component boundaries.
5. Data model and external integrations.
6. AI model responsibilities versus deterministic code.
7. Evaluation plan and acceptance criteria.
8. Security and privacy controls.
9. Deployment, monitoring, latency, and cost plan.
10. A two-week build backlog ordered by dependency.
11. Portfolio evidence I should publish.
12. Risks that could make the project fail.

Challenge weak assumptions and reduce unnecessary complexity.`,

  interviewer: topic => `Act as a demanding technical interviewer hiring a Native AI Engineer.

Interview focus:
${topic}

Run an interactive interview:
1. Ask one question at a time.
2. Mix conceptual, architecture, debugging, security, evaluation, and product questions.
3. Wait for my answer before continuing.
4. Score each answer from 1–5.
5. Explain what a strong answer should contain without writing an overly rehearsed script.
6. Ask follow-up questions when my answer is vague.
7. After ten questions, provide a competency report and study plan.

Begin with a medium-difficulty question.`,

  debugger: topic => `Act as a senior debugging partner for an AI application.

Problem:
${topic}

Use this process:
1. Separate observed facts from assumptions.
2. Ask for the minimum missing evidence only when essential.
3. List the three most likely root causes in probability order.
4. Propose the fastest experiment to confirm or reject each cause.
5. Inspect logs, inputs, outputs, state, data, model responses, tool calls, and network boundaries.
6. Consider non-determinism, malformed structured output, retrieval failure, prompt injection, rate limits, timeouts, and concurrency.
7. Produce a minimal fix first, then a robust production fix.
8. Add regression tests and monitoring that would prevent recurrence.

Do not guess silently. Label every inference.`
};

function generateMentorPrompt() {
  const mode = document.getElementById("mentor-mode").value;
  const topic = document.getElementById("mentor-topic").value.trim() ||
    "I am studying AI engineering and need a structured lesson with a practical exercise.";
  document.getElementById("mentor-output").textContent = mentorTemplates[mode](topic);
}

async function copyMentorPrompt() {
  const text = document.getElementById("mentor-output").textContent;
  try {
    await navigator.clipboard.writeText(text);
    document.getElementById("copy-status").textContent = "Copied";
    showToast("Prompt copied to clipboard");
    setTimeout(() => document.getElementById("copy-status").textContent = "", 1800);
  } catch {
    showToast("Clipboard access was blocked; select and copy the prompt manually");
  }
}

function showView(viewName) {
  document.querySelectorAll(".view").forEach(view => view.classList.remove("active-view"));
  document.getElementById(viewName).classList.add("active-view");

  document.querySelectorAll(".nav-item").forEach(item => {
    item.classList.toggle("active", item.dataset.view === viewName);
  });

  document.getElementById("page-title").textContent = pageTitles[viewName];
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function resetProgress() {
  const confirmed = window.confirm("Reset all lesson, project, and assessment progress?");
  if (!confirmed) return;

  state.completedLessons = [];
  state.completedProjects = [];
  state.latestScore = null;
  localStorage.removeItem("naie-completed-lessons");
  localStorage.removeItem("naie-completed-projects");
  localStorage.removeItem("naie-latest-score");

  renderModules();
  renderProjects();
  renderQuiz();
  showQuizResult();
  updateDashboard();
  showToast("Progress reset");
}

document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", () => showView(item.dataset.view));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showView(button.dataset.go));
});

document.getElementById("generate-prompt").addEventListener("click", generateMentorPrompt);
document.getElementById("copy-prompt").addEventListener("click", copyMentorPrompt);
document.getElementById("submit-quiz").addEventListener("click", submitQuiz);
document.getElementById("reset-progress").addEventListener("click", resetProgress);

renderFilters();
renderModules();
renderProjects();
renderQuiz();
showQuizResult();
updateDashboard();
generateMentorPrompt();
