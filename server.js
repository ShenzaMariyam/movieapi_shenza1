// server.js
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// In-memory movie data (at least 6 movies, 3+ genres, classic & recent)
const movies = [
  { id: 1, title: "The Shawshank Redemption", genre: "Drama", releaseYear: 1994, isClassic: true, director: "Frank Darabont" },
  { id: 2, title: "Inception", genre: "Sci-Fi", releaseYear: 2010, isClassic: false, director: "Christopher Nolan" },
  { id: 3, title: "The Dark Knight", genre: "Action", releaseYear: 2008, isClassic: false, director: "Christopher Nolan" },
  { id: 4, title: "Pulp Fiction", genre: "Crime", releaseYear: 1994, isClassic: true, director: "Quentin Tarantino" },
  { id: 5, title: "Back to the Future", genre: "Sci-Fi", releaseYear: 1985, isClassic: true, director: "Robert Zemeckis" },
  { id: 6, title: "The Grand Budapest Hotel", genre: "Comedy", releaseYear: 2014, isClassic: false, director: "Wes Anderson" },
  // add more if desired
];

// Middleware to serve static files from 'public'
app.use(express.static(path.join(__dirname, 'public')));

// GET /movies -> return all movies
app.get('/movies', (req, res) => {
  res.json(movies);
});

// GET /movies/classics -> return only movies where isClassic === true
app.get('/movies/classics', (req, res) => {
  const classics = movies.filter(m => m.isClassic);
  res.json(classics);
});

// GET /movies/genres -> return unique genres with counts
app.get('/movies/genres', (req, res) => {
  const genreCounts = movies.reduce((acc, movie) => {
    acc[movie.genre] = (acc[movie.genre] || 0) + 1;
    return acc;
  }, {});
  const genres = Object.keys(genreCounts).map(name => ({ name, movieCount: genreCounts[name] }));
  res.json({ genres });
});

// Start server
app.listen(PORT, () => {
  console.log(`Movie Collection API running at http://localhost:${PORT}`);
});
