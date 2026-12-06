const libraryContainer = document.querySelector(".library-container");
const form = document.querySelector("form");
const bookNameInput = document.querySelector("#book-name");
const bookAuthorInput = document.querySelector("#book-author");
const bookYearInput = document.querySelector("#book-year");
const bookGenreInput = document.querySelector("#book-genre");

const library = [];

class Book {
    static className = "book";
    static readClassName = "book read";
    static unreadClassName = "book";

    constructor(name, author, year, genre) {
        this.id = crypto.randomUUID();
        this.name = name;
        this.author = author;
        this.year = year;
        this.genre = genre;
        this.hasRead = false;
    }

    static findById(id) {
        return function (book) {
            return book.id === id;
        };
    }

    toggleHasRead() {
        this.hasRead = !this.hasRead;
    }
}

function bookClickHandler(e) {
    const bookElement = e.currentTarget;
    const book = library.find(Book.findById(bookElement.dataset.id));

    book.toggleHasRead();

    bookElement.className = book.hasRead
        ? Book.readClassName
        : Book.unreadClassName;
}

function bookDoubleClickHandler(e) {
    const bookElement = e.currentTarget;

    library.splice(library.findIndex(Book.findById(bookElement.dataset.id)), 1);

    libraryContainer.removeChild(bookElement);
}

function createBookElement(book) {
    const bookElement = document.createElement("div");

    bookElement.className = Book.className;
    bookElement.dataset.id = book.id;
    bookElement.innerText = book.name;

    bookElement.addEventListener("click", bookClickHandler);
    bookElement.addEventListener("dblclick", bookDoubleClickHandler);

    return bookElement;
}

function trimBookData(book) {
    book.name = book.name.trim();
    book.author = book.author.trim();
    book.year = book.year.trim();
    book.genre = book.genre.trim();

    return book;
}

function validateBookData(book) {
    return !(book.name == "" || book.author == "" || book.year == "");
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let book = new Book(
        bookNameInput.value,
        bookAuthorInput.value,
        bookYearInput.value,
        bookGenreInput.value,
    );

    book = trimBookData(book);

    if (validateBookData(book) == false) return;

    library.push(book);

    libraryContainer.appendChild(createBookElement(book));
});
