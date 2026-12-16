
const mongoose = require('mongoose');

//註冊資料格式
const userDef = new mongoose.Schema({ 
    studentId: { type: String, 
                 required: true,
                 match: [/ ^\d{8}$ /, '學號為 8 位數字'], //需剛好八位數字用字串存
                 unique: true }, //學號（必填、不能重複，有能提示 "已經被使用過了" 之功能）
    
    password: { type: String, 
                required: true }, //密碼（必填）(密碼打錯要能顯示"密碼錯誤")

    name: { type: String, 
            required: true,
            maxlength: 15, //最多15字
            unique: true } //自取的暱稱（必填、不能重複，重複要有能提示 "已經被使用過了" 之功能）
});

const User = mongoose.model('User', userDef); //會在資料庫建立 'users' 資料表

module.exports = User; //匯出
