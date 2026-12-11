const express =require("express");
const dotenv=require("dotenv");
const connectDB=require("./config/db");
const authRoutes = require("./routes/authroute");
dotenv.config();
const app=express();
//Middleware
app.use(express.json());
app.use("/api/auth", authRoutes);
const PORT=5000;
// First api endpoint
app.get("/",(req,res)=>{
    res.send("Smart expense and Group settlement API is running");
}
);
app.listen(PORT,()=>{
    console.log("Server is running on port",PORT);
});

app.post("/api/test",(req,res)=>{
    const receivedData=req.body;
    res.status(200).json({
        message:"Data received successfully.",
        data:receivedData
    });
});

const startServer=async()=>{
    await connectDB();
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};
startServer();