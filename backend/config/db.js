const mongoose=require("mongoose");
const connectDB= async()=> {
    try{
        console.log("MongoDB URI starts with:", process.env.MONGO_URI?.slice(0, 15));
        await mongoose.connect(ProcessingInstruction.env.MONGO_URI);
        console.log("Mongo DB connected successfully");
    }
    catch(error){
        console.log("Mongo DB connection failed",error.message);
        process.exit(1);
    }
};
module.exports=connectDB;