const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// ✅ MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/artdb")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log(err));

// ✅ Artwork schema
const Artwork = mongoose.model("Artwork", {
  title: String,
  artist: String,
  category: String,
  price: Number
});

// ✅ Routes
app.get("/api/artworks", async (req, res) => {
  const data = await Artwork.find();
  res.json(data);
});

app.post("/api/artworks", async (req, res) => {
  const { title, artist, category, price } = req.body;
  if (!title || price <= 0) {
    return res.status(400).json({ error: "Invalid input" });
  }
  await Artwork.create({ title, artist, category, price });
  res.json({ message: "Artwork added" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
