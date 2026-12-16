const express = require('express');
const user = require('../defUser');
const router = express.Router();
/*
const userDef = new mongoose.Schema({ 
    studentId: { type: String, required: true, unique: true }, //學號（必填、不能重複，重複要有能提示"已經被使用過了" 之功能）
    password: { type: String, required: true },                //密碼（必填）
    name: { type: String, required: true, unique: true }       //自取的名字（必填、不能重複，重複要有能提示"已經被使用過了" 之功能）
});
*/

router.post('/register', async (req, res) => {
    try{
        const { studentId, password, name } = req.body;
        if(await user.findOne({studentId: studentId})){
            return res.status(400).json({error : 'has been registered'});
        }
        if(await user.findOne({name: name})){
            return res.status(400).json({error: 'name has been used'})
        }
        const newuser = new user({studentId: studentId, password: password, name: name});
        await newuser.save();
        return res.json({ studentId: newuser.studentId, name: newuser.name });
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

router.post('/login', async (req, res) => {
    try{
        const {studentId, password} = req.body;
        const target = await user.findOne({studentId: studentId})
        if(!target){
            return res.status(400).json({ error: 'no info' });
        }
        if(target.password != password){
            return res.status(401).json({error: 'wrong password'});
        }
        return res.json({studentId: studentId, name: target.name});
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