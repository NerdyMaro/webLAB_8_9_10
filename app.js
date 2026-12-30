const express = require('express');
const coursesRouter = require('./routes/courses');
const booksRouter = require("./routes/books");

const app = express();

app.use(express.json());

// logger
app.use((req, res, next) => {
  console.log(req.method + " " + req.url);
  next();
})

// the gui , index.html is sent automaticly on /
app.use(express.static('public'));

// used by the test and to check that the server is up
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' })
});

app.use('/courses', coursesRouter);
app.use('/books', booksRouter);

// no listen here , its in server.js so the test can import the app alone
module.exports = app;
