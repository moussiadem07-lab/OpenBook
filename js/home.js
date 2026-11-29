
const featuredContainer = document.getElementById("featured-books");

if (featuredContainer && Array.isArray(window.BOOKS)) {
  featuredContainer.innerHTML = window.BOOKS
    .slice(0, 4)
    .map(book => card(book))
    .join("");
}
