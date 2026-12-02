import React,{useState} from "react";
import api from "../services/api";
import {useNavigate} from "react-router-dom";


export default function CreateExam(){


const navigate = useNavigate();


const [exam,setExam]=useState({

title:"",
description:"",
exam_date:""

});



const handleChange=(e)=>{

setExam({

...exam,

[e.target.name]:e.target.value

});

};



const handleSubmit=async(e)=>{

e.preventDefault();


try{


const response = await api.post(

"/exams/create",

exam

);


console.log(response.data);


alert("Exam Created Successfully");


navigate("/teacher-dashboard");


}

catch(error){

console.log(error);

alert(
error.response?.data?.message ||
"Exam creation failed"
);

}


};



return(

<div>


<h1>
Create Exam
</h1>


<form onSubmit={handleSubmit}>


<input

name="title"

placeholder="Exam Title"

onChange={handleChange}

/>



<textarea

name="description"

placeholder="Description"

onChange={handleChange}

/>



<input

type="date"

name="exam_date"

onChange={handleChange}

/>



<button>

Create Exam

</button>



</form>


</div>

)


}