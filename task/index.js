const express = require("express");
const app = express();
app.use(express.json()); // to read JSON body

// In-memory array (acts like database)
let books = [
  { id: 1, title: "Book One", author: "Author A" },
  { id: 2, title: "Book Two", author: "Author B" }
];

// GET - get all books
app.get("/books", (req, res) => {
  res.json(books);
});

// POST - add new book
app.post("/books", (req, res) => {
  const { title, author } = req.body;
  const newBook = {
    id: books.length + 1,
    title,
    author
  };
  books.push(newBook);
  res.json(newBook);
});

// PUT - update book by ID
app.put("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { title, author } = req.body;

  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ message: "Book not found" });

  book.title = title;
  book.author = author;

  res.json(book);
});

// DELETE - delete book by ID
app.delete("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  books = books.filter(b => b.id !== id);
  res.json({ message: "Book deleted" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
