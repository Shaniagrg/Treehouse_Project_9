'use strict';

// load modules
const express = require('express');
const router = express.Router();
const {Course} = require('../models')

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
    let course = await Course.findAll();
    res.status(200).json({ course});
}));

module.exports = router;