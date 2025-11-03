const express = require('express');
const entriesController = require('../controllers/entriesController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.post('/', entriesController.createEntry);
router.get('/', entriesController.getEntries);
router.get('/:id', entriesController.getEntry);
router.put('/:id', entriesController.updateEntry);
router.delete('/:id', entriesController.deleteEntry);

module.exports = router;