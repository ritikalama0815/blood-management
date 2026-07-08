const express = require('express');
const app = express();
const cors = require("cors");

const port = process.env.PORT || 5802;
require('dotenv').config()

const mongoose = require('mongoose');

//Mw1p4Tq9Ou2ZhLSR

//middleware
app.use(express.json());
app.use(cors({
    origin: 'http://localhost:3000', // Allow requests from your frontend
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true, // Allow cookies/headers
}));

//routes
const donorRoute = require('./src/donors/donors.route')
app.use('/api/donors', donorRoute)
const receiverRoute = require('./src/receivers/receivers.route');
app.use('/api/receivers', receiverRoute);

async function main() {
    await mongoose.connect(process.env.DB_URL);
    app.use('/', (req, res) => {
        res.json("BOMB server!")
    })
}

main().then(() => console.log("Mongodb connect OK")).catch(err => console.log(err));

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
  })
