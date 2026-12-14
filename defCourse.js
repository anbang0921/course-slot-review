
const mongoose = require('mongoose');

const coursedef = new mongoose.Schema({ //定義格式
    
  year: Number,       //學年度
  courseCode: String, //課號
  courseName: String, //課名
  className: String,  //班級
  professor: String,  //教授
  credits: Number,    //學分
  category: String,   //必修或選修 A-必修、B-選修
  grade: Number,      //年級 1代表大一 2代表大二 3代表大三 4代表大四
  semester: Number,   //1 2學期
  schedule: [{        //星期幾 + 第幾節
    day: Number, 
    nthClass: [Number] 
  }]

});

const Course = mongoose.model('Course', coursedef); //會在資料庫裡建立一個叫 'courses' 的資料表存資料

module.exports = Course; //匯出