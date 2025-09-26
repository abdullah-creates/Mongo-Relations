import express from 'express';
import { createStudent, getAllStudent } from "../controllers/student.js";

const route = express.Router();

route.post('/createStudent', createStudent);
route.get('/students', getAllStudent);
export default route;