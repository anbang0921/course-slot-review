const express = require('express');
const review = require('../defReview');
const course = require('../defCourse');
const router = express.Router();

//取得所有教授名單
router.get('/professors', async (req, res) => {
    try {
        const professors = await course.distinct('professor');
        res.json(professors);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'server error' });
    }
});

//篩選特定教授的課程
router.get('/professors/courses', async (req, res) => {
    try{
        const{ professor } = req.query;
        if(!professor){
             return res.status(400).json({ error: 'no professor' });
        }
        const courses = await course.find(
            { professor },
            { courseName: 1, className: 1, semester: 1, grade: 1, schedule: 1 }
        );
        res.json(courses);
    }catch(err){
        console.error(err);
        res.status(500).json({ error: 'server error' });
    }
});

router.get('/review/:courseId', async (req, res) => {
    try{
        const courseId = req.params.courseId;
        const reviewlist = await review.find({courseId: courseId}).sort({ createdAt: -1 });
        return res.json(reviewlist);
    }catch(err){
        console.error(err);
        if (err.name === 'CastError'){ 
            return res.status(400).json({ error: 'cast error' });
        }
        else{
            return res.status(500).json({ error: 'server error' });
        }
    }
});

router.post('/review/:courseId', async (req, res) => {
    /*
    const reviewDef = new mongoose.Schema({ //定義課程評論格式
      courseId: { type: mongoose.Schema.Types.ObjectId, 
                  ref: 'Course', required: true }, //評論哪一門課（對應 courses 的 _id）
      studentId: { type: String, required: true }, //發表人的學號
      userName: { type: String, required: true },  //發表人自取的名字
      rating: { type: Number, required: true, min: 1, max: 5 }, //星數（1到5星）
      comment: { type: String, required: true, maxlength: 30 }, //評論內容（最多30字）
      createdAt: { type: Date, default: Date.now } //發表時間（自動填現在時間）
    });
    */
    try{
        const courseId = req.params.courseId;
        const{ studentId, userName, rating, comment} = req.body;
        let myreview = new review(
            { courseId, studentId, userName, rating, comment }
        );
        await myreview.save();
        return res.status(201).json(myreview);
    }catch(err){
        console.error(err);
        if(err.name === 'ValidationError'){ 
            return res.status(400).json({ error: 'validation error' });
        }
        else if(err.name === 'CastError'){
            return res.status(400).json({ error: 'cast error' });
        }
        else{
            return res.status(500).json({ error: 'server error' });
        }
    }
});

router.delete('/review/:reviewId', async (req, res) => {
    try{
        const { studentId } = req.body;
        const reviewId = req.params.reviewId;
        if(!studentId){
            return res.status(400).json({ error: 'no studentId' });
        }
        const deletedReview = await review.findOneAndDelete({
            _id: reviewId,
            studentId: studentId
        });
        if(!deletedReview){
            return res.status(404).json({ error: 'no review or no permission ' });
        }
        return res.status(200).json({
            message: 'has deleted',
            deletedReview
        });
    }catch(err){
        console.error(err);
        if(err.name === 'ValidationError'){ 
            return res.status(400).json({ error: 'validation error' });
        }
        else if(err.name === 'CastError'){
            return res.status(400).json({ error: 'cast error' });
        }
        else{
            return res.status(500).json({ error: 'server error' });
        }
    }
});
module.exports = router;