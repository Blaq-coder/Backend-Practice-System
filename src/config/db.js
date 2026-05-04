const mongoose = require("mongoose");
require("dotenv").config();
const connectdb = async () => {

    try {
        await mongoose.connect(process.env.MONGO_URI);
            console.log ( "mongodb connected successfully" );

    }catch (error) {
        console.log(error);
        process.exit(1);
    }
};
module.exports = connectdb;
