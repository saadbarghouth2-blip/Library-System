
let library = [];

function addBook() {
  const id = parseInt(document.getElementById('bookId').value);
  const title = document.getElementById('bookTitle').value.trim();
  const author = document.getElementById('bookAuthor').value.trim();

  if (!id || !title || !author) {
    alert("Please fill all fields.");
    return;
  }

  if (library.some(book => book.id === id)) {
    alert("Book with this ID already exists.");
    return;
  }

  library.push({ id, title, author, isAvailable: true });
  clearInputs();
  displayBooks();
}

function removeBook() {
  const id = getActionId();
  if (id === null) return;

  const initialLength = library.length;
  library = library.filter(book => book.id !== id);

  if (library.length === initialLength) {
    alert("Book not found.");
  } else {
    alert("Book removed.");
    displayBooks();
  }
}

function borrowBook() {
  const id = getActionId();
  if (id === null) return;

  const book = library.find(book => book.id === id);
  if (!book) {
    alert("Book not found.");
  } else if (!book.isAvailable) {
    alert("Book is already borrowed.");
  } else {
    book.isAvailable = false;
    alert("Book borrowed.");
    displayBooks();
  }
}

function returnBook() {
  const id = getActionId();
  if (id === null) return;

  const book = library.find(book => book.id === id);
  if (!book) {
    alert("Book not found.");
  } else if (book.isAvailable) {
    alert("Book is already available.");
  } else {
    book.isAvailable = true;
    alert("Book returned.");
    displayBooks();
  }
}

function searchBook() {
  const id = getActionId();
  if (id === null) return;

  const book = library.find(book => book.id === id);
  if (!book) {
    alert("Book not found.");
  } else {
    alert(`ID: ${book.id}\nTitle: ${book.title}\nAuthor: ${book.author}\nStatus: ${book.isAvailable ? "Available" : "Borrowed"}`);
  }
}

function displayBooks() {
  const list = document.getElementById('bookList');
  list.innerHTML = "";
  if (library.length === 0) {
    list.innerHTML = "<li>No books in the library.</li>";
    return;
  }

  library.forEach(book => {
    const item = document.createElement('li');
    item.textContent = `ID: ${book.id}, Title: ${book.title}, Author: ${book.author}, Status: ${book.isAvailable ? 'Available' : 'Borrowed'}`;
    list.appendChild(item);
  });
}

function getActionId() {
  const id = parseInt(document.getElementById('actionId').value);
  if (!id) {
    alert("Please enter a valid Book ID.");
    return null;
  }
  return id;
}

function clearInputs() {
  document.getElementById('bookId').value = '';
  document.getElementById('bookTitle').value = '';
  document.getElementById('bookAuthor').value = '';
}
