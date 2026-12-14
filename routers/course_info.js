const express = require('express');
const { ObjectId } = require('mongodb');//get id

module.exports = function(db){
    const router = express.Router();
    router.get('/courses_info/:id', async(req, res) => {
        try{
            const id = req.params.id;
            if(!ObjectId.isValid(id)){
                return res.status(400).json({error:'課程編號格式不正確'});
            }
            const course = await db
                .collection('courses')
                .findOne({_id: new ObjectId(id)});

            if(!course){
                return res.status(404).json({error:'找不到這門課'});
            }

            res.json(course);
        }catch(err){
            console.error(err);
            res.status(500).json({error:'伺服器錯誤'});
        }
    });
    return router;
}