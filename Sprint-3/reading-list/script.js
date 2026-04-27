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

// reading list code

// 1. find the <ul> element
const readingList = document.getElementById("reading-list");

// 2. loop through each book
books.forEach((book) => {
  // 3. create elements
  const li = document.createElement("li");
  const h2 = document.createElement("h2");
  const p = document.createElement("p");
  const img = document.createElement("img");

  // 4. set content
h2.textContent = book.title;
p.textContent = book.author;
img.src = book.bookCoverImage;

// 5. set background color based on read status 
if (book.alreadyRead) {
  li.style.backgroundColor = "green";
} else {
  li.style.backgroundColor = "red";
}

// 6. append elements to <li>
li.appendChild(h2);
li.appendChild(p);
li.appendChild(img);

// 7. append li to ul
readingList.appendChild(li);
});
