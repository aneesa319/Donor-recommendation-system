const mongoose = require("mongoose");
const { exists } = require("../models/user.model");

const MONGO_DB_URI = "mongodb+srv://muhammadibraheem8567:22MDBCS192@cluster0.lt3hnqx.mongodb.net/smart_donor_db?retryWrites=true&w=majority&appName=Cluster0"

const connectDB = async() => {
    const URI = process.env.MONGO_URI
    console.log("URI of mongo db:",MONGO_DB_URI);

    try {

        await mongoose.connect(MONGO_DB_URI);
        console.log("Connection gets successful",MONGO_DB_URI);

    } catch (error) {
        console.log("error in connecting the db",error);
        process.exit(0);
    }
}

module.exports = connectDB;