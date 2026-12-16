
const mongoose = require('mongoose');

const reviewDef = new mongoose.Schema({ //定義課程評論格式

  courseId: { type: mongoose.Schema.Types.ObjectId, 
              required: true,
              ref: 'Course' }, //評論哪一門課（對應courses的ID）

  studentId: { type: String, 
               required: true }, //發表人的學號

  userName: { type: String, 
              required: true },  //發表人自取的名字

  rating: { type: Number, 
            required: true, 
            min: 1, max: 5 }, //星數（1到5星）

  comment: { type: String, 
             required: true, 
             maxlength: 30 }, //評論內容（最多30字）

  createdAt: { type: Date, 
               default: Date.now } //發表時間（自動填現在時間）
});

const Review = mongoose.model('Review', reviewDef); //會在資料庫建立一個叫 'reviews' 的資料表

module.exports = Review; //匯出
