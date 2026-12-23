const connectDB = require('./database');

// 1. Get All Users
async function getAllUsers() {
    const db = await connectDB();

    try {
        const [rows] = await db.execute("SELECT * FROM users");
        console.log(rows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 2. Get User By ID
async function getUserById(userId) {
    const db = await connectDB();

    try {
        const [rows] = await db.execute(
            "SELECT * FROM users WHERE id = ?", [userId]
        );
        console.log(rows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 3. Get User By Email
async function getUserByEmail(email) {
    const db = await connectDB();

    try {
        const [rows] = await db.execute(
            "SELECT * FROM users WHERE email = ?", [email]
        );
        console.log(rows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 4. Create User
async function createUser(name, email, password, phone, designation, role) {
    const db = await connectDB();

    try {
        const [result] = await db.execute(
            `INSERT INTO users
            (name, email, password, phone, designation, role)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [name, email, password, phone, designation, role]
        );

        console.log("New User ID:", result.insertId);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 5. Update User
async function updateUser(userId, name, phone, designation) {
    const db = await connectDB();

    try {
        const [result] = await db.execute(
            `UPDATE users
             SET name = ?, phone = ?, designation = ?
             WHERE id = ?`,
            [name, phone, designation, userId]
        );

        console.log("Affected Rows:", result.affectedRows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 6. Update User Status
async function updateUserStatus(userId, status) {
    const db = await connectDB();

    try {
        const [result] = await db.execute(
            "UPDATE users SET status = ? WHERE id = ?",
            [status, userId]
        );

        console.log("Affected Rows:", result.affectedRows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 7. Delete User
async function deleteUser(userId) {
    const db = await connectDB();

    try {
        const [result] = await db.execute(
            "DELETE FROM users WHERE id = ?", [userId]
        );

        console.log("Affected Rows:", result.affectedRows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// Export all functions
module.exports = {
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser,
    updateUser,
    updateUserStatus,
    deleteUser
};