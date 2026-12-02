const db = require("../config/db");


// ============================================
// CREATE ATTEMPT
// ============================================

exports.createAttempt = async (
    student_id,
    exam_id
) => {

    const result = await db.query(
        `
        INSERT INTO exam_attempts
        (
            student_id,
            exam_id,
            status
        )
        VALUES
        (
            $1,
            $2,
            'in_progress'
        )
        RETURNING *
        `,
        [
            student_id,
            exam_id
        ]
    );

    return result.rows[0];
};



// ============================================
// GET ATTEMPT
// ============================================

exports.getAttempt = async (
    attempt_id
) => {

    const result = await db.query(
        `
        SELECT *
        FROM exam_attempts
        WHERE id = $1
        `,
        [
            attempt_id
        ]
    );

    return result.rows[0] || null;
};



// ============================================
// GET ACTIVE ATTEMPT
// ============================================

exports.getActiveAttempt = async (
    student_id,
    exam_id
) => {

    const result = await db.query(
        `
        SELECT *
        FROM exam_attempts
        WHERE student_id = $1
        AND exam_id = $2
        AND status = 'in_progress'
        ORDER BY started_at DESC
        LIMIT 1
        `,
        [
            student_id,
            exam_id
        ]
    );

    return result.rows[0] || null;
};



// ============================================
// SAVE / UPDATE ANSWER
// ============================================

exports.saveAnswer = async (
    attempt_id,
    question_id,
    answer_data
) => {

    const result = await db.query(
        `
        INSERT INTO student_answers
        (
            attempt_id,
            question_id,
            answer_text,
            answer_data,
            updated_at
        )
        VALUES
        (
            $1,
            $2,
            '',
            $3::jsonb,
            CURRENT_TIMESTAMP
        )

        ON CONFLICT
        (
            attempt_id,
            question_id
        )

        DO UPDATE SET

            answer_data =
                EXCLUDED.answer_data,

            updated_at =
                CURRENT_TIMESTAMP

        RETURNING *
        `,
        [
            attempt_id,
            question_id,
            JSON.stringify(
                answer_data || []
            )
        ]
    );

    return result.rows[0];
};



// ============================================
// GET ANSWERS
// ============================================

exports.getAnswers = async (
    attempt_id
) => {

    const result = await db.query(
        `
        SELECT
            id,
            attempt_id,
            question_id,
            answer_text,
            answer_data,
            marks_obtained,
            feedback,
            created_at,
            updated_at

        FROM student_answers

        WHERE attempt_id = $1

        ORDER BY question_id
        `,
        [
            attempt_id
        ]
    );

    return result.rows;
};



// ============================================
// SUBMIT ATTEMPT
// ============================================

exports.submitAttempt = async (
    attempt_id
) => {

    const result = await db.query(
        `
        UPDATE exam_attempts

        SET
            status = 'submitted',
            submitted_at = CURRENT_TIMESTAMP

        WHERE id = $1

        RETURNING *
        `,
        [
            attempt_id
        ]
    );

    return result.rows[0];
};