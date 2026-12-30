const mongoose = require("mongoose");

const coursesSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: {type: String, required: true},
    instructor: { type:String, required: true },
  price: {
      type: Number,
      required: true,
      min: 0
  },
  category: { type: String, required: true},  // Web Development, Design, Marketing ...
  studentsEnrolled: {type: Number, default: 0}
})

module.exports = mongoose.model("Courses", coursesSchema);
