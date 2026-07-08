const mongoose = require('mongoose')

const donorSchema = new mongoose.Schema({
    name: { 
        type: String, required: true 
    },
    blood_type: {
         type: String, require: true 
    },
    type: {
         type: String, enum: ['Blood', 'Organ'],require: true 
    },
    location: {
        type: String, required: true
    },
    contact: {
        type: String, required: true 
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
},{
    timestamps: true,   
  });

  const Donor = mongoose.model('Donor', donorSchema);

  module.exports = Donor;