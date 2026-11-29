
const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const book = window.BOOKS.find(item => item.id === id);
const root = document.getElementById("book-detail");

if (!book) {
  root.innerHTML = `
    <div class="empty-state">
      <h2>Livre introuvable</h2>
      <a href="books.html">Retour à la bibliothèque</a>
    </div>`;
} else {
  document.title = book.title + " | OpenBook";

  const wordCount = book.content.trim().split(/\s+/).length;
  const pageCount = Math.max(1, Math.ceil(wordCount / 350));

  root.innerHTML = `
    <div class="detail-layout">
      <div class="detail-cover">${cover(book)}</div>

      <div class="detail-copy">
        <span class="tag">${book.category} · ${book.year}</span>

        <h1 class="mt-3">${book.title}</h1>
        <p class="text-secondary">Par ${book.author}</p>

        <hr>

        <h5>À propos de ce livre</h5>
        <p class="desc">${book.description}</p>

        <div class="row g-3 my-3">
          <div class="col-6">
            <div class="service-card">
              <h3>${wordCount}</h3>
              <p class="mb-0">Mots</p>
            </div>
          </div>

          <div class="col-6">
            <div class="service-card">
              <h3>${pageCount}</h3>
              <p class="mb-0">Pages estimées</p>
            </div>
          </div>
        </div>

        <p class="small text-secondary">
          Le nombre de pages est estimé selon 350 mots par page.
        </p>

        <div class="d-flex gap-2 flex-wrap mt-4">
          <a class="btn btn-accent" href="reader.html?id=${book.id}">
            Lire le livre →
          </a>

          <a class="btn btn-outline-dark"
             href="reservation.html?book=${book.id}">
            Réserver
          </a>
        </div>
      </div>
    </div>
  `;
}
