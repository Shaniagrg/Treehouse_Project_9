'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  User.init({
    firstName: {
      type: DataTypes.STRING,
      allowNull:false, //this enforces that the value must exist
      validate:{
        notNull:{
          msg: 'Required: Enter First Name'
        },
        notEmpty:{ // to prevent value from being set to an eampty string we use notEmpty validator
          msg: 'Required: Enter First Name'
        }
      }
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull:false, 
      validate:{
        notNull:{
          msg: 'Required: Enter Last Name'
        },
        notEmpty:{ 
          msg: 'Required: Enter Last Name'
        }
      }
    },
    emailAddress: {
      type: DataTypes.STRING,
      allowNull:false, 
      //each email id should be unique
      unique:{
        msg: 'The email you entered already exist'
      },
      validate:{
        notNull:{
          msg: 'Required: Enter email'
        },
        notEmpty:{ 
          msg: 'Required: Enter email'
        },
        //checks the email format
        isEmail:{
          msg: 'Please enter a valid email address'
        }

      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull:false, 
      validate:{
        notNull:{
          msg: 'Required: Enter Password'
        },
        notEmpty:{ 
          msg: 'Required: Enter password'
        },
        //Specify the length of the pasword
        // len:{
        //   args: [8,20],
        //   msg: 'The password should be between 8 and 20 characters in length'
        // }
      }
    }
  }, {
    sequelize,
    modelName: 'User',
  });

  //the associate() method is called in index.js to wire up the relationships
  User.associate = (models) => {
    //user can have multiple course
    User.hasMany(models.Course, 
      {
        //creates a coloumn in Course names userId which is a link between the nouns
        foreignKey: 'userId'
      }
    )
  }
  return User;
};