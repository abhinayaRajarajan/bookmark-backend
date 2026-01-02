import express from "express";

const app = express();

const port = process.env.PORT || 5000;

// Middleware - let Express understand JSON
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({ message: "Bookmark API is running! 🚀" });
});

//Will add database later
let bookmarks = []

// GET all bookmarks
app.get("/api/bookmarks", (req, res) => {
  res.json(bookmarks);
});

// POST create bookmark
app.post("/api/bookmarks", (req, res) => {
  const bookmark = {
    id: Date.now(), // Simple ID for now
    url: req.body.url,
    title: req.body.title,
    createdAt: new Date(),
  };
  bookmarks.push(bookmark);
  res.status(201).json(bookmark);
});

// GET single bookmark by id
app.get("/api/bookmarks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const bookmark = bookmarks.find((bookmark) => bookmark.id === id); //.find() - to search by id can also use .filter()
  if (!bookmark) {
    return res.status(404).json({ error: `Bookmark with id ${id} not found` });
  }
  res.json(bookmark);
});

// PUT update bookmark
app.put("/api/bookmarks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const bookmark = bookmarks.find((bookmark) => bookmark.id === id);
  if (!bookmark) {
    return res.status(404).json({ error: "Bookmark not found" });
  }

  bookmark.url = req.body.url || bookmark.url;
  bookmark.title = req.body.title || bookmark.title;
  bookmark.updatedAt = new Date();

  res.json(bookmark);
});

// DELETE bookmark
app.delete("/api/bookmarks/:id", (req, res) => {
  const index = bookmarks.findIndex((b) => b.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: "Bookmark not found" });
  }

  bookmarks.splice(index, 1);
  res.json({ message: "Bookmark deleted successfully" });
});

// Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
