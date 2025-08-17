const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { listLeads, createLead, getLead, updateLead, deleteLead } = require('../controllers/leadsController');

router.get('/', auth, listLeads);
router.post('/', auth, createLead);
router.get('/:id', auth, getLead);
router.put('/:id', auth, updateLead);
router.delete('/:id', auth, deleteLead);

module.exports = router;
