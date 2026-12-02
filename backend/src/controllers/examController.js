const {

createExam,

addQuestion

}=require("../models/examModel");





exports.createExam=async(req,res)=>{


try{


const {

title,

description,

teacher_id,

exam_date

}=req.body;



const exam=

await createExam(
title,
description,
teacher_id,
exam_date
);

const {
createExamModel,
getExamsByTeacher
}=require("../models/examModel");



exports.getTeacherExams = async(req,res)=>{

try{


const teacher_id=req.user.id;


const exams =
await getExamsByTeacher(teacher_id);



res.json(exams);


}

catch(error){

res.status(500).json({

error:error.message

});

}

};

res.status(201).json({

message:"Exam created successfully",

exam

});


}

catch(error){


res.status(500).json({

error:error.message

});


}


};


exports.getTeacherExams = async(req,res)=>{

try{


const teacherId = req.user.id;


const exams = await getExamsByTeacher(
teacherId
);


res.json(exams);


}

catch(error){

res.status(500).json({

error:error.message

});

}

};



exports.addQuestion=async(req,res)=>{


try{


const {

exam_id,

question_text,

marks

}=req.body;



const question=

await addQuestion(

exam_id,

question_text,

marks

);



res.status(201).json({

message:"Question added",

question

});


}


catch(error){


res.status(500).json({

error:error.message

});


}


};

const db=require("../config/db");


exports.getAllExams=async(req,res)=>{


try{


const result = await db.query(

`
SELECT 
id,
title,
description,
exam_date
FROM exams
ORDER BY created_at DESC
`

);


res.json(result.rows);


}

catch(error){


console.log(error);


res.status(500).json({

error:error.message

});


}


};

exports.getExamQuestions = async(req,res)=>{


try{


const {examId}=req.params;


const result = await db.query(

`
SELECT 
id,
question_text,
marks,
rubric
FROM questions
WHERE exam_id=$1
`,
[examId]

);


res.json(result.rows);


}

catch(error){


console.log(error);


res.status(500).json({

error:error.message

});


}


};