/*import dotenv from "dotenv";
import connectDB from "./config/database";

dotenv.config({
    path:"./.env"
});

const startServer=async()=>{
    try{
        await connectDB();

        app.on("error",(error)=>{
            console.log(`Error occured: ${error.message}`);
            process.exit(1);
        });
    }catch(error){

    }
}

startServer();*/

/*import dotenv from "dotenv";
import connectDB from "./config/database.js";
import app from "./app.js";

dotenv.config({
  path: "../.env"
});

const startServer = async () => {
  try {
    await connectDB();

    app.on("error", (error) => {
      console.log(`Error occurred: ${error.message}`);
      process.exit(1);
    });

    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running on port ${process.env.PORT || 8000}`);
    });
  } catch (error) {
    console.log(`Failed to connect DB: ${error.message}`);
  }
};

startServer();*/

import dotenv from "dotenv";
import connectDB from "./config/database.js";
import app from "./app.js";
import path from "path";
import { fileURLToPath } from "url";

// Fix __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from project root: backend new/.env
dotenv.config({
  path: path.resolve(__dirname, "../../.env"),
});

const startServer = async () => {
  try {
    await connectDB();
    console.log("MONGODB_URI:", process.env.MONGO_URI); // Debugging line

    app.on("error", (error) => {
      console.log(`Error occurred: ${error.message}`);
      throw error;
    });

    const PORT = process.env.PORT || 8000;

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.log(`Failed to connect DB: ${error.message}`);
  }
};

startServer();
