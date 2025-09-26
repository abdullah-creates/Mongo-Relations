import Student from "../models/student.js";

export const createStudent = async(req, res) => {
  try {
    const { name, age, courses } = req.body;
    const studentObj =  new Student({ name, age, courses });
    await studentObj.validate();

    const saveObj = await studentObj.save();

    res.send({
      message: "Student created successfully",
      data: saveObj,
    });
  } catch (error) {
    res.send({
      message: error.message
    });
  }
};

export const getAllStudent = async(_, res) => {
  try {
    const studentFind = await Student.find({}).populate("courses");
    res.send({
      message: "Student find successfully",
      data: studentFind,
    });
  } catch (error) {
    res.send({
      message: error.message,
    });
  }
};
