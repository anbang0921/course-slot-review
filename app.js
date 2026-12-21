require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');
const connectDB = require('./connectMongoDB'); 
const coursesRouter = require('./routers/courses');
const courseInfoRouter = require('./routers/course_info');
const teacherInfoRouter = require('./routers/teacher_info');
const timeTableRouter = require('./routers/timetable');
const RLrouter = require("./routers/register_login");


const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'front')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'front', 'login.html'));
});

async function startServer(){
    try{
        await connectDB(); // 連線到 MongoDB (Mongoose)
        app.use('/api', coursesRouter);      
        app.use('/api', courseInfoRouter);   
        app.use('/api', teacherInfoRouter);
        app.use('/api', timeTableRouter);
        app.use('/api', RLrouter);
        app.listen(PORT, () => {
        console.log(`server running：http://localhost:${PORT}`);
        });
    }catch (err){
        console.error('server failed：', err);
        process.exit(1);
    }
}
startServer();