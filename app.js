require('dotenv').config();

const express = require('express');
const cors = require('cors');
const {MongoClient} = require('mongodb');
const coursesRouter = require('./routers/courses');
const courseInfoRouter = require('./routers/course_info');

const app = express();
const PORT = process.env.PORT
const mongo_url = process.env.mongo_url;  
const db_name = process.env.db_name;

app.use(cors());
app.use(express.json());

async function startServer(){
    const client = new MongoClient(mongo_url);
    try{
        await client.connect();
        console.log('success connect mongodb');
        const db = client.db(db_name);
        app.use('/api', coursesRouter(db));
        app.use('/api', courseInfoRouter(db));
        app.listen(PORT, () => {
            console.log(`server running：http://localhost:${PORT}`);
        });
    }catch(err){
        console.error('server failed：', err);
        process.exit(1);
    }
}
startServer();