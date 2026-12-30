const express = require('express');
const coursesRouter = require('./routes/courses');
const booksRouter = require("./routes/books");

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log(req.method + " " + req.url);
  next();
})

app.use(express.static('public'));

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' })
});

app.use('/courses', coursesRouter);
app.use('/books', booksRouter);

module.exports = app;
