const db = require("../config/db.js");


// CREATE EXAM

exports.createExam = async(
title,
description,
teacher_id,
exam_date
)=>{


const result = await db.query(

`
INSERT INTO exams
(title,description,teacher_id,exam_date)

VALUES($1,$2,$3,$4)

RETURNING *
`,

[
title,
description,
teacher_id,
exam_date
]

);


return result.rows[0];


};


exports.getExamsByTeacher = async(teacher_id)=>{

const result = await db.query(

`
SELECT *
FROM exams
WHERE teacher_id=$1
ORDER BY created_at DESC
`,

[teacher_id]

);

return result.rows;

};


// ADD QUESTION

exports.addQuestion = async(
exam_id,
question_text,
marks
)=>{


const result = await db.query(

`
INSERT INTO questions
(exam_id,question_text,marks)

VALUES($1,$2,$3)

RETURNING *
`,

[
exam_id,
question_text,
marks
]

);


return result.rows[0];


};