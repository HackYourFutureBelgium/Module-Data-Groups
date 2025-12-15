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

function renderReadingList() {
  const readingList = document.getElementById("reading-list");

  books.forEach((book) => {
    const listItem = document.createElement("li");

    listItem.style.backgroundColor = book.alreadyRead ? "green" : "red";

    const info = document.createElement("p");
    info.className = "book-info";
    info.innerText = book.title + " by " + book.author;
    listItem.appendChild(info);

    const bookCover = document.createElement("img");
    bookCover.src = book.bookCoverImage;
    bookCover.alt = `Cover of ${book.title}`;
    listItem.appendChild(bookCover);

    readingList.appendChild(listItem);
  });
}

renderReadingList();
