const express = require("express");
const app = express();

app.use(express.json());

const PORT = 3000;

// In-memory array to store books
let books = [
  {
    id: 1,
    title: "The Alchemist",
    author: "Paulo Coelho"
  }
];

// Home Route
app.get("/", (req, res) => {
  res.send("📚 Book API is running successfully!");
});

// GET all books
app.get("/books", (req, res) => {
  res.json(books);
});

// GET a single book by ID
app.get("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  res.json(book);
});

// POST - Add a new book
app.post("/books", (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({
      message: "Title and Author are required"
    });
  }

  const newBook = {
    id: books.length + 1,
    title,
    author
  };

  books.push(newBook);

  res.status(201).json({
    message: "Book added successfully",
    book: newBook
  });
});

// PUT - Update a book by ID
app.put("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  const { title, author } = req.body;

  if (title) {
    book.title = title;
  }

  if (author) {
    book.author = author;
  }

  res.json({
    message: "Book updated successfully",
    book
  });
});

// DELETE - Remove a book by ID
app.delete("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = books.findIndex(b => b.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  books.splice(index, 1);

  res.json({
    message: "Book deleted successfully"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});