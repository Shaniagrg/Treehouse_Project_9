'use strict';

// load modules
const {User} = require('../models')
const bcrypt = require ('bcryptjs');
const auth = require('basic-auth');

async function isLoggedIn (req, res, next){
    try{
        console.log("You are inside isLoggedIn");

        //intercept header
        const headerAuth = req.headers.authorization;

        //fomatting
        const authorizationValue = auth.parse(headerAuth)

        if(!authorizationValue){
            const error = new Error ('Access Denied');
            error.status = 401;
            return next(error);
        }

        //finds email address and returns the row that include the email Address
        let userAuthorize = await User.findOne({
            where: {
                emailAddress: authorizationValue.name
            }
        });
        
        //if there's no email address access denied
        if (!userAuthorize){
            const error = new Error ('Access Denied');
            error.status = 401;
            return next(error);
        }
        
        // Load hash from your password DB
        const decryptPassword = await bcrypt.compare(authorizationValue.pass, userAuthorize.password); // true

        //if wrong password deny access
        if (!decryptPassword){
            const error = new Error ('Access Denied');
            error.status = 401;
            return next(error);
        }

        req.currentUser = userAuthorize; // lets routes know who's logged in
        next();
    }catch(error){
        next(error);
    }

    
};
module.exports = isLoggedIn;