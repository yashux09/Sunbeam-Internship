// const users = require('./users');

// async function main() {

//     console.log("Application Started!");

//     // 1. Display all users
//     await users.getAllUsers();

//     // 2. Find user by ID
//     await users.getUserById(1);

//     // 3. Find user by email
//     await users.getUserByEmail('yash@gmail.com');

//     // 4. Create new user
//     // await users.createUser(
//     //     'Amit',
//     //     'amit@gmail.com',
//     //     '12345',
//     //     '9876543213',
//     //     'Developer',
//     //     'User'
//     // );

//     // 5. Update user
//     // await users.updateUser(1, 'Yash Updated', '9876543210', 'Senior Developer');

//     // 6. Update status
//     // await users.updateUserStatus(1, 'Inactive');

//     // 7. Delete user
//     // await users.deleteUser(3);

//     console.log("Application Ended!");
// }

// main();
// const courses = require('./courses');

// async function main() {

//     console.log("Application Started!");

//     // 1. Get All Courses
//     await courses.getAllCourses();

//     // 2. Get Course By ID
//     await courses.getCourseById(1);

//     // 3. Get Courses By Status
//     await courses.getCoursesByStatus('Active');

//     // 4. Create Course
//     // await courses.createCourse(
//     //     'Java Programming',
//     //     'Core Java Course',
//     //     '2026-03-01',
//     //     '2026-06-30',
//     //     120
//     // );

//     // 5. Update Course
//     // await courses.updateCourse(
//     //     1,
//     //     'Full Stack Development Updated',
//     //     'Updated MERN course',
//     //     '2026-01-01',
//     //     '2026-07-30',
//     //     250
//     // );

//     // 6. Update Status
//     // await courses.updateCourseStatus(1, 'Inactive');

//     // 7. Delete Course
//     // await courses.deleteCourse(2);

//     console.log("Application Ended!");
// }

// main();

const modules = require('./modules');

async function main() {

    console.log("Application Started!");

    // 1. Get All Modules
    await modules.getAllModules();

    // 2. Get Module By ID
    await modules.getModuleById(1);

    // 3. Get Modules By Course
    await modules.getModulesByCourse(1);

    // 4. Create Module
    // await modules.createModule(
    //     1,
    //     'React JS',
    //     'Frontend JavaScript Library',
    //     40
    // );

    // 5. Update Module
    // await modules.updateModule(
    //     1,
    //     'HTML Updated',
    //     'Updated HTML and CSS',
    //     35
    // );

    // 6. Update Module Status
    // await modules.updateModuleStatus(1, 'Inactive');

    // 7. Delete Module
    // await modules.deleteModule(3);

    console.log("Application Ended!");
}

main();