const db = require("../config/db");


exports.createQuestion = async(
exam_id,
question_text,
marks,
rubric
)=>{


const result = await db.query(

`
INSERT INTO questions
(
exam_id,
question_text,
marks,
rubric
)

VALUES
($1,$2,$3,$4)

RETURNING *

`,

[
exam_id,
question_text,
marks,
rubric
]

);


return result.rows[0];


};