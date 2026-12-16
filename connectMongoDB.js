
const mongoose = require('mongoose');

require('dotenv').config(); //讀取 .env檔

async function connectDB() { //等資料庫連到再跑
  await mongoose.connect(process.env.MONGO_URI); //連到MongoDB 從 .env 的 MONGO_URI 拿網址
  console.log('連線資料庫成功!');
}

module.exports = connectDB;