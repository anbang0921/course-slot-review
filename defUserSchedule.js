
const mongoose = require('mongoose');

//手動填的課表格式
const userScheduleDef = new mongoose.Schema({ 
  studentId: { type: String, 
               required: true }, //學號

  semester: Number, //第1或2學期
  
  myClasses: [{    //學生自己選的每一門課（不檢查衝堂）
    courseName: String, //課名
    credits: { type: Number, default: 0 }, //學分
    day: Number, //星期幾
    nthClass: [Number]  //第幾節
  }],

  totalCredits: { type: Number, default: 0 } //自選課程的總學分(只含選的資工系的課)

});

//存檔前 自動把自選課程的學分算出總和（不管衝堂）
userScheduleDef.pre('save', function () { 
  this.totalCredits = this.myClasses.reduce((sum, c) => sum + (c.credits || 0), 0);
});

const UserSchedule = mongoose.model('UserSchedule', userScheduleDef); //會在資料庫建立 'userschedules' 資料表

module.exports = UserSchedule; //匯出
