import mongoose from "mongoose";
import {env} from "./env";
export async function connectDb(){
 if(mongoose.connection.readyState===1)return;
 if(!env.mongo)throw new Error("MONGODB_URI is not set");
 await mongoose.connect(env.mongo,{serverSelectionTimeoutMS:5000});
}
