import {
BrowserRouter,
Routes,
Route
} from "react-router-dom";


import Login from "./pages/Login";

import ProtectedRoute from "./components/ProtectedRoute";

import ExamNotebook from "./components/ExamNotebook";

import StudentDashboard from "./pages/StudentDashboard";

import TeacherDashboard from "./pages/TeacherDashboard";

import Register from "./pages/Register";

import CreateExam from "./pages/CreateExam";

import AddQuestion from "./pages/AddQuestion";

import AttemptExam from "./pages/AttemptExam";

import ExamInstructions from "./pages/ExamInstructions";

import NotebookTest from "./pages/NotebookTest";

function App(){


return(

<Routes>


<Route

path="/"

element={<Login/>}

/>
<Route
  path="/login"
  element={<Login/>}
/>

<Route
path="/register"
element={<Register/>}
/>

<Route

path="/notebook-test"

element={<NotebookTest/>}

/>

<Route

path="/add-question/:examId"

element={
<ProtectedRoute role="teacher">
<AddQuestion/>
</ProtectedRoute>
}

/>

<Route

path="/exam-instructions/:examId"

element={<ExamInstructions/>}

/>

<Route

path="/student-dashboard"

element={

<ProtectedRoute role="student">

<StudentDashboard/>

</ProtectedRoute>

}

/>


<Route

path="/create-exam"

element={

<ProtectedRoute role="teacher">

<CreateExam/>

</ProtectedRoute>

}

/>

<Route

path="/teacher-dashboard"

element={

<ProtectedRoute role="teacher">

<TeacherDashboard/>

</ProtectedRoute>

}

/>

<Route

path="/attempt-exam/:examId"

element={

<ProtectedRoute role="student">

<AttemptExam/>

</ProtectedRoute>

}

/>

</Routes>

)

}


export default App;