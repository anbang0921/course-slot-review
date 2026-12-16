
const mongoose = require('mongoose');

const fs = require('fs');
const path = require('path');

const connectDB = require('./connectMongoDB.js');
const Course = require('./defCourse.js');

// 讀取資工系完整課程資料
const filePath = path.join(__dirname, 'courses_115.json');
const courses115 = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

async function main() {
  await connectDB(); //連線到資料庫

  await Course.deleteMany({}); //清空舊資料

  await Course.insertMany(courses115); //匯入115年度的課程
  console.log(`匯入完成！共 ${courses115.length} 筆 115 學年度課程資料`);

  await mongoose.connection.close(); //關閉資料庫連線
}

main();
