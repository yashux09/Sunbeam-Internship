const connectDB = require('./database');

// 1. Get All Modules
async function getAllModules() {
    const db = await connectDB();

    try {
        const [rows] = await db.execute("SELECT * FROM modules");
        console.log(rows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 2. Get Module By ID
async function getModuleById(moduleId) {
    const db = await connectDB();

    try {
        const [rows] = await db.execute(
            "SELECT * FROM modules WHERE id = ?",
            [moduleId]
        );

        console.log(rows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 3. Get Modules By Course
async function getModulesByCourse(courseId) {
    const db = await connectDB();

    try {
        const [rows] = await db.execute(
            "SELECT * FROM modules WHERE courseId = ?",
            [courseId]
        );

        console.log(rows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 4. Create Module
async function createModule(courseId, moduleName, description, plannedHours) {
    const db = await connectDB();

    try {
        const [result] = await db.execute(
            `INSERT INTO modules
            (courseId, moduleName, description, plannedHours)
            VALUES (?, ?, ?, ?)`,
            [courseId, moduleName, description, plannedHours]
        );

        console.log("New Module ID:", result.insertId);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 5. Update Module
async function updateModule(moduleId, moduleName, description, plannedHours) {
    const db = await connectDB();

    try {
        const [result] = await db.execute(
            `UPDATE modules
             SET moduleName = ?, description = ?, plannedHours = ?
             WHERE id = ?`,
            [moduleName, description, plannedHours, moduleId]
        );

        console.log("Affected Rows:", result.affectedRows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 6. Update Module Status
async function updateModuleStatus(moduleId, status) {
    const db = await connectDB();

    try {
        const [result] = await db.execute(
            "UPDATE modules SET status = ? WHERE id = ?",
            [status, moduleId]
        );

        console.log("Affected Rows:", result.affectedRows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

// 7. Delete Module
async function deleteModule(moduleId) {
    const db = await connectDB();

    try {
        const [result] = await db.execute(
            "DELETE FROM modules WHERE id = ?",
            [moduleId]
        );

        console.log("Affected Rows:", result.affectedRows);
    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

module.exports = {
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
};