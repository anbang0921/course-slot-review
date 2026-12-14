const express = require('express');

module.exports = function(db){
    const router = express.Router();
    router.get('/courses',async(req, res)=>{
        try{
            const grade = Number(req.query.grade);
            const semester = Number(req.query.semester);
            if(grade!=1 && grade!=2 && grade!=3 && grade!=4){
                return res.status(400).json({error:'年級不正確'});
            }
            if(semester!=1 && semester!=2){
                return res.status(400).json({error:'incorrect semester'});
            }
            const courses = await db
            .collection('courses')
            .find({grade:grade, semester:semester})
            .project({ coursesName: 1, professor: 1, schedule: 1 })
            .toArray();
            res.json(courses);
        } catch(err){
            console.error(err);
            res.status(500).json({error:'伺服器錯誤'});
        }
    });
    return router;
};
