const express = require('express');
const Donor = require('./donors.model');
const { postADonor, getAllDonors, getSingleDonor, UpdateDonor } = require('./donors.controller');
const router = express.Router();



router.post('/form', postADonor);

//add a donor info
router.post('/create-donor', postADonor)

//get all donors
router.get("/", getAllDonors)

//single donor endpoint
router.get("/:id", getSingleDonor)

//update donors info
router.put("/edit/:id", UpdateDonor)

//delete donors info
router.delete("/:id")

module.exports = router;







//frontend -> backend server -> controller -> schemas -> database 
//-> send data to server -> back to frontend

//post = when submit somthing from frontend to db 
//get = when get something from db
//put/patch = when edit or update something
//delete