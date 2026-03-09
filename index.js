import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config(); // .env फाइल मधली variables लोड करतो

connectDB(); // MongoDB शी कनेक्ट करतो
