const mongoose = require('mongoose');

const receiverSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['Blood', 'Organ'],
        required: true,
    },
    blood_type: {
        type: String,
        required: true,
    },
    reason: {
        type: String,
        required: true,
    },
}, { timestamps: true });

const Receiver = mongoose.model('Receiver', receiverSchema);

module.exports = Receiver;
