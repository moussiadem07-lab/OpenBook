
const grid = document.getElementById("all-books");
const search = document.getElementById("searchInput");
const filter = document.getElementById("categoryFilter");
const count = document.getElementById("book-count");

function renderBooks() {
  const query = search.value.toLowerCase().trim();
  const category = filter.value;

  const results = BOOKS.filter(book => {
    const matchesCategory =
      category === "all" || book.category === category;

    const searchableText = [
      book.title,
      book.author,
      book.category,
      book.description
    ].join(" ").toLowerCase();

    return matchesCategory && searchableText.includes(query);
  });

  count.textContent = `${results.length} livre(s) trouvé(s)`;

  if (results.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>Aucun livre trouvé</h3>
        <p>Essayez un autre titre, auteur ou catégorie.</p>
      </div>`;
    return;
  }

  grid.innerHTML = results.map(book => card(book)).join("");
}

search.addEventListener("input", renderBooks);
filter.addEventListener("change", renderBooks);

renderBooks();
