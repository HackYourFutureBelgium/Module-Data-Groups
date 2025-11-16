// for the tests, do not modify this array of books
const books = [
  {
    title: "The Design of Everyday Things",
    author: "Don Norman",
    alreadyRead: false,
    bookCoverImage: "https://blackwells.co.uk/jacket/l/9780465050659.jpg",
  },
  {
    title: "The Most Human Human",
    author: "Brian Christian",
    alreadyRead: true,
    bookCoverImage:
      "https://images-na.ssl-images-amazon.com/images/I/41m1rQjm5tL._SX322_BO1,204,203,200_.jpg",
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    alreadyRead: true,
    bookCoverImage: "https://blackwells.co.uk/jacket/l/9780135957059.jpg",
  },
];

function renderReadingList(books) {
  const contentDiv = document.getElementById("content");

  const heading = document.createElement("h1");
  heading.textContent = "My Reading List";
  contentDiv.prepend(heading);

  const bookList = document.getElementById("reading-list");

  books.forEach((book) => {
    const bookItem = document.createElement("li");
    bookItem.className = "book-item";

    const bookTitle = document.createElement("h3");
    bookTitle.textContent = book.title;

    const bookAuthor = document.createElement("p");
    bookAuthor.textContent = `by ${book.author}`;

    const bookImage = document.createElement("img");
    bookImage.src = book.bookCoverImage;

    if (book.alreadyRead) {
      bookItem.style.backgroundColor = "green";
    } else {
      bookItem.style.backgroundColor = "red";
    }

    bookItem.appendChild(bookTitle);
    bookItem.appendChild(bookAuthor);
    bookItem.appendChild(bookImage);

    bookList.appendChild(bookItem);
  });
}

// Call the function to render the reading list
renderReadingList(books);
