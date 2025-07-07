const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  resumeid: {
    type: String,
    required: true,
    unique: true
  },
  userEmail: {
    type: String,
    required: true
  },
  userName: {
    type: String,
    required: true
  },
  firstName: { type: String, default: "" },
  lastName: { type: String, default: "" },
  jobTitle: { type: String, default: "" },
  address: { type: String, default: "" },
  phone: { type: String, default: "" },
  email: { type: String, default: "" },
  summery: { type: String, default: "" },
  Experience: { type: [Object], default: [] },
  education: { type: [Object], default: [] },
  skills: { type: [Object], default: [] }
}, {
  timestamps: true
});

module.exports = mongoose.model('Resume', resumeSchema); 