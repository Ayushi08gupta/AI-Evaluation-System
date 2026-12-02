const db = require("../databases/connection");

// Find a user using email
const findUserByEmail = async (email) => {
    const result = await db.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );

    return result.rows[0];
};


// Create a new user
const createUser = async (name, email, password, role) => {
    const result = await db.query(
        `
        INSERT INTO users (name, email, password, role)
        VALUES ($1, $2, $3, $4)
        RETURNING id, name, email, role, created_at
        `,
        [name, email, password, role]
    );

    return result.rows[0];
};


module.exports = {
    findUserByEmail,
    createUser
};