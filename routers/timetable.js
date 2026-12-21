const classtable = require('../defUserSchedule');
const express = require('express');
const router = express.Router();
const course = require('../defCourse');

router.post('/timetable', async (req, res)=> {
    try{
        const { studentId, semester, myClasses, grade, className } = req.body;
        if(!studentId){
            return res.status(400).json({ error : 'student id error'});
        }
        if(!semester || (semester != '1' && semester != '2')){
            return res.status(400).json({ error : 'incorrect semester'});
        }
        let userClassTable = await classtable.findOne(
            { studentId, semester }
        );
        if(!userClassTable){
            if (!grade || !className) {
                return res.status(400).json({ error: 'provide info' });
            }
            userClassTable = new classtable({ studentId, semester });
            const fullClassName = (className === 'A' || className === 'B') ? `${grade}年${className}班`: className;
            const requiredCourses = await course.find(
                { grade: grade, className: fullClassName, category: 'A-必修', semester: semester }
            );
            const defaultClasses = [];
            for (const c of requiredCourses) {
                if (c.schedule && c.schedule.length > 0) {
                    c.schedule.forEach((slot, index) => {
                        defaultClasses.push({
                            courseName: c.courseName,
                            credits: index === 0 ? c.credits : 0, // 同一門課上多天時，僅第一筆計入學分
                            day: slot.day,
                            nthClass: slot.nthClass
                        });
                    });
                }
            }
            userClassTable.myClasses = defaultClasses;
        }
        else{
            if(!Array.isArray(myClasses)){
                return res.status(400).json({ error: 'invalid myClasses' });
            }
            userClassTable.myClasses = myClasses;
        }
        await userClassTable.save();
        return res.json(userClassTable)
    }catch(err){
        console.error(err);
        res.status(500).json({ error: 'server error' });
    }
});

router.get('/timetable', async (req, res) => {
    try{
        const studentId = req.query.studentId;
        const semester = Number(req.query.semester);
        if(!studentId){
            return res.status(400).json({ error : 'student id error'});
        }
        if(semester !== 1 && semester !== 2){
            return res.status(400).json({ error: 'incorrect semester' });
        }
        const userClassTable = await classtable.findOne({ studentId, semester });
        if(!userClassTable){
            return res.status(404).json({ error: 'timetable not found' });
        }
        return res.json(userClassTable);
    }catch(err){
        console.error(err);
        res.status(500).json({ error: 'server error' });
    }
});

module.exports = router;