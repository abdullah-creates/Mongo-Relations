import Course from "../models/course.js";

export const createCourse = async(req, res) => {
  try {
    const { name, instuctor } = req.body;
    const courseObj = new Course({ name, instuctor });
    await courseObj.validate();
    const saveObj = await courseObj.save();
    res.send({
      message: "Course created successfully",
      data: saveObj,
    });
  } catch (error) {
    res.send({
      message: error.message
    });
  }
};
