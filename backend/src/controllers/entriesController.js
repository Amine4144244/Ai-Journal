const Entry = require('../models/Entry');
const Joi = require('joi');
const aiClient = require('../services/aiClient');

// Validate entry input
const entrySchema = Joi.object({
  title: Joi.string().required(),
  content: Joi.string().required(),
  tags: Joi.array().items(Joi.string()),
});

// Create a new entry
exports.createEntry = async (req, res, next) => {
  try {
    const { error } = entrySchema.validate(req.body);
    if (error) {
      console.error("Validation Error:", error.details[0].message);
      return res.status(400).json({ error: error.details[0].message });
    }

    const { title, content, tags } = req.body;
    const entry = await Entry.create({
      userId: req.user.id,
      title,
      content,
      tags,
      analysisPending: true,
    });

    // Call AI microservice for analysis
    try {
      const analysis = await aiClient.analyzeText(content);
      entry.mood = analysis.mood;
      entry.sentimentScore = analysis.sentiment_score;
      entry.summary = analysis.summary;
      entry.analysisPending = false;
      await entry.save();
    } catch (aiError) {
      console.error('AI analysis failed for entry:', entry._id, aiError.message);
      entry.analysisError = true;
      await entry.save();
    }

    res.status(201).json({ status: 'success', entry });
  } catch (err) {
    next(err);
  }
};

// Get all entries for a user
exports.getAllEntries = async (req, res, next) => {
  try {
    const entries = await Entry.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({ status: 'success', results: entries.length, entries });
  } catch (err) {
    next(err);
  }
};

// Get a single entry
exports.getEntryById = async (req, res, next) => {
  try {
    const entry = await Entry.findOne({ _id: req.params.id, userId: req.user.id });
    if (!entry) {
      return res.status(404).json({ error: 'Entry not found' });
    }
    res.status(200).json({ status: 'success', entry });
  } catch (err) {
    next(err);
  }
};

// Delete an entry
exports.deleteEntry = async (req, res, next) => {
  try {
    const entry = await Entry.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!entry) {
      return res.status(404).json({ error: 'Entry not found' });
    }
    res.status(204).json({ status: 'success', data: null });
  } catch (err) {
    next(err);
  }
};

// Update an entry
exports.updateEntry = async (req, res, next) => {
  try {
    const { error } = entrySchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { title, content, tags } = req.body;
    const entry = await Entry.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { title, content, tags, updatedAt: Date.now(), analysisPending: true },
      { new: true, runValidators: true }
    );

    if (!entry) return res.status(404).json({ error: 'Entry not found' });

    // Call AI microservice for analysis
    try {
      const analysis = await aiClient.analyzeText(content);
      entry.mood = analysis.mood;
      entry.sentimentScore = analysis.sentiment_score;
      entry.summary = analysis.summary;
      entry.analysisPending = false;
      await entry.save();
    } catch (aiError) {
      console.error('AI analysis failed for entry:', entry._id, aiError.message);
      entry.analysisError = true;
      await entry.save();
    }

    res.status(200).json({ status: 'success', entry });
  } catch (err) {
    next(err);
  }
};