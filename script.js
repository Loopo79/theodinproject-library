function init() {
    const libraryDisplay = document.querySelector(".library-display");

    const libraryManager = new LibraryManager(new Library(), libraryDisplay);

    const form = document.querySelector("form");
    const bookNameInput = document.querySelector("#book-name");
    const bookAuthorInput = document.querySelector("#book-author");
    const bookYearInput = document.querySelector("#book-year");
    const bookGenreInput = document.querySelector("#book-genre");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const book = new Book(
            bookNameInput.value,
            bookAuthorInput.value,
            bookYearInput.value,
            bookGenreInput.value,
        );

        if (Book.validate(book) == false) return;

        libraryManager.add(book);
    });
}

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

        this.trim();
    }

    static findById(id) {
        return function (book) {
            return book.id === id;
        };
    }

    static validate(book) {
        return !(book.name === "" || book.author === "" || book.year === "");
    }

    trim() {
        this.name = this.name.trim();
        this.author = this.author.trim();
        this.year = this.year.trim();
        this.genre = this.genre.trim();
    }

    toggleHasRead() {
        this.hasRead = !this.hasRead;
    }
}

class Library {
    library = [];

    add(book) {
        this.library.push(book);
    }

    removeBook(id) {
        this.library.splice(this.library.findIndex(Book.findById(id)), 1);
    }

    findBook(id) {
        return this.library.find(Book.findById(id));
    }
}

class LibraryManager {
    constructor(library, libraryDisplay) {
        this.library = library;
        console.log(this.library);
        this.libraryDisplay = libraryDisplay;
    }

    add(book) {
        this.library.add(book);

        this.libraryDisplay.appendChild(this.#createBookElement(book));
    }

    #bookClickHandler(e) {
        const bookElement = e.currentTarget;
        console.log(this.library);
        const book = this.library.findBook(bookElement.dataset.id);

        book.toggleHasRead();

        bookElement.className = book.hasRead
            ? Book.readClassName
            : Book.unreadClassName;
    }

    #bookDoubleClickHandler(e) {
        const bookElement = e.currentTarget;

        this.library.removeBook(bookElement.dataset.id);

        this.libraryDisplay.removeChild(bookElement);
    }

    #createBookElement(book) {
        const bookElement = document.createElement("div");

        bookElement.className = Book.className;
        bookElement.dataset.id = book.id;
        bookElement.innerText = book.name;

        bookElement.addEventListener(
            "click",
            this.#bookClickHandler.bind(this),
        );
        bookElement.addEventListener(
            "dblclick",
            this.#bookDoubleClickHandler.bind(this),
        );

        return bookElement;
    }
}

init();
