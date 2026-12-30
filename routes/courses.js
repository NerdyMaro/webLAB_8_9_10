const express = require('express');
const router = express.Router();
const Courses = require("../models/CoursesSchema");

// get all courses
router.get('/', async (req, res) => {
  try {
    const allCourses = await Courses.find();
    res.send(allCourses);
  } catch (err) {
      res.status(500).json({ message: err.message })
  }
});

// get one course by id
router.get('/:id', async (req,res) => {
    try{
        const course = await Courses.findById(req.params.id)
        if(!course){
          return res.status(404).json({message: 'course not founded'});
        }
        res.send(course);
    }
    catch(err){
        // comes here if the id is wrong fromat
        res.status(400).json({message: "invalid id"})
    }
})

//create
router.post('/', async (req, res) => {
  try {
      const newCourse = new Courses(req.body);
      await newCourse.save();
      res.status(201).send(newCourse);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// update , only the fields that is sent in the body
router.put("/:id", async (req, res) => {
  const id = req.params.id;
  const updateData = req.body

  try {
    // runValidators because updateOne dont check the schema by defualt
    const result = await Courses.updateOne({ _id: id }, { $set: updateData }, {runValidators: true});

     if (result.matchedCount === 0) {
        return res.status(404).json({ message: 'Course not found' });
     }
    res.json({ message: 'Course updated successfuly', result });
  } catch(e) {
      res.status(400).json({ message: e.message });
  }
})

// delete course
router.delete('/:id', async (req, res) => {
    try {
        const result = await Courses.deleteOne({_id : req.params.id});
        if (result.deletedCount == 0){
            return res.status(404).json({ message: 'Course not found' })
        }
        res.json({ message: 'Course deleted successfully', result });
    } catch (err) {
      res.status(400).json({message: 'invalid id'});
    }
});

module.exports = router;
