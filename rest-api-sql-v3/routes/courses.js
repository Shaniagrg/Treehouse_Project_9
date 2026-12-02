'use strict';

// load modules
const express = require('express');
const router = express.Router();
const {Course, User} = require('../models')
const isLoggedIn = require('../middleware/middleware.js');

//Handler function to wrap each route
function asyncHandler(cb){
    return async (req, res, next) => {
        try{
            await cb(req,res,next);
        }catch(error){
            //Forward error to the global error handler
            next(error);
        }
    }
};


//Route that returns all courses including the User object
router.get('/courses', async (req, res)=> {
    let courses = await Course.findAll({
        include: [
            {
            model: User,
            as: 'User Object'
            },
        ],
    });
    res.status(200).json({ courses});
});

router.get('/courses/:id', async (req, res)=> {
    //get the specific id using req.params
    const specificId = req.params.id;
    console.log("Id we are looking for:", specificId);

    //gets the value from the specific id
    let course = await Course.findByPk(specificId, {
        include: [
            {
            model: User,
            as: 'User Object'
            },
        ],
    });
    res.status(200).json({course});
});

//Route that creates new course
router.post('/courses', isLoggedIn, async (req,res) => {  
    try{
        const newCourse = req.body 
        await Course.create(newCourse);
        
        console.log(newCourse);

        //set Location header to "/" and return 201
        //if you are not sending json{} add .end() oresle it will be pending
        res.location('/').status(201).end()
    }catch (error){
        console.log('ERROR: ', error.name);

        if(error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError'){
            const errors = error.errors.map(err => err.message);
            res.status(400).json({errors});
        }else{
            throw error;
        }
    }
});

//Update the corresponding course
router.put('/courses/:id', isLoggedIn, async (req,res) => {  
    try{
        //intercept ID
        const newCourseId = req.params.id;
        //Intercept payload
        const updatedCourse = req.body;
        
        //update course for the particular Id using the where condition
        await Course.update(updatedCourse, {
            where: {
                id: newCourseId
            }
        })
        
        //set Location header to "/" and return 204
        //if you are not sending json{} add .end() oresle it will be pending
        res.location('/').status(204).end()
    }catch (error){
        console.log('ERROR: ', error.name);

        if(error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError'){
            const errors = error.errors.map(err => err.message);
            res.status(400).json({errors});
        }else{
            throw error;
        }
    }
});

router.delete('/courses/:id', isLoggedIn, async (req,res) => {  
    try{
        const deleteCourse = req.params.id; 

        //Delete the corresponding course
        await Course.destroy({
            where: {
                id: deleteCourse
            }
        })

        //set Location header to "/" and return 204
        //if you are not sending json{} add .end() oresle it will be pending
        res.location('/').status(204).end()
    }catch (error){
        console.log('ERROR: ', error.name);

        if(error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError'){
            const errors = error.errors.map(err => err.message);
            res.status(400).json({errors});
        }else{
            throw error;
        }
    }
});

module.exports = router;