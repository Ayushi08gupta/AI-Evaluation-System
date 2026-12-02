import React, {useState} from "react";
import {useParams, useNavigate} from "react-router-dom";
import api from "../services/api";
import "../styles/addQuestion.css";


export default function AddQuestion(){


const {examId} = useParams();

const navigate = useNavigate();



const [question,setQuestion] = useState({

question_text:"",
marks:"",
rubric:""

});



const handleChange=(e)=>{


setQuestion({

...question,

[e.target.name]:e.target.value

});


};



const handleSubmit=async(e)=>{


e.preventDefault();


try{


const response = await api.post(

"/questions/add",

{

exam_id:examId,

question_text:question.question_text,

marks:question.marks,

rubric:question.rubric

}

);



console.log(response.data);


alert("Question Added Successfully");



setQuestion({

question_text:"",
marks:"",
rubric:""

});


}


catch(error){


console.log(error);


alert(

error.response?.data?.error ||

"Failed to add question"

);


}


};



return(

<div className="question-page">


<div className="question-card">


<h1>
Add Question
</h1>


<p>
Exam ID : {examId}
</p>



<form onSubmit={handleSubmit}>


<label>
Question
</label>


<textarea

name="question_text"

placeholder="Enter question"

value={question.question_text}

onChange={handleChange}

/>



<label>
Marks
</label>


<input

type="number"

name="marks"

placeholder="Enter marks"

value={question.marks}

onChange={handleChange}

/>



<label>
Evaluation Rubric
</label>


<textarea

name="rubric"

placeholder="Example: Mention political, economic and social causes"

value={question.rubric}

onChange={handleChange}

/>



<button>

Save Question

</button>



</form>



<button

className="back-btn"

onClick={()=>navigate("/teacher-dashboard")}

>

Back to Dashboard

</button>



</div>


</div>


);


}