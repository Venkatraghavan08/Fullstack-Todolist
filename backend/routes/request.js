const express = require('express');
const router = express.Router();
const Request = require('../models/Request');

// User submits a request
router.post('/', async (req, res) => {
    const { type, message, createdBy } = req.body;
    const request = new Request({ type, message, createdBy });
    await request.save();
    res.json(request);
});

// Admin views requests
router.get('/', async (req, res) => {
    const requests = await Request.find().populate('createdBy', 'username');
    res.json(requests);
});

// Admin approves request
router.put('/:id', async (req, res) => {
    const request = await Request.findByIdAndUpdate(req.params.id, { status: 'approved' }, { new: true });
    res.json(request);
});

module.exports = router;
