
const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const book = window.BOOKS.find(item => item.id === id);
const root = document.getElementById("reader-root");

const WORDS_PER_PAGE = 350;
let pages = [];
let currentPage = 0;
let fontSize = 1.08;

function splitIntoPages(content) {
  const words = content.trim().split(/\s+/);
  const result = [];

  for (let i = 0; i < words.length; i += WORDS_PER_PAGE) {
    result.push(words.slice(i, i + WORDS_PER_PAGE).join(" "));
  }

  return result.length ? result : ["Contenu indisponible."];
}

function renderPage() {
  const readerText = document.getElementById("readerText");
  const pageNumber = document.getElementById("pageNumber");
  const progress = document.getElementById("readingProgress");
  const previous = document.getElementById("previousPage");
  const next = document.getElementById("nextPage");

  readerText.textContent = pages[currentPage];
  readerText.style.fontSize = fontSize + "rem";

  pageNumber.textContent = `Page ${currentPage + 1} / ${pages.length}`;
  progress.style.width = ((currentPage + 1) / pages.length * 100) + "%";

  previous.disabled = currentPage === 0;
  next.disabled = currentPage === pages.length - 1;

  localStorage.setItem("openbook_progress_" + book.id, currentPage);
}

if (!book) {
  root.innerHTML = `
    <div class="empty-state">
      <h2>Livre introuvable</h2>
      <a href="books.html">Retour au catalogue</a>
    </div>`;
} else {
  document.title = "Lecture : " + book.title;

  pages = splitIntoPages(book.content);

  const savedPage = Number(
    localStorage.getItem("openbook_progress_" + book.id) || 0
  );

  currentPage = Math.min(Math.max(savedPage, 0), pages.length - 1);

  root.innerHTML = `
    <div class="reader-tools">
      <a href="book.html?id=${book.id}" class="btn btn-outline-dark">
        ← Fiche du livre
      </a>

      <div class="d-flex gap-2">
        <button class="btn btn-outline-dark btn-sm" id="smaller">A−</button>
        <button class="btn btn-outline-dark btn-sm" id="larger">A+</button>
      </div>
    </div>

    <article class="reader-paper">
      <span class="tag">${book.category}</span>
      <h1 class="mt-3">${book.title}</h1>
      <p class="text-center text-secondary">Par ${book.author}</p>

      <div class="progress mb-3" style="height:6px">
        <div id="readingProgress" class="progress-bar"
             role="progressbar" style="width:0%"></div>
      </div>

      <div class="d-flex justify-content-between align-items-center mb-4">
        <button id="previousPage" class="btn btn-outline-dark btn-sm">
          ← Précédente
        </button>
        <span id="pageNumber" class="small text-secondary"></span>
        <button id="nextPage" class="btn btn-accent btn-sm">
          Suivante →
        </button>
      </div>

      <hr>
      <div class="reader-content" id="readerText"></div>
      <hr>

      <div class="d-flex justify-content-between align-items-center">
        <button id="previousPageBottom" class="btn btn-outline-dark btn-sm">
          ← Précédente
        </button>
        <a href="books.html" class="btn btn-outline-dark btn-sm">
          Catalogue
        </a>
        <button id="nextPageBottom" class="btn btn-accent btn-sm">
          Suivante →
        </button>
      </div>
    </article>
  `;

  document.getElementById("previousPage").onclick = () => {
    if (currentPage > 0) {
      currentPage--;
      renderPage();
    }
  };

  document.getElementById("nextPage").onclick = () => {
    if (currentPage < pages.length - 1) {
      currentPage++;
      renderPage();
    }
  };

  document.getElementById("previousPageBottom").onclick = () => {
    if (currentPage > 0) {
      currentPage--;
      renderPage();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  document.getElementById("nextPageBottom").onclick = () => {
    if (currentPage < pages.length - 1) {
      currentPage++;
      renderPage();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  document.getElementById("larger").onclick = () => {
    fontSize = Math.min(1.7, fontSize + 0.1);
    renderPage();
  };

  document.getElementById("smaller").onclick = () => {
    fontSize = Math.max(0.85, fontSize - 0.1);
    renderPage();
  };

  renderPage();
}
