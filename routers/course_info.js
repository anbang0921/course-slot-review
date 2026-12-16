const express = require('express');
const mongoose = require('mongoose');
const Course = require('../defCourse');
const router = express.Router();

router.get('/courses_info/:id', async (req, res) => {
    try{
        const id = req.params.id;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({ error: 'incorrect class id' });
        }
        const course = await Course.findById(id);
        if(!course){
            return res.status(404).json({ error: 'cant find class' });
        }
        res.json(course);
    }catch(err){
        console.error(err);
        res.status(500).json({ error: 'server error' });
    }
});

module.exports = router;