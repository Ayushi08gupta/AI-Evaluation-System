const {
    createAttempt,
    getAttempt,
    getActiveAttempt,
    saveAnswer,
    getAnswers,
    submitAttempt
} = require("../models/attemptModel");


// ============================================
// START / RESUME ATTEMPT
// ============================================

exports.startAttempt = async (req, res) => {

    try {

        const {
            student_id,
            exam_id
        } = req.body;


        if (!student_id || !exam_id) {

            return res.status(400).json({
                error:
                    "student_id and exam_id are required"
            });

        }


        let attempt =
            await getActiveAttempt(
                student_id,
                exam_id
            );


        if (!attempt) {

            attempt =
                await createAttempt(
                    student_id,
                    exam_id
                );

        }


        res.json({

            message:
                "Exam attempt started",

            attempt

        });

    }

    catch (error) {

        console.log(
            "START ATTEMPT ERROR:",
            error
        );


        res.status(500).json({

            error:
                error.message

        });

    }

};



// ============================================
// SAVE ANSWER
// ============================================

exports.saveStudentAnswer = async (
    req,
    res
) => {

    try {

        const {
            attempt_id,
            question_id,
            answer_data
        } = req.body;


        if (
            !attempt_id ||
            !question_id
        ) {

            return res.status(400).json({

                error:
                    "attempt_id and question_id are required"

            });

        }


        const attempt =
            await getAttempt(
                attempt_id
            );


        if (!attempt) {

            return res.status(404).json({

                error:
                    "Attempt not found"

            });

        }


        if (
            attempt.status === "submitted"
        ) {

            return res.status(400).json({

                error:
                    "This exam has already been submitted"

            });

        }


        const answer =
            await saveAnswer(

                attempt_id,

                question_id,

                answer_data

            );


        res.json({

            message:
                "Answer saved successfully",

            answer

        });

    }

    catch (error) {

        console.log(
            "SAVE ANSWER ERROR:",
            error
        );


        res.status(500).json({

            error:
                error.message

        });

    }

};



// ============================================
// GET SAVED ANSWERS
// ============================================

exports.getStudentAnswers = async (
    req,
    res
) => {

    try {

        const {
            attemptId
        } = req.params;


        const attempt =
            await getAttempt(
                attemptId
            );


        if (!attempt) {

            return res.status(404).json({

                error:
                    "Attempt not found"

            });

        }


        const answers =
            await getAnswers(
                attemptId
            );


        res.json({

            attempt,

            answers

        });

    }

    catch (error) {

        console.log(
            "GET ANSWERS ERROR:",
            error
        );


        res.status(500).json({

            error:
                error.message

        });

    }

};



// ============================================
// SUBMIT SPECIFIC ATTEMPT
// ============================================

exports.submitStudentAttempt = async (
    req,
    res
) => {

    try {

        const {
            attemptId
        } = req.params;


        const attempt =
            await getAttempt(
                attemptId
            );


        if (!attempt) {

            return res.status(404).json({

                error:
                    "Attempt not found"

            });

        }


        if (
            attempt.status === "submitted"
        ) {

            return res.json({

                message:
                    "Exam was already submitted",

                attempt

            });

        }


        const submittedAttempt =
            await submitAttempt(
                attemptId
            );


        res.json({

            message:
                "Exam submitted successfully",

            attempt:
                submittedAttempt

        });

    }

    catch (error) {

        console.log(
            "SUBMIT EXAM ERROR:",
            error
        );


        res.status(500).json({

            error:
                error.message

        });

    }

};



// ============================================
// OLD SUBMIT ENDPOINT
// ============================================

exports.submitAttempt = async (
    req,
    res
) => {

    try {

        const {
            attempt_id
        } = req.body;


        if (!attempt_id) {

            return res.status(400).json({

                error:
                    "attempt_id is required"

            });

        }


        const submittedAttempt =
            await submitAttempt(
                attempt_id
            );


        res.json({

            message:
                "Exam submitted successfully",

            attempt:
                submittedAttempt

        });

    }

    catch (error) {

        console.log(
            "SUBMIT ERROR:",
            error
        );


        res.status(500).json({

            error:
                error.message

        });

    }

};