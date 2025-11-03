const express = require('express');
const router = express.Router();
const {
  createEntry,
  getAllEntries,
  getEntryById,
  updateEntry,
  deleteEntry,
} = require('../controllers/entriesController');
const authMiddleware = require('../middleware/authMiddleware');

// Protect all routes, user must be logged in
router.use(authMiddleware);

router.route('/').get(getAllEntries).post(createEntry);

router.route('/:id').get(getEntryById).patch(updateEntry).delete(deleteEntry);

module.exports = router;