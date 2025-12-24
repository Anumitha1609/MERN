const express = require("express");
const Song = require("../models/Song");
const router = express.Router();

// Get all songs
router.get("/", async (req, res) => {
  const songs = await Song.find();
  res.json(songs);
});

// Add a song
router.post("/", async (req, res) => {
  const song = new Song(req.body);
  await song.save();
  res.json(song);
});

module.exports = router;
