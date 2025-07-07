const express = require('express');
const router = express.Router();
const Resume = require('../models/Resume');

// Create a new resume
router.post('/', async (req, res) => {
  try {
    const resume = new Resume(req.body.data);
    const savedResume = await resume.save();
    res.status(201).json({ data: savedResume });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get all resumes for a user
router.get('/user/:email', async (req, res) => {
  try {
    const resumes = await Resume.find({ userEmail: req.params.email });
    res.json({ data: resumes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get a specific resume
router.get('/:id', async (req, res) => {
  try {
    const resume = await Resume.findOne({ resumeid: req.params.id });
    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }
    res.json({ data: resume });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update a resume
router.put('/:id', async (req, res) => {
  try {
    const resume = await Resume.findOneAndUpdate(
      { resumeid: req.params.id },
      { $set: req.body.data },
      { new: true }
    );
    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }
    res.json({ data: resume });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete a resume
router.delete('/:id', async (req, res) => {
  try {
    const resume = await Resume.findOneAndDelete({ resumeid: req.params.id });
    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }
    res.json({ message: 'Resume deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router; 