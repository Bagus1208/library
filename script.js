const example = {
  id: "fadslfas",
  title: "dasfsadf",
  author: "fasdfsd",
  pages: 34324,
  status: "read",
};

let myLibrary = [];

const addBookModal = document.getElementById("addBookModal");
const openAddBookModal = document.getElementById("openAddBookModal");
const addBookSumbit = document.getElementById("addBookSubmit");
const cancel = document.getElementById("cancel");
const bookWrapper = document.querySelector(".list-book-wrapper");
const form = document.getElementById("addBookForm");

function Book(id, title, author, pages, status) {
  this.id = id;
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.status = status;
}

function addBookToLibrary(id, title, author, pages, status) {
  let book = new Book(id, title, author, pages, status);
  myLibrary.push(book);
  renderBooks();
}

function renderBooks() {
  bookWrapper.innerHTML = "";

  for (let i = 0; i < myLibrary.length; i++) {
    let book = myLibrary[i];

    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card");
    bookCard.id = book.id;
    bookCard.style.borderColor =
      book.status === "unread" ? "var(--unread-color)" : "var(--read-color)";

    const bookTitle = document.createElement("h3");
    bookTitle.textContent = book.title;

    const bookInfo = document.createElement("div");
    bookInfo.classList.add("book-info");

    for (let [key, value] of Object.entries(book)) {
      if (!["author", "pages", "status"].includes(key)) {
        continue;
      }

      key = key.charAt(0).toUpperCase() + key.slice(1);

      const info = document.createElement("p");
      info.textContent = `${key}:\t${value}`;

      bookInfo.appendChild(info);
    }

    const action = document.createElement("div");
    action.classList.add("action");

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.id = "remove";

    const changeStatusButton = document.createElement("button");
    changeStatusButton.textContent = `Change to ${book.status === "unread" ? "read" : "unread"}`;
    changeStatusButton.id = "changeStatus";

    action.appendChild(changeStatusButton);
    action.appendChild(removeButton);

    bookCard.appendChild(bookTitle);
    bookCard.appendChild(bookInfo);
    bookCard.appendChild(action);

    bookWrapper.appendChild(bookCard);
  }
}

function removeBook(id) {
  myLibrary = myLibrary.filter((book) => {
    return book.id !== id;
  });
  
  const book = document.getElementById(id);
  book.remove();
}

function changeBookStatus(id) {
  const book = myLibrary.find((book) => {
    return book.id === id;
  });

  book.status = book.status === "unread" ? "read" : "unread";

  const bookCard = document.getElementById(id);
  bookCard.style.borderColor =
    book.status === "unread" ? "var(--unread-color)" : "var(--read-color)";

  renderBooks();
}

openAddBookModal.addEventListener("click", () => {
  addBookModal.showModal();
});

cancel.addEventListener("click", () => {
  addBookModal.close();
  form.reset();
});

addBookModal.addEventListener("click", (event) => {
  if (event.target === addBookModal) {
    addBookModal.close();
    form.reset();
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const title = formData.get("book-title");
  const author = formData.get("book-author");
  const pages = Number(formData.get("book-pages"));
  const status = formData.get("status");
  console.log("isi status = ", formData.get("status"));
  const id = crypto.randomUUID();

  addBookToLibrary(id, title, author, pages, status);

  form.reset();
  addBookModal.close();
});

bookWrapper.addEventListener("click", (event) => {
  event.preventDefault();

  const changeStatusButton = event.target.closest("#changeStatus");
  const removeButton = event.target.closest("#remove");

  console.log("ini isi dari changeStatusButton = ", changeStatusButton);

  console.log("ini isi dari removeButton = ", removeButton);

  if (changeStatusButton) {
    const card = changeStatusButton.closest(".book-card");
    console.log("ini isi dari card di changeStatusButton = ", card);
    console.log("ini isi dataset id di changeStatusButton = ", card.id);
    changeBookStatus(card.id);
    renderBooks();
    return;
  }

  if (removeButton) {
    const card = removeButton.closest(".book-card");
    console.log("ini isi dari card di removeButton = ", card);
    console.log("ini isi dataset id di removeButton = ", card.id);
    removeBook(card.id);
    return;
  }
});
