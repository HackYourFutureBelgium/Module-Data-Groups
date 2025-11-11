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

// Function to render the reading list
function renderReadingList() {
  const readingListElement = document.getElementById('reading-list');

  // Clear any existing list items
  readingListElement.innerHTML = '';

  // Iterate through books and create list items
  books.forEach(book => {
    // Create list item
    const listItem = document.createElement('li');

    // Set background color based on read status
    listItem.style.backgroundColor = book.alreadyRead ? 'green' : 'red';

    // Add book details to the list item
    listItem.innerHTML = `
      <h2>${book.title} by ${book.author}</h2>
      <img src="${book.bookCoverImage}" alt="Book cover for ${book.title}" />
      `;

    // Append the list item to the reading list
    readingListElement.appendChild(listItem);
  });
}

// Render the reading list when the page loads
document.addEventListener('DOMContentLoaded', renderReadingList);

/*
Each book object contains:

Title of the book
Author's name
A boolean alreadyRead that determines the background color
URL of the book's cover image
Rendering Function renderReadingList():
function renderReadingList() {
  const readingListElement = document.getElementById('reading-list');
  readingListElement.innerHTML = ''; // Clear existing list

  books.forEach(book => {
    const listItem = document.createElement('li');

    // Set background color based on read status
    listItem.style.backgroundColor = book.alreadyRead ? 'green' : 'red';

    // Create HTML for the list item
    listItem.innerHTML = ` img src="${book.bookCoverImage}" alt="Book cover for ${book.title}" /> h2>${book.title} /h2> p>${book.author} /p>
    `;

    readingListElement.appendChild(listItem);
  });
}
Key steps in this function:

Gets the  ul> element with ID 'reading-list'
Clears any existing list items
Loops through each book in the books array
Creates a list item ( li>)
Sets background color to green if read, red if not read
Adds book image, title, and author to the list item
Appends the list item to the reading list
Event Listener:
document.addEventListener('DOMContentLoaded', renderReadingList);
Ensures the function runs after the page has fully loaded
Calls renderReadingList() to populate the book list
The script meets the test requirements by:

Rendering all book titles and authors
Adding book cover images
Setting background colors based on read status (green for read, red for unread)
 */