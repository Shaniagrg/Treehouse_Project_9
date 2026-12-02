'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Course extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Course.init({
    title: {
      type: DataTypes.STRING,
      allowNull:false, 
      validate:{
        notNull:{
          msg: 'Required: Enter Title'
        },
        notEmpty:{ 
          msg: 'Required: Enter Title'
        }
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull:false, 
      validate:{
        notNull:{
          msg: 'Required: Enter Description'
        },
        notEmpty:{ 
          msg: 'Required: Enter Description'
        }
      }
    },
    estimatedTime: {
      type: DataTypes.STRING
    },
    materialsNeeded: {
      type: DataTypes.STRING
    }
  }, {
    sequelize,
    modelName: 'Course',
  });

  Course.associate = (models) => {
    //each Course belong to 1 User via the userId column in Course
    Course.belongsTo(models.User,
      {
        foreignKey: 'userId',
        as: 'User Object'
      }
    );
  }
  return Course;
};