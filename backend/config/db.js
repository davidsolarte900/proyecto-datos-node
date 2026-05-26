const mongoose = require(`mongoose`);
const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log(`te conectaste a mongo`);
    }catch (error) {
        console.error (`error en mongodb: ${error}`);
    }
};
module.exports = connectDB;