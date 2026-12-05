const ARTICLES = [
  {
    id: 1,
    title: "Designing Low-Cognitive-Load Interfaces for Public Services",
    category: "Technology",
    author: "Editorial Desk",
    date: "2026-10-14",
    summary: "How structured typography, plain language, and predictable navigation reduce friction for first-time digital users.",
    content: [
      "Public digital tools often fail not because of backend outages, but because interfaces overwhelm readers with dense jargon and inconsistent layouts.",
      "Applying human-computer interaction principles—such as clear visual hierarchy, 65-character line lengths, and high-contrast controls—ensures essential guidance remains accessible across devices and literacy levels."
    ]
  },
  {
    id: 2,
    title: "Decentralized Data Stewardship in Local Administration",
    category: "Governance",
    author: "Policy Review",
    date: "2026-09-28",
    summary: "Practical lessons on database validation, audit trails, and institutional accountability in high-volume public registries.",
    content: [
      "Reliable public administration depends on clean, verifiable records. When legacy paper archives transition into relational databases, standardized validation rules prevent bottlenecks and protect citizen privacy.",
      "Clear operational documentation empowers frontline staff to maintain data integrity without relying on ad-hoc workarounds."
    ]
  },
  {
    id: 3,
    title: "Community-Led Indicators for Urban Climate Adaptation",
    category: "Sustainability",
    author: "Civic Lab",
    date: "2026-11-05",
    summary: "Bridging neighborhood-level environmental observations with municipal planning through participatory dialogue.",
    content: [
      "Data-sparse neighborhoods rarely appear in top-down municipal models, yet residents observe drainage blockages, waste accumulation, and water shortages daily.",
      "Structured community reporting transforms local observations into actionable evidence that supports collaborative urban resilience."
    ]
  },
  {
    id: 4,
    title: "Structuring Technical Documentation Around User Intent",
    category: "Technology",
    author: "Documentation Practice",
    date: "2026-11-19",
    summary: "Separating onboarding tutorials, task-oriented how-to guides, conceptual explanations, and technical reference specs.",
    content: [
      "Effective documentation meets readers where they are. A newcomer learning a system needs a reproducible tutorial, while an experienced engineer troubleshooting an issue needs concise reference specifications.",
      "Separating these four modes eliminates clutter and turns documentation into a core product asset."
    ]
  }
];

let activeCategory = "All";
let fontScale = 16;

const articleList = document.getElementById("article-list");
const resultsStatus = document.getElementById("results-status");
const searchInput = document.getElementById("search-input");
const modal = document.getElementById("reader-modal");

function estimateReadTime(paragraphs) {
  const words = paragraphs.join(" ").trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

function renderArticles() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = ARTICLES.filter((article) => {
    const matchesCategory = activeCategory === "All" || article.category === activeCategory;
    const matchesQuery =
      article.title.toLowerCase().includes(query) ||
      article.summary.toLowerCase().includes(query) ||
      article.author.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  resultsStatus.textContent = `Showing ${filtered.length} of ${ARTICLES.length} articles`;
  articleList.innerHTML = "";

  filtered.forEach((article) => {
    const readMinutes = estimateReadTime(article.content);
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div>
        <span class="badge">${article.category}</span>
        <h2>${article.title}</h2>
        <p class="meta">${article.author} &bull; ${article.date} &bull; ${readMinutes} min read</p>
        <p>${article.summary}</p>
      </div>
      <button type="button" class="read-btn" data-id="${article.id}">Read Article</button>
    `;
    articleList.appendChild(card);
  });
}

articleList.addEventListener("click", (event) => {
  const btn = event.target.closest(".read-btn");
  if (!btn) return;
  const article = ARTICLES.find((item) => item.id === Number(btn.dataset.id));
  if (!article) return;

  document.getElementById("modal-category").textContent = article.category;
  document.getElementById("modal-title").textContent = article.title;
  document.getElementById("modal-meta").textContent = `${article.author} • ${article.date} • ${estimateReadTime(article.content)} min read`;
  document.getElementById("modal-body").innerHTML = article.content.map((p) => `<p>${p}</p>`).join("");
  modal.showModal();
});

document.getElementById("close-modal").addEventListener("click", () => modal.close());
searchInput.addEventListener("input", renderArticles);

document.querySelectorAll(".pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    activeCategory = pill.dataset.category;
    renderArticles();
  });
});

document.getElementById("font-increase").addEventListener("click", () => {
  fontScale = Math.min(22, fontScale + 2);
  document.documentElement.style.setProperty("--base-font", `${fontScale}px`);
});

document.getElementById("font-decrease").addEventListener("click", () => {
  fontScale = Math.max(14, fontScale - 2);
  document.documentElement.style.setProperty("--base-font", `${fontScale}px`);
});

document.getElementById("font-reset").addEventListener("click", () => {
  fontScale = 16;
  document.documentElement.style.setProperty("--base-font", "16px");
});

document.getElementById("contrast-toggle").addEventListener("click", (event) => {
  const active = document.body.classList.toggle("high-contrast");
  event.currentTarget.setAttribute("aria-pressed", String(active));
});

renderArticles();
