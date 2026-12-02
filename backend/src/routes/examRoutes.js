const express = require("express");

const router = express.Router();


const authMiddleware =
require("../middleware/authMiddleware");


const {

createExam,

getTeacherExams,

getAllExams,

getExamQuestions


}=require("../controllers/examController");

router.get(
"/:examId/questions",
getExamQuestions
);

router.post(

"/create",

authMiddleware,

createExam

);

router.get(
"/",
getAllExams
);

router.get(

"/teacher",

authMiddleware,

getTeacherExams

);



module.exports = router;