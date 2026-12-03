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
router.get('/courses', asyncHandler(async (req, res)=> {
    const courses = await Course.findAll({
        include: [
            {
            model: User,
            as: 'User Object',
            attributes: {exclude: ['password', 'createdAt', 'updatedAt']}
            },
        ],
        attributes: {exclude: ['createdAt', 'updatedAt']}
    });
    res.status(200).json({ courses});
}));

router.get('/courses/:id', asyncHandler(async (req, res)=> {
    //get the specific id using req.params
    const specificId = req.params.id;
    console.log("Id we are looking for:", specificId);

    //gets the value from the specific id
    const course = await Course.findByPk(specificId, {
        include: [
            {
            model: User,
            as: 'User Object',
            attributes: {exclude: ['password', 'createdAt', 'updatedAt']}
            },
        ],
        attributes: {exclude: ['createdAt', 'updatedAt']}
    });
    if(!course){
        return res.status(404).json({message: 'Course not found'});
    }
    res.status(200).json({course});
}));

//Route that creates new course
router.post('/courses', isLoggedIn, asyncHandler(async (req,res) => {  
    //store created course to read its id
    const newCourse = await Course.create(req.body);
    console.log(newCourse);

    //sets the Location header to the URI for the course
    res.location(`/courses/${newCourse.id}`).status(201).end()
}));

//Update the corresponding course
router.put('/courses/:id', isLoggedIn, asyncHandler(async (req,res) => {  
    
    //intercept ID
    const newCourseId = req.params.id;
    //Intercept payload
    const updatedCourse = req.body;
    const course = await Course.findByPk(newCourseId);
    
    if(!course){
        return res.status(404).json({message: 'Course not found'});
    }

    if(course.userId && req.currentUser && course.userId !== req.currentUser.id){
        return res.status(403).json({message: 'Access denied: you do not own this course'});
    }
    //update course for the particular Id using the where condition
    await course.update(updatedCourse) 
    res.status(204).end();
}));

router.delete('/courses/:id', isLoggedIn, asyncHandler(async (req,res) => {  
    const deleteCourse = req.params.id; 
    const course = await Course.findByPk(deleteCourse);

    if(!course){
        return res.status(404).json({message: 'Course not found'});
    }

    if(course.userId && req.currentUser && course.userId !== req.currentUser.id){
        return res.status(403).json({message: 'Access denied: you do not own this course'});
    }

    //Delete the corresponding course
    await course.destroy()
    res.status(204).end()
}));

module.exports = router;