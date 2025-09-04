class Book {
  constructor(title, author, pages, isRead) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = isRead;
  }

  toggleReadStatus() {
    this.isRead = !this.isRead;
  }
}

class Library {
  constructor() {
    this.books = [];
  }

  addBook(book) {
    this.books.push(book);
  }

  removeBook(bookToRemove) {
    const index = this.books.findIndex((book) => book === bookToRemove);
    if (index !== -1) this.books.splice(index, 1);
  }
}

const myLibrary = new Library();

const form = document.querySelector("#book-form");
const libraryContainer = document.querySelector("#library");

const renderLibrary = () => {
  libraryContainer.innerHTML = "";
  myLibrary.books.forEach((book) => {
    const div = document.createElement("div");
    div.textContent = `${book.title} by ${book.author}, ${book.pages} pages, ${
      book.isRead ? "Read" : "Not Read"
    }`;

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle Read";
    toggleBtn.addEventListener("click", () => {
      book.toggleReadStatus();
      renderLibrary();
    });

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => {
      myLibrary.removeBook(book);
      renderLibrary();
    });

    div.appendChild(toggleBtn);
    div.appendChild(removeBtn);
    libraryContainer.appendChild(div);
  });
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.querySelector("#title").value;
  const author = document.querySelector("#author").value;
  const pages = document.querySelector("#pages").value;
  const isRead = document.querySelector("#isRead").checked;

  const newBook = new Book(title, author, pages, isRead);
  myLibrary.addBook(newBook);
  renderLibrary();
  form.reset();
});

async function loadApiBooks(query = "harry potter") {
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(
    query
  )}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    const booksFromApi = data.docs.slice(0, 7);

    booksFromApi.forEach((apiBook) => {
      const title = apiBook.title;
      const author = apiBook.author_name ? apiBook.author_name[0] : "Unknown";
      const pages = apiBook.number_of_pages_median || "N/A";
      const newBook = new Book(title, author, pages, false);
      myLibrary.addBook(newBook);
    });

    renderLibrary();
  } catch (err) {
    console.error("API error:", err);
  }
}

loadApiBooks();
