const Receiver = require('./receivers.model');
const Donor = require('../donors/donors.model');

const postAReceiver = async (req, res) => {
    try {
        // Remove any _id if it's being sent from the frontend
        const receiverData = { ...req.body };
        delete receiverData._id;  // This ensures MongoDB generates a new _id

        const receiver = new Receiver(receiverData);
        await receiver.save();
        res.status(201).json(receiver);
    } catch (error) {
        console.error('Error creating receiver:', error);
        
        // Handle duplicate key error specifically
        if (error.code === 11000) {
            return res.status(400).json({ 
                message: 'A receiver with this ID already exists', 
                error: error.message 
            });
        }

        res.status(500).json({ 
            message: 'Failed to create receiver', 
            error: error.message 
        });
    }
};// Fetch all receivers
const getAllReceivers = async (req, res) => {
    try {
        const receivers = await Receiver.find();
        res.status(200).json(receivers);
    } catch (error) {
        console.error('Error fetching receivers:', error);
        res.status(500).json({ message: 'Failed to fetch receivers', error });
    }
};

// Fetch a single receiver
const getSingleReceiver = async (req, res) => {
    try {
        const { id } = req.params;
        const receiver = await Receiver.findById(id);
        if (!receiver) {
            return res.status(404).json({ message: 'Receiver not found' });
        }
        res.status(200).json(receiver);
    } catch (error) {
        console.error('Error fetching receiver:', error);
        res.status(500).json({ message: 'Failed to fetch receiver', error });
    }
};

// Update a receiver
const updateReceiver = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedReceiver = await Receiver.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedReceiver) {
            return res.status(404).json({ message: 'Receiver not found' });
        }
        res.status(200).json(updatedReceiver);
    } catch (error) {
        console.error('Error updating receiver:', error);
        res.status(500).json({ message: 'Failed to update receiver', error });
    }
};

// Delete a receiver
const deleteReceiver = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedReceiver = await Receiver.findByIdAndDelete(id);
        if (!deletedReceiver) {
            return res.status(404).json({ message: 'Receiver not found' });
        }
        res.status(200).json(deletedReceiver);
    } catch (error) {
        console.error('Error deleting receiver:', error);
        res.status(500).json({ message: 'Failed to delete receiver', error });
    }
};

// Blood type compatibility chart - Who can receive from whom
const bloodTypeCompatibility = {
    'A+': ['A+', 'A-', 'O+', 'O-'],     // A+ can receive from these types
    'A-': ['A-', 'O-'],                 // A- can receive from these types
    'B+': ['B+', 'B-', 'O+', 'O-'],     // B+ can receive from these types
    'B-': ['B-', 'O-'],                 // B- can receive from these types
    'AB+': ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'], // AB+ can receive from all
    'AB-': ['A-', 'B-', 'AB-', 'O-'],   // AB- can receive from negative types
    'O+': ['O+', 'O-'],                 // O+ can receive from O+ and O-
    'O-': ['O-'],                       // O- can only receive from O-
};

const getMatchingDonors = async (req, res) => {
    try {
        const { type, blood_type } = req.query;
        console.log('Searching for:', { type, blood_type });

        // First, find all eligible donors of the requested type
        const allDonors = await Donor.find({
            type: type,
            infectious_transmitted_disease: false,
            $or: [
                { blood_type: { $in: bloodTypeCompatibility[blood_type] } },
                { blood_type: 'O-' }
            ]
        }).sort({ createdAt: -1 }); 
        
        // Process donors with compatibility information
        const donorsWithCompatibility = allDonors.map(donor => ({
            ...donor.toObject(),
            compatibility: {
                isPerfectMatch: donor.blood_type === blood_type,
                isUniversalDonor: donor.blood_type === 'O-',
                matchType: 
                    donor.blood_type === blood_type ? 'Perfect Match' :
                    donor.blood_type === 'O-' ? 'Universal Donor' :
                    'Compatible Donor'
            }
        }));

        // Sort donors to show O- and perfect matches first
        const sortedDonors = donorsWithCompatibility.sort((a, b) => {
            if (a.compatibility.isUniversalDonor) return -1;
            if (b.compatibility.isUniversalDonor) return 1;
            if (a.compatibility.isPerfectMatch) return -1;
            if (b.compatibility.isPerfectMatch) return 1;
            return 0;
        });

        res.status(200).json(sortedDonors);
    } catch (error) {
        console.error('Error finding matching donors:', error);
        res.status(500).json({ message: 'Failed to find matching donors', error });
    }
};
module.exports = {
    postAReceiver,
    getAllReceivers,
    getSingleReceiver,
    updateReceiver,
    deleteReceiver,
    getMatchingDonors
};
