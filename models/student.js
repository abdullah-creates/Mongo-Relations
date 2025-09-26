import mongoose from "mongoose";

const studentSchema = mongoose.Schema({
    name:{
        type: String,
        require: true,
    },
    age:{
        type: Number,
        require: true,
    },
    courses:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course'
    }]
})

const Student = mongoose.model('Student', studentSchema);
export default Student;