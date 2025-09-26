import mongoose from "mongoose";

const courseSchema = mongoose.Schema({
    name:{
        type: String,
        require: true,
    },
    instructor:{
        type: String,
        require: true,
    }
})

const Course = mongoose.model('Course', courseSchema);
export default Course;
