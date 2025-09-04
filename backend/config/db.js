const mongoose = require ('mongoose');
const MONGO_URI="mongodb+srv://Preeti:preeti@cluster0.rndnsdt.mongodb.net/Sharda?retryWrites=true&w=majority&appName=Cluster0";
const mongoDB = async () => {
    try{
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB connected successfully...");
    } catch(err){
        console.error("Error connecting to MongoDB:", err);
        process.exit(1);
    }
}

module.exports = mongoDB;