const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    head: {
      type: String,
      required: true,
      trim: true,
      default: 'TBA',
    },
    description: {
      type: String,
      required: true,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

const Department = mongoose.model('Department', departmentSchema);

module.exports = Department;