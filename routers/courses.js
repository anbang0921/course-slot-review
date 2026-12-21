const express = require('express');
const Course = require('../defCourse');
const router = express.Router();
const classtable = require('../defUserSchedule');
router.get('/courses', async (req, res) => {
    try{
        const grade = Number(req.query.grade);
        const semester = Number(req.query.semester);
        const className = req.query.className;
        const studentId = req.query.studentId;
        if(grade != 1 && grade != 2 && grade != 3 && grade != 4){
            return res.status(400).json({ error: 'incorrect grade' });
        }
        if(semester != 1 && semester != 2){
            return res.status(400).json({ error: 'incorrect semester' });
        }
        const filter = { grade: grade, semester: semester };
        if(className){
            filter.className = `${grade}年${className}班`;
        }
        let courses = await Course.find(
            filter,
            { courseName: 1, className: 1, professor: 1, schedule: 1, category: 1, credits: 1 }
        );
        let totalCredits = 0;
        if(studentId){
            const userClassTable = await classtable.findOne({ studentId, semester });
            if(userClassTable && userClassTable.myClasses.length > 0){
                const occupiedSlots = new Set();
                for (const item of userClassTable.myClasses) {
                    totalCredits += Number(item.credits) || 0;
                    for (const period of (item.nthClass || [])) {
                        occupiedSlots.add(`${item.day}-${period}`);
                    }
                }
                // 留完全不時段重疊的課程
                courses = courses.filter(course => {
                    const hasConflict = (course.schedule).some(slot =>
                        (slot.nthClass).some(period =>
                            occupiedSlots.has(`${slot.day}-${period}`)
                        )
                    );
                    return !hasConflict;
                });
            }
        }
        res.json({ totalCredits, courses });
    }catch(err){
        console.error(err);
        res.status(500).json({ error: 'server error' });
    }
});

module.exports = router;
