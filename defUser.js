
const mongoose = require('mongoose');

//註冊資料格式
const userDef = new mongoose.Schema({ 
    studentId: { type: String, required: true, unique: true }, //學號（必填、不能重複，重複要有能提示"已經被使用過了" 之功能）
    password: { type: String, required: true },                //密碼（必填）
    name: { type: String, required: true, unique: true }       //自取的名字（必填、不能重複，重複要有能提示"已經被使用過了" 之功能）
});

const User = mongoose.model('User', userDef); //會在資料庫建立 'users' 資料表

module.exports = User; //匯出
