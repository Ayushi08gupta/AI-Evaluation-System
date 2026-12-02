
import React, { useEffect, useState } from "react";
import "../styles/teacher.css";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function TeacherDashboard() {

    const navigate = useNavigate();

    const [exams, setExams] = useState([]);

    useEffect(() => {

        const loadExams = async () => {
            try {
                const response = await api.get("/exams");
                setExams(response.data);
            } catch (error) {
                console.log("Error loading exams:", error);
            }
        };

        loadExams();

    }, []);

    return (

        <div className="teacher-dashboard">

            <h1>Teacher Dashboard</h1>

            <div className="dashboard-card">

                <h2>Create New Exam</h2>

                <p>
                    Create exams, add questions and evaluation rubrics.
                </p>

                <button
                    onClick={() => navigate("/create-exam")}
                >
                    Create New Exam
                </button>

            </div>

            <h2>Your Exams</h2>

            <div className="exam-container">

                {exams.map((exam) => (

                    <div className="exam-card" key={exam.id}>

                        <h3>{exam.title}</h3>

                        <p>{exam.description}</p>

                        <button
                            onClick={() =>
                                navigate(`/add-question/${exam.id}`)
                            }
                        >
                            Add Questions
                        </button>

                    </div>

                ))}

            </div>

        </div>

    );

}
