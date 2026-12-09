
const mongoose = require('mongoose');

const connectDB = require('./connectMongoDB.js');
const Course = require('./defCourse.js');

// 引入查詢函式 匯出物件再用{}擴充
const getCoursesByGrade = require('./app.js');

// 測試資料
/*
  courseName: String, //課名
  professor: String,  //教授
  grade: Number,      //年級 1代表大一 2代表大二 3代表大三 4代表大四
  semester: Number,   //1 2學期
  schedule: [{        //星期幾 + 第幾節
    day: Number, 
    nthClass: [Number] 
  }]
*/

const Samplecourses = [
  {
    courseName: '微積分',
    professor: '程教授',
    grade: 1,
    semester: 1,   
    schedule: [{ 
        day: 1, 
        nthClass: [1,2,3] 
    }]
  },
  {
    courseName: '資料結構',
    professor: '蔡教授',
    grade: 2,
    semester: 1,   
    schedule: [{ 
        day: 2, 
        nthClass: [1,2,3] 
    }]
  },
  {
    courseName: 'AI Agent 與智慧型軟體系統開發',
    professor: '藍教授',
    grade: 3,
    semester: 1,   
    schedule: [{ 
        day: 3, 
        nthClass: [1,2,3] 
    }]
  },
  {
    courseName: '物件導向軟體工程',
    professor: '阮教授',
    grade: 4,
    semester: 1,   
    schedule: [{
        day: 4, 
        nthClass: [1,2,3] 
    }]
  }
];


async function main() {
  //連線到資料庫
  await connectDB();

  //courses 資料表裡所有舊資料
  await Course.deleteMany({});

  //匯入測試課程
  await Course.insertMany(Samplecourses);
  console.log('課程資料匯入完成');

  const result = await getCoursesByGrade(2);
  console.log('大二課程：', result);

  //關閉資料庫連線
  await mongoose.connection.close();
}

main();