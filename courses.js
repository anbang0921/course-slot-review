const express = require('express');


module.exports = function(db){
    const router = express.Router();
    router.get('/courses',async(req, res)=>{
        try{
            const grade = Number(req.query.grade);
            if(grade!=1 && grade!=2 && grade!=3 && grade!=4){
                return res.status(400).json({error:'年級不正確'});
            }
            const courses = await db
            .collection('coursesName')
            .find({grade:grade})
            .toArray();
            res.json(courses);
        } catch(err){
            console.error(err);
            res.status(500).json({error:'伺服器錯誤'});
        }
    });
    return router;
};
