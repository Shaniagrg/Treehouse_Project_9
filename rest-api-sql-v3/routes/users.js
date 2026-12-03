'use strict';

// load modules
const express = require('express');
const router = express.Router();
const {User} = require('../models')
const bcrypt = require ('bcryptjs');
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


//Route that returns a list of users
router.get('/users', isLoggedIn, asyncHandler(async (req, res, next) => {
    const {id, firstName, lastName, emailAddress} = req.currentUser;
    try{
        console.log("Hello welcome");
        let users = await User.findAll();
        res.status(200).json({ 
            id,
            firstName,
            lastName,
            emailAddress
        });
    }catch(error){
        next(error)
    }
    
}));

//Route that creates new user
router.post('/users', asyncHandler(async (req,res) => {  
    try{
        
        const newUser = req.body 
        
        //hash a password
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(newUser.password, salt);
        // Store hash in your password DB
        
        console.log("password encrypt: ", hash);
        //assign the encrypted password to newUser.password
        newUser.password = hash;

        await User.create(newUser);
        
        console.log(newUser);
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
}));

module.exports = router;