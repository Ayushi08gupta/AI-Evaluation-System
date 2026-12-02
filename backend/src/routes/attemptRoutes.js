const express = require("express");

const router = express.Router();

const {
    startAttempt,
    saveStudentAnswer,
    getStudentAnswers,
    submitStudentAttempt,
    submitAttempt
} = require("../controllers/attemptController");


// ============================================
// START / RESUME EXAM
// ============================================

router.post(
    "/start",
    startAttempt
);


// ============================================
// SAVE ANSWER
// ============================================

router.post(
    "/answer",
    saveStudentAnswer
);


// ============================================
// GET SAVED ANSWERS
// ============================================

router.get(
    "/:attemptId/answers",
    getStudentAnswers
);


// ============================================
// SUBMIT SPECIFIC ATTEMPT
// ============================================

router.post(
    "/:attemptId/submit",
    submitStudentAttempt
);


// ============================================
// OLD SUBMIT ENDPOINT
// ============================================

router.post(
    "/submit",
    submitAttempt
);


module.exports = router;