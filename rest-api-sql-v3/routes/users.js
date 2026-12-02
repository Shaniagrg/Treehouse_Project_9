'use strict';

// load modules
const express = require('express');
const router = express.Router();
const {User} = require('../models')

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

//Route that returns a list of users
router.get('/users', async (req, res)=> {
    let users = await User.findAll();
    res.status(200).json({ users});
});

//Route that creates new user
router.post('/users', async (req,res) => {  
    try{
        await User.create(req.body);
        console.log(req.body);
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

module.exports = router;