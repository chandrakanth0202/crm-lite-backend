const express = require('express');
const router = express.Router({ mergeParams: true });
const { requireAuth } = require('../middleware/auth');
const notes = require('../controllers/notesController');

router.use(requireAuth);

// Paths are mounted under /leads in index.js,
// so these resolve to /leads/:id/notes
router.post('/:id/notes', notes.addNote);
router.get('/:id/notes', notes.listNotes);

module.exports = router;

