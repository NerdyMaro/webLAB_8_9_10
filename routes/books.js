const express = require('express');
const router = express.Router();
const Books = require("../models/BooksSchema");

// all books
router.get('/', async (req, res) => {
  try {
      const allBooks = await Books.find();
      res.json(allBooks);
  } catch (err) {
    res.status(500).json({message: err.message})
  }
});

router.get('/:id', async (req,res) => {
  try {
    const book = await Books.findById(req.params.id);
    if (!book) {
        return res.status(404).json({ message: 'book not found' });
    }
    res.json(book)
  } catch(err) {
      res.status(400).json({ message: 'invalid id' });
  }
})

// add book, availble is true by default
router.post('/', async (req, res) => {
    try{
        const newBook = new Books(req.body);
        await newBook.save();
        res.status(201).json(newBook);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
});

router.delete("/:id", async (req, res) => {
  try {
    const result = await Books.deleteOne({ _id: req.params.id })
    if(result.deletedCount == 0){
      return res.status(404).json({ message: 'book not found' });
    }
     res.json({message: 'Book with id ' + req.params.id + ' deleted'});
  } catch (err) {
      res.status(400).json({ message: 'invalid id' });
  }
});

module.exports = router;
