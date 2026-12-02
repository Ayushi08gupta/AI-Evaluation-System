
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/examInstructions.css";

export default function ExamInstructions() {

    const { examId } = useParams();
    const navigate = useNavigate();

    const instructions = [
        {
            icon: "🔄",
            title: "Avoid Refreshing",
            description: "Do not refresh the page during the examination."
        },
        {
            icon: "📝",
            title: "Complete All Questions",
            description: "Attempt all questions before submitting your examination."
        },
        {
            icon: "✍️",
            title: "Write or Draw",
            description: "You can type your answers or draw diagrams using the notebook tools."
        },
        {
            icon: "💾",
            title: "Save Your Answers",
            description: "Save your answers regularly to avoid losing your work."
        }
    ];

    return (

        <div className="instructions-page">

            <header className="instructions-header">
                <div className="instructions-logo">
                    <h2>ExamPortal</h2>
                </div>

                <span className="exam-id">
                    Exam ID: {examId}
                </span>
            </header>

            <main className="instructions-main">

                <div className="instructions-heading">
                    <span className="eyebrow">EXAMINATION GUIDELINES</span>

                    <h1>Before You Begin</h1>

                    <p>
                        Please read the following instructions carefully
                        before starting your examination.
                    </p>
                </div>

                <div className="instructions-card">

                    <div className="instructions-card-heading">
                        <span>📋</span>
                        <h2>Exam Instructions</h2>
                    </div>

                    <div className="instruction-list">

                        {instructions.map((item, index) => (

                            <div className="instruction-item" key={index}>

                                <div className="instruction-icon">
                                    {item.icon}
                                </div>

                                <div>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>

                            </div>

                        ))}

                    </div>

                    <div className="instructions-reminder">
                        <span>⚠️</span>
                        <p>
                            Make sure you are ready before proceeding.
                            Once you start, your examination session will begin.
                        </p>
                    </div>

                    <button
                        className="start-exam-btn"
                        onClick={() => navigate(`/attempt-exam/${examId}`)}
                    >
                        Start Examination
                        <span> →</span>
                    </button>

                    <p className="instructions-footer">
                        Read carefully. Stay focused. Do your best.
                    </p>

                </div>

            </main>

        </div>

    );
}
