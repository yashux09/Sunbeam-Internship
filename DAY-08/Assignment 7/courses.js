const connectDB = require('./database');

// 1. Get All Courses
async function getAllCourses() {
    const db = await connectDB();

    try {
        const [rows] = await db.execute("SELECT * FROM courses");
        console.log(rows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 2. Get Course By ID
async function getCourseById(courseId) {
    const db = await connectDB();

    try {
        const [rows] = await db.execute(
            "SELECT * FROM courses WHERE id = ?", [courseId]
        );
        console.log(rows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 3. Create Course
async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    const db = await connectDB();

    try {
        const [result] = await db.execute(
            `INSERT INTO courses
            (courseName, description, startDate, endDate, totalPlannedHours)
            VALUES (?, ?, ?, ?, ?)`,
            [courseName, description, startDate, endDate, totalPlannedHours]
        );

        console.log("New Course ID:", result.insertId);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 4. Update Course
async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    const db = await connectDB();

    try {
        const [result] = await db.execute(
            `UPDATE courses
             SET courseName = ?, description = ?, startDate = ?,
                 endDate = ?, totalPlannedHours = ?
             WHERE id = ?`,
            [courseName, description, startDate, endDate, totalPlannedHours, courseId]
        );

        console.log("Affected Rows:", result.affectedRows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 5. Update Course Status
async function updateCourseStatus(courseId, status) {
    const db = await connectDB();

    try {
        const [result] = await db.execute(
            "UPDATE courses SET status = ? WHERE id = ?",
            [status, courseId]
        );

        console.log("Affected Rows:", result.affectedRows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 6. Delete Course
async function deleteCourse(courseId) {
    const db = await connectDB();

    try {
        const [result] = await db.execute(
            "DELETE FROM courses WHERE id = ?", [courseId]
        );

        console.log("Affected Rows:", result.affectedRows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 7. Get Courses By Status
async function getCoursesByStatus(status) {
    const db = await connectDB();

    try {
        const [rows] = await db.execute(
            "SELECT * FROM courses WHERE status = ?", [status]
        );

        console.log(rows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

module.exports = {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    getCoursesByStatus
};