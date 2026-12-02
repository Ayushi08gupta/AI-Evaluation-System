import React,{useState} from "react";

import NotebookPage from "./NotebookPage";



export default function ExamNotebook({

question,
onSave,
tool,
initialPages

}){


const [notebookData,setNotebookData]=useState(
    initialPages || []
);



const handleNotebookChange=(pages)=>{

setNotebookData(pages);

};




const saveAnswer=()=>{

if(onSave){

onSave(notebookData);

}

};





return(


<div className="exam-notebook">



<div className="current-question">


<h2>
Question
</h2>


<h3>

{question.question_text}

</h3>



<p>

Marks: {question.marks}

</p>


</div>










<div className="notebook-wrapper">


<NotebookPage


onChange={handleNotebookChange}


tool={tool}


initialPages={initialPages}


/>


</div>








<div className="answer-actions">


<button

className="save-answer"

onClick={saveAnswer}

>

💾 Save Answer

</button>


</div>




</div>


)


}