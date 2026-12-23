const mysql= require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config();

async function connectDB(){
    try{
        const db =await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });
        console.log("Database Connected Successfully..!!")
        return db;
    }catch(err){
        console.log("Database Connection Error",err.message);

    }
}
module.exports=connectDB;

