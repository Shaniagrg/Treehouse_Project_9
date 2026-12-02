'use strict';

// load modules
const express = require('express');
const router = express.Router();
const {Course, User} = require('../models')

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
module.exports = router;