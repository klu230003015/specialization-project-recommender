const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const goalChips = document.querySelectorAll(".goal-chip");
const trackTitle = document.querySelector("#trackTitle");
const trackSummary = document.querySelector("#trackSummary");
const trackTasks = document.querySelector("#trackTasks");
const specializationSelect = document.querySelector("#specialization");
const resourceLevelSelect = document.querySelector("#resourceLevel");
const projectName = document.querySelector("#projectName");
const projectPitch = document.querySelector("#projectPitch");
const resourceList = document.querySelector("#resourceList");
const executionList = document.querySelector("#executionList");
const streakTiles = document.querySelectorAll(".day-tile");
const streakCount = document.querySelector("#streakCount");
const checklistInputs = document.querySelectorAll(".check-item input");
const meterFill = document.querySelector("#meterFill");
const meterCopy = document.querySelector("#meterCopy");
const scoreValue = document.querySelector("#scoreValue");

const tracks = {
  frontend: {
    title: "Frontend Core Sprint",
    summary: "Build a strong base in HTML, CSS, and JavaScript by completing one polished interface and one interactive feature.",
    tasks: [
      "Write semantic page structure and accessible navigation",
      "Create responsive layouts with reusable CSS patterns",
      "Add one useful JavaScript interaction with validation",
      "Refine final output for portfolio presentation"
    ],
    score: 72
  },
  portfolio: {
    title: "Portfolio Upgrade Sprint",
    summary: "Focus on transforming your existing work into cleaner, stronger, recruiter-ready presentation pieces.",
    tasks: [
      "Audit your best project and improve readability",
      "Add project descriptions that explain your role clearly",
      "Polish visual hierarchy and spacing",
      "Publish your improved project with a concise README"
    ],
    score: 81
  },
  interview: {
    title: "Interview Prep Sprint",
    summary: "Prepare for frontend internship questions by practicing small UI tasks and explaining your implementation choices.",
    tasks: [
      "Solve one timed HTML and CSS interface task",
      "Build a mini JavaScript feature from scratch",
      "Practice explaining your file structure and design choices",
      "Package one final project for GitHub submission"
    ],
    score: 76
  }
};

const recommendations = {
  frontend: {
    basic: {
      name: "Interactive Frontend Challenge Hub",
      pitch: "Build a dashboard that suggests mini coding challenges, tracks completion, and helps learners organize project practice.",
      resources: [
        "VS Code or any code editor",
        "HTML, CSS, and JavaScript",
        "Free icons and browser dev tools"
      ],
      steps: [
        "Sketch the user flow and content blocks",
        "Build the structure with semantic HTML",
        "Add responsive styling and one useful interaction",
        "Write a short README and publish it on GitHub"
      ]
    },
    moderate: {
      name: "Portfolio Project Planner",
      pitch: "Create a web app that lets students pick a frontend specialization and receive recommended project paths with deadlines.",
      resources: [
        "Code editor and GitHub",
        "Figma or Excalidraw for quick wireframes",
        "Netlify or GitHub Pages for deployment"
      ],
      steps: [
        "Design two user flows for beginner and intermediate learners",
        "Build reusable cards, filters, and progress blocks",
        "Use JavaScript to update project suggestions dynamically",
        "Deploy the app and document your design decisions"
      ]
    },
    advanced: {
      name: "Frontend Career Sprint Manager",
      pitch: "Build a polished planning app that maps skills, resources, and timeline into a customized build roadmap for internship seekers.",
      resources: [
        "Editor, GitHub, and deployment platform",
        "Component planning in Figma",
        "Analytics or local storage for richer UX"
      ],
      steps: [
        "Plan multiple recommendation states and edge cases",
        "Create a stronger dashboard layout with adaptive cards",
        "Persist planner choices and progress locally",
        "Package it like a product case study in your README"
      ]
    }
  },
  uiux: {
    basic: {
      name: "UI Inspiration Board",
      pitch: "Create a curated interface board where learners explore screen patterns and save layout ideas for future projects.",
      resources: [
        "Browser, code editor, and free inspiration sources",
        "HTML and CSS for layout galleries",
        "JavaScript for saved-state interactions"
      ],
      steps: [
        "Define the sections users browse most often",
        "Design clean cards for patterns and notes",
        "Add filtering or bookmarking interaction",
        "Present the project as a UI research tool"
      ]
    },
    moderate: {
      name: "Case Study Generator",
      pitch: "Build an app that helps students turn design work into structured case-study pages with sections, prompts, and preview blocks.",
      resources: [
        "Figma for mock planning",
        "Code editor and typography assets",
        "GitHub Pages for a live demo"
      ],
      steps: [
        "Map the ideal case-study structure",
        "Build responsive editor and preview sections",
        "Use JavaScript to swap templates and prompts",
        "Deploy with a polished visual identity"
      ]
    },
    advanced: {
      name: "Design Review Workspace",
      pitch: "Create a product-style interface where designers review screens, rate usability, and capture improvement tasks.",
      resources: [
        "Design references and wireframing tool",
        "Frontend stack with polished styling",
        "Local storage for saved review sessions"
      ],
      steps: [
        "Plan the review workflow from input to output",
        "Design a dashboard with strong hierarchy",
        "Add stateful scoring and note-taking interactions",
        "Document the UX problem and solution in depth"
      ]
    }
  },
  fullstack: {
    basic: {
      name: "Project Request Tracker UI",
      pitch: "Build the frontend for a student project request tracker where users can submit ideas, assign priority, and view progress.",
      resources: [
        "Code editor and GitHub",
        "HTML, CSS, and JavaScript",
        "Optional mock JSON data"
      ],
      steps: [
        "Define form, list, and status card screens",
        "Build a clean submission and listing interface",
        "Use JavaScript to render mock request items",
        "Explain how the UI could connect to a backend later"
      ]
    },
    moderate: {
      name: "Learning Resource Dashboard",
      pitch: "Create a dashboard that groups curated resources, project stages, and progress tracking for students learning full stack basics.",
      resources: [
        "Code editor, GitHub, and deployment",
        "Mock data objects for categories and resources",
        "Optional API planning notes"
      ],
      steps: [
        "Design information architecture for resources and goals",
        "Build cards, tabs, and progress widgets",
        "Use JavaScript to switch data sets dynamically",
        "Document the future backend idea in the README"
      ]
    },
    advanced: {
      name: "Internship Prep Command Center",
      pitch: "Build a richer dashboard that combines project planning, resources, statuses, and user actions in one app-style experience.",
      resources: [
        "Editor, GitHub, and hosting",
        "Structured mock data and local storage",
        "A documented API-ready data model"
      ],
      steps: [
        "Plan data structures for roles, projects, and resources",
        "Build dashboard panels with multiple UI states",
        "Add filters, counts, and persistent selections",
        "Frame it as a scalable product concept for recruiters"
      ]
    }
  }
};

function updateScore(value) {
  scoreValue.textContent = `${value}%`;
  const ring = document.querySelector(".score-ring");
  if (ring) {
    ring.style.background = `radial-gradient(circle at center, var(--surface-strong) 58%, transparent 60%), conic-gradient(var(--accent) 0 ${value}%, rgba(21, 108, 113, 0.14) ${value}% 100%)`;
  }
}

function updateRecommendation() {
  if (!specializationSelect || !resourceLevelSelect) {
    return;
  }

  const specialization = specializationSelect.value;
  const resourceLevel = resourceLevelSelect.value;
  const recommendation = recommendations[specialization][resourceLevel];

  projectName.textContent = recommendation.name;
  projectPitch.textContent = recommendation.pitch;
  resourceList.innerHTML = recommendation.resources.map((item) => `<li>${item}</li>`).join("");
  executionList.innerHTML = recommendation.steps.map((item) => `<li>${item}</li>`).join("");
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    siteNav.classList.toggle("is-open");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    });
  });
}

goalChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const key = chip.dataset.track;
    const selectedTrack = tracks[key];

    goalChips.forEach((item) => item.classList.remove("is-active"));
    chip.classList.add("is-active");

    trackTitle.textContent = selectedTrack.title;
    trackSummary.textContent = selectedTrack.summary;
    trackTasks.innerHTML = selectedTrack.tasks.map((task) => `<li>${task}</li>`).join("");
    updateScore(selectedTrack.score);
  });
});

streakTiles.forEach((tile) => {
  tile.addEventListener("click", () => {
    tile.classList.toggle("is-done");
    const activeCount = document.querySelectorAll(".day-tile.is-done").length;
    streakCount.textContent = String(activeCount);
  });
});

function updateMeter() {
  const checkedCount = [...checklistInputs].filter((input) => input.checked).length;
  const percentage = Math.round((checkedCount / checklistInputs.length) * 100);

  meterFill.style.width = `${percentage}%`;
  meterCopy.textContent = `${percentage}% complete. ${percentage >= 75 ? "This project already feels strong and recruiter-ready." : "Add more product depth to make the project stand out."}`;
}

checklistInputs.forEach((input) => {
  input.addEventListener("change", updateMeter);
});

if (specializationSelect && resourceLevelSelect) {
  specializationSelect.addEventListener("change", updateRecommendation);
  resourceLevelSelect.addEventListener("change", updateRecommendation);
}

updateMeter();
updateRecommendation();
