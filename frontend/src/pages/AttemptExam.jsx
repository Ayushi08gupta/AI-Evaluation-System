import React,{useEffect,useState} from "react";
import {useParams} from "react-router-dom";

import api from "../services/api";
import ExamNotebook from "../components/ExamNotebook";

import "../styles/exam.css";



export default function AttemptExam(){



const {examId}=useParams();



const [questions,setQuestions]=useState([]);

const [currentQuestion,setCurrentQuestion]=useState(0);


const [answers,setAnswers]=useState({});


const [sidebar,setSidebar]=useState(true);


const [time,setTime]=useState(3600);


const [tool,setTool]=useState("pen");


// Keep existing brush control

const [brushSize,setBrushSize]=useState(3);


// Keep existing pages UI

const [pages,setPages]=useState([1]);

const [currentPage,setCurrentPage]=useState(1);


// Backend attempt

const [attemptId,setAttemptId]=useState(null);


// Save state

const [saved,setSaved]=useState(false);

const [saving,setSaving]=useState(false);

const [loading,setLoading]=useState(true);

const [submitting,setSubmitting]=useState(false);

const [submitted,setSubmitted]=useState(false);

// ============================================
// LOAD EXAM
// ============================================

useEffect(()=>{

loadExam();

},[examId]);





const loadExam=async()=>{

try{


setLoading(true);


// --------------------------------------------
// GET LOGGED-IN STUDENT
// --------------------------------------------

const storedUser=
localStorage.getItem("user");


if(!storedUser){

alert("Please login first.");

return;

}


const user=
JSON.parse(storedUser);


const studentId=
user.id;


if(!studentId){

alert("Student ID not found.");

return;

}



// --------------------------------------------
// LOAD QUESTIONS
// --------------------------------------------

const questionResponse = await api.get(
  `/exams/${examId}/questions`
);

console.log("EXAM ID:", examId);

console.log(
  "QUESTIONS API RESPONSE:",
  questionResponse.data
);

setQuestions(questionResponse.data);



// --------------------------------------------
// START / RESUME ATTEMPT
// --------------------------------------------

const attemptResponse=
await api.post(
"/attempts/start",
{

student_id:studentId,

exam_id:examId

}
);


const attempt=
attemptResponse.data.attempt;


setAttemptId(
attempt.id
);



// --------------------------------------------
// LOAD SAVED ANSWERS
// --------------------------------------------

const answerResponse=
await api.get(
`/attempts/${attempt.id}/answers`
);


const loadedAnswers={};


answerResponse.data.answers.forEach(
answer=>{


if(answer.answer_data){

loadedAnswers[
answer.question_id
]=answer.answer_data;

}


}
);


setAnswers(
loadedAnswers
);


}

catch(error){

console.log(
"Exam loading error:",
error
);


alert(
error.response?.data?.error ||
"Unable to load exam."
);


}

finally{

setLoading(false);

}

};


// ============================================
// SUBMIT EXAM
// ============================================

const submitExam=async()=>{

if(!attemptId){

alert(
"Exam attempt is not ready."
);

return;

}


const confirmed=
window.confirm(
"Are you sure you want to submit the exam?"
);


if(!confirmed){

return;

}


try{

setSubmitting(true);


await api.post(
`/attempts/${attemptId}/submit`
);


setSubmitted(true);


}

catch(error){

console.log(
"Exam submit error:",
error
);


alert(
error.response?.data?.error ||
"Unable to submit exam."
);

}

finally{

setSubmitting(false);

}

};


// ============================================
// TIMER
// ============================================

useEffect(()=>{


const timer=setInterval(()=>{


setTime(prev=>{


if(prev<=0){

clearInterval(timer);

return 0;

}


return prev-1;


});


},1000);



return()=>clearInterval(timer);



},[]);





// ============================================
// FORMAT TIME
// ============================================

const formatTime=()=>{


const m=
Math.floor(time/60);


const s=
time%60;


return `${m}:${s
.toString()
.padStart(2,"0")}`;


};





const saveAnswer = async (data) => {

    if (!attemptId) {

        alert(
            "Exam attempt is not ready."
        );

        return;

    }


    const question =
        questions[currentQuestion];


    if (!question) {

        return;

    }


    try {

        setSaving(true);


        console.log(
            "SAVE ANSWER DATA:",
            {
                attemptId,
                questionId: question.id,
                data
            }
        );


        console.log(
            "BEFORE API CALL"
        );


        const response =
            await api.post(
                "/attempts/answer",
                {
                    attempt_id:
                        attemptId,

                    question_id:
                        question.id,

                    answer_data:
                        data
                }
            );


        console.log(
            "API SUCCESS:",
            response.data
        );


        setAnswers(prev => ({

            ...prev,

            [question.id]:
                data

        }));


        setSaved(true);


        setTimeout(() => {

            setSaved(false);

        }, 2000);


    }

    catch (error) {

        console.log(
            "CATCH REACHED"
        );


        console.log(
            "Answer save error:",
            error
        );


        console.log(
            "STATUS:",
            error.response?.status
        );


        console.log(
            "BACKEND RESPONSE:",
            error.response?.data
        );


        alert(
            error.response?.data?.error ||
            "Unable to save answer."
        );


    }

    finally {

        setSaving(false);

    }

};




// ============================================
// ADD PAGE
// ============================================

useEffect(()=>{


const addPageHandler=()=>{


setPages(prev=>[

...prev,

prev.length+1

]);


};


window.addEventListener(
"addPage",
addPageHandler
);


return()=>{


window.removeEventListener(
"addPage",
addPageHandler
);


};


},[]);





// ============================================
// LOADING
// ============================================

if(submitted){

    return(

        <div
            style={{
                height:"100vh",
                display:"flex",
                alignItems:"center",
                justifyContent:"center",
                background:"#eef2f7"
            }}
        >

            <div
                style={{
                    background:"white",
                    padding:"40px",
                    borderRadius:"12px",
                    textAlign:"center",
                    boxShadow:"0 4px 20px rgba(0,0,0,.1)"
                }}
            >

                <h1>
                    Exam Submitted
                </h1>

                <p>
                    Your exam has been submitted successfully.
                </p>

                <p>
                    Attempt ID: {attemptId}
                </p>

            </div>

        </div>

    );

}

if (loading) {
  return <h2>Loading exam...</h2>;
}

if (!questions.length) {
  return (
    <div>
      <h2>No questions available</h2>
      <p>This exam does not have any questions yet.</p>
    </div>
  );
}





const currentQuestionData=
questions[currentQuestion];





// ============================================
// UI — UNCHANGED
// ============================================

return(



<div className="exam-page">





<div className="exam-topbar">


<h2>c
Exam
</h2>


<div>

⏱ {formatTime()}

</div>
<button
    onClick={submitExam}
    disabled={submitting}
>

{
    submitting
        ? "Submitting..."
        : "Submit Exam"
}

</button>

</div>









<div className={

sidebar

?

"question-panel"

:

"question-panel collapsed"

}>


<button

className="menu-button"

onClick={()=>setSidebar(!sidebar)}

>

☰

</button>







{

sidebar &&

<>





<h3>

Questions

</h3>







{

questions.map((q,index)=>(



<button


key={q.id}


className={

index===currentQuestion

?

"question-active"

:

"question-item"

}



onClick={()=>setCurrentQuestion(index)}



>


Question {index+1}



</button>



))


}









<h3 className="side-title">

Pages

</h3>







{

pages.map(page=>(



<button


key={page}


className={

currentPage===page

?

"question-active"

:

"question-item"

}



onClick={()=>{


setCurrentPage(page);



window.dispatchEvent(

new CustomEvent(

"goPage",

{

detail:page

}

)

);


}}



>


Page {page}



</button>



))


}







</>


}



</div>













<div className="exam-workspace">





<ExamNotebook


question={
currentQuestionData
}


initialPages={

answers[
currentQuestionData.id
]

}


onSave={
saveAnswer
}


tool={
tool
}


brushSize={
brushSize
}


saving={
saving
}


saved={
saved
}


/>



</div>














<div className="right-tools">





<button

onClick={()=>setTool("pen")}

>

✏

</button>







<button

onClick={()=>setTool("eraser")}

>

🧽

</button>







<button

onClick={()=>


window.dispatchEvent(
new Event("undo")
)


}

>

↩

</button>



<button

onClick={()=>


window.dispatchEvent(
new Event("addPage")
)


}

>

📄

</button>





</div>









</div>



)

}