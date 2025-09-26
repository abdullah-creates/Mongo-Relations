import express from 'express';
import { createCourse } from "../controllers/course.js";

const route = express.Router();

route.post('/createCourse', createCourse);
export default route;