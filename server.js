import "dotenv/config";
import mongoose from "mongoose";
import express from "express";
import Bookmark from "./models/Bookmark.js";

const app = express();

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.ATLAS_URI;

// Middleware 
app.use(express.json());

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("MongoDB Connected.."))
  .catch((err) => {
    console.log(`MongoDB Error : ${err}`);
  });

// Test route
app.get("/", (req, res) => {
  res.json({ message: "Bookmark API with Database is running! 🚀" });
});

// GET all bookmarks
app.get("/api/bookmarks", async (req, res) => {
  try {
    const bookmarks = await Bookmark.find().sort({ createdAt: -1 });
    res.json(bookmarks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Valid url (will add later)
// POST create bookmark
app.post("/api/bookmarks", async (req, res) => {
  try {
    const bookmark = new Bookmark({
      url: req.body.url,
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      isFavorite: req.body.isFavorite,
    });
    await bookmark.save();
    res.status(201).json(bookmark);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET single bookmark by id
app.get("/api/bookmarks/:id", async (req, res) => {
  try {
    const bookmark = await Bookmark.findById(req.params.id);
    if (!bookmark) {
      return res.status(404).json({ error: "Bookmark not found" });
    }
    res.json(bookmark);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update bookmark
app.put("/api/bookmarks/:id", async (req, res) => {
  try {
    const bookmark = await Bookmark.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!bookmark) {
      return res.status(404).json({ error: "Bookmark not found" });
    }

    res.json(bookmark);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE bookmark
app.delete("/api/bookmarks/:id", async (req, res) => {
  try {
    const bookmark = await Bookmark.findByIdAndDelete(req.params.id);
    if (!bookmark) {
      return res.status(404).json({ error: "Bookmark not found" });
    }
    res.json({ message: "Bookmark deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
