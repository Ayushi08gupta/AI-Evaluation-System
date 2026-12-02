import React,{useState} from "react";
import api from "../services/api";


export default function Register(){


const [form,setForm]=useState({

name:"",
email:"",
password:"",
role:"student"

});



const handleChange=(e)=>{

setForm({

...form,

[e.target.name]:e.target.value

});

}



const submit=async(e)=>{

e.preventDefault();


try{

const res=await api.post(
"/auth/register",
form
);


console.log(res.data);

alert("Registration Successful");


}

catch(err){

console.log(err);

alert("Registration Failed");

}


}




return(

<div>

<h1>
Create Account
</h1>


<form onSubmit={submit}>


<input

name="name"

placeholder="Name"

onChange={handleChange}

/>



<input

name="email"

placeholder="Email"

onChange={handleChange}

/>



<input

name="password"

placeholder="Password"

type="password"

onChange={handleChange}

/>


<select

name="role"

onChange={handleChange}

>


<option value="student">
Student
</option>


<option value="teacher">
Teacher
</option>


</select>



<button>
Register
</button>


</form>


</div>

)


}