const {
    createQuestion
} = require("../models/questionModel");

exports.addQuestion = async (req, res) => {
    try {
        const {
            exam_id,
            question_text,
            marks,
            rubric
        } = req.body;

        console.log("EXAM ID RECEIVED BY BACKEND:", exam_id);

        const question = await createQuestion(
            exam_id,
            question_text,
            marks,
            rubric
        );

        res.status(201).json({
            message: "Question added successfully",
            question
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            error: error.message
        });
    }
};