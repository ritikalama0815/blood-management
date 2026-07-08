const Donor = require("./donors.model");

const postADonor = async (req, res) => {
    try {
        console.log('Request body:', req.body); // Log incoming data
        const donor = new Donor(req.body); // Create a new donor
        await donor.save(); // Save to the database
        res.status(201).json(donor); // Respond with the created donor
    } catch (error) {
        console.error('Error creating donor:', error); // Log the error
        res.status(500).json({ message: 'Failed to create donor', error });
    }
};


//get all donors
const getAllDonors = async(req, res) => {
    try{
        const donors = await Donor.find().sort({createdAt: -1})
        res.status(200).send(donors)
    }catch (error) {
        console.error("Failed to fetch donors info", error);
        res.status(500).send({message: "Error to fetch donors"})
    }
}

//single donor endpoint
const getSingleDonor = async (req, res) => {
    try{
        const{id} = req.params;
        const donor = await Donor.findById(id);
        res.status(200).send(donor)
        if(!donor){
            res.status(404).send({message: "Donor not found!"})
        }
        res.status(200).send(donor)

    }catch (error) {
        console.error("Failed to fetch donors info", error);
        res.status(500).send({message: "Error to fetch donors"})
    }
}

//update donor info
const UpdateDonor = async (req, res) => {
    try{
        const{id} = req.params;
        const updatedDonor = await Donor.findByIdAndUpdate(id, req.body, {new: true});
        if(!updatedDonor){
            res.status(404).send({message: "Donor not found!"})
        }
        res.status(200).send({
            message: "Donor info updated OK",
            donor: updatedDonor
        })
    } catch (error) {
        console.error("Failed to update donors info", error);
        res.status(500).send({message: "Error to update donors"})
    }
}

const deleteADonor = async (req, res) => {
    try{
        const{id} = req.params;
        const deletedDonor = await Donor.findByIdAndDelete(id)
        if(!deletedDonor) {
            res.status(404).send({message: "Donor is not found"})
        }
        res.status(200).send({
            message: "Donor info deleted OK",
            donor: deletedDonor
        })
    }catch (error) {
        console.error("Failed to delete donors info", error);
        res.status(500).send({message: "Error to delete donors"})
    }
}

module.exports = {
    postADonor,
    getAllDonors,
    getSingleDonor,
    UpdateDonor,
    deleteADonor
}