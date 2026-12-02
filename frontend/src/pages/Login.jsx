import React, { useState } from "react";
import "../styles/login.css";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  FaGoogle,
  FaApple,
  FaGithub,
  FaEye,
  FaEyeSlash
} from "react-icons/fa";


export default function Login() {

const [showPassword,setShowPassword] = useState(false);

const navigate = useNavigate();
const { setUser } = useAuth();

const [formData,setFormData] = useState({

email:"",
password:""

});



const handleChange=(e)=>{

setFormData({
 ...formData,
 [e.target.name]:e.target.value
});

};



const handleSubmit=async(e)=>{

e.preventDefault();


try{


const response = await api.post(

"/auth/login",

formData

);



console.log(response.data);



localStorage.setItem(

"token",

response.data.token

);



localStorage.setItem(

"user",

JSON.stringify(response.data.user)

);


setUser(response.data.user);


alert("Login Successful");


console.log("Before role check");

console.log(
"Current role:",
response.data.user.role
);



if(response.data.user.role==="student"){

console.log("Student navigation");

navigate("/student-dashboard");

}


else if(response.data.user.role==="teacher"){

console.log("Teacher navigation");

navigate("/teacher-dashboard");

}


else{

console.log("No role matched");

}


}


catch(error){


console.log(error);


alert(

error.response?.data?.message ||

"Login Failed"

);


}

};



return (

<div className="login-page">


<div className="shape shape1"></div>
<div className="shape shape2"></div>



<div className="login-container">


<h1 className="portal-title">
Name of Portal
</h1>




<div className="login-card">


<div className="welcome-icon">
🔐
</div>


<h2>
Welcome Back!
</h2>


<p className="subtitle">
Login to continue your journey
</p>




<form onSubmit={handleSubmit}>


<div className="input-box">

<span>
✉️
</span>


<input

type="email"

name="email"

placeholder="Username / Email"

value={formData.email}

onChange={handleChange}

/>


</div>






<div className="input-box">

<span>
🔑
</span>


<input

type={
showPassword?
"text":
"password"
}

name="password"

placeholder="Password"

value={formData.password}

onChange={handleChange}

/>


<button

type="button"

onClick={()=>setShowPassword(!showPassword)}

className="eye"

>

{

showPassword?

<FaEyeSlash/>

:

<FaEye/>

}


</button>


</div>






<div className="forgot">

<a href="#">
Forgot Password?
</a>

</div>





<button className="login-btn">

Login

</button>



</form>
<p className="signup">

Don't have an account?

<a href="/register">
 Sign Up
</a>

</p>








<div className="divider">
            <span>or continue with</span>
          </div>
 
          <div className="social-buttons">
            <button className="social-btn" aria-label="Continue with Google">
              <svg viewBox="0 0 24 24" width="22" height="22">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.26 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.43.34-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/>
              </svg>
            </button>
            <button className="social-btn" aria-label="Continue with Apple">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M16.365 1.43c0 1.14-.415 2.19-1.24 3.024-.998 1.05-2.235 1.66-3.5 1.56-.13-1.11.42-2.24 1.24-3.03.85-.83 2.24-1.44 3.5-1.55zM20.6 17.36c-.53 1.23-1.17 2.44-2.02 3.55-.9 1.19-1.99 2.68-3.5 2.7-1.35.02-1.72-.87-3.34-.86-1.62.01-2.03.87-3.4.85-1.5-.03-2.51-1.4-3.41-2.6-2.31-3.08-4.08-8.73-1.7-12.55 1.16-1.88 3.24-3.06 5.47-3.1 1.34-.02 2.61.9 3.43.9.82 0 2.34-1.11 3.95-.95.67.03 2.56.27 3.78 2.03-.1.06-2.25 1.31-2.22 3.92.03 3.12 2.75 4.16 2.78 4.16-.02.08-.44 1.5-1.42 2.95z"/>
              </svg>
            </button>
            <button className="social-btn" aria-label="Continue with GitHub">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2c-3.2.7-3.87-1.36-3.87-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.77.12 3.06.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .3.2.66.79.55A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z"/>
              </svg>
            </button>
          </div>








</div>



</div>


</div>

);

}