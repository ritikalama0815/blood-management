const express = require('express');
const Receiver = require('./receivers.model')
const {
    postAReceiver,
    getAllReceivers,
    getSingleReceiver,
    updateReceiver,
    deleteReceiver,
    getMatchingDonors,
} = require('./receivers.controller');

const router = express.Router();

router.post('/form', postAReceiver);
router.post('/create-receiver', postAReceiver); // Add a receiver
router.get('/matching-donors', getMatchingDonors);
router.get('/', getAllReceivers); // Get all receivers
router.get('/:id', getSingleReceiver); // Get a single receiver
router.put('/edit/:id', updateReceiver); // Update a receiver
router.delete('/:id', deleteReceiver); // Delete a receiver

module.exports = router;
