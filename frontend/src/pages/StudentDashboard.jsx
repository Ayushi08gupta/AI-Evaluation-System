import React,{useEffect,useState} from "react";
import api from "../services/api";
import {useNavigate} from "react-router-dom";
import "../styles/student.css";


export default function StudentDashboard(){


const [exams,setExams]=useState([]);

const navigate=useNavigate();



useEffect(()=>{


const loadExams=async()=>{


try{


const response =
await api.get("/exams");


setExams(response.data);


}

catch(error){

console.log(error);

}


};


loadExams();


},[]);



return(

<div className="student-dashboard">


<h1>
Student Dashboard
</h1>


<h2>
Available Exams
</h2>



<div className="exam-container">

{

exams.map((exam)=>(


<div 
className="exam-card"
key={exam.id}
>


<h3>
{exam.title}
</h3>


<p>
{exam.description}
</p>


<button

onClick={()=>navigate(`/exam-instructions/${exam.id}`)}
>

Start Exam

</button>


</div>


))

}



</div>


</div>

)

}