const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/songs", express.static("songs"));
const fs = require("fs");
const path = require("path");

app.get("/songs", (req, res) => {
  const songsDir = path.join(__dirname, "songs");
  const coversDir = path.join(__dirname, "covers");

  fs.readdir(songsDir, (err, files) => {
    if (err) {
      return res.status(500).json({ error: "Unable to read songs folder" });
    }

    const songs = files
      .filter(file => file.endsWith(".mp3"))
      .map((file, index) => {

        const name = file.replace(".mp3", "");

        let coverPath = `${name}.jpg`;
        let coverFullPath = path.join(coversDir, coverPath);

        let coverUrl = fs.existsSync(coverFullPath)
          ? `http://localhost:3000/covers/${coverPath}`
          : "http://localhost:3000/images/logo.png";

        return {
          id: index + 1,
          title: name,
          artist: "Unknown",
          url: `http://localhost:3000/songs/${file}`,
          cover: "images/logo.png"
        };
      });

    res.json(songs);
  });
});
app.use("/covers", express.static("covers"));
app.use("/images", express.static("images"));


app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});