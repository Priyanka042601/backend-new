/*import dotenv from 'dotenv';
import connectDB from './config/database.js';
import app from './app.js';

dotenv.config({
    path:'./.env'
});

const startServer= async() => {
    try{
        await connectDB();

        app.on("error", (error) => {
            console.log(`Error occurred: ${error.message}`);
            throw error;
        });

        app.listen(process.env.PORT||8000,()=>{
            console.log(`Server is running on port ${process.env.PORT||8000}`);
        });
    }catch(error){
        console.log(`Failed to connect DB: ${error.message}`);      
    }  
}

startServer();*/

import mongoose from "mongoose";

const connectDB = async (uri) => {
  try {
    const connectionInstance = await mongoose.connect("mongodb+srv://chocolatyqueen2605_db_user:Backend_learning@cluster0.mx6sutt.mongodb.net/");
    console.log("MongoDB connected:", connectionInstance.connection.host);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;