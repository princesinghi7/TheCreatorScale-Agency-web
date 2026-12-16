import {Request,Response} from "express";
import {connectDb} from "../config/db";
import {Inquiry} from "../models/Inquiry";
import {notify} from "../services/mail";
import {validate} from "../utils/validate";
export async function createInquiry(req:Request,res:Response){
 const {type,data:raw}=req.body??{};
 if(raw?.trap){res.json({message:"Thank you."});return}
 if(raw)delete raw.trap;
 const v=validate(type,raw);
 if(!v){res.status(400).json({message:"Please check the required fields and your email address."});return}
 const email=v.data.Email.toLowerCase();
 await connectDb();
 if(await Inquiry.exists({type:v.type,email,emailed:true,createdAt:{$gt:new Date(Date.now()-60000)}})){res.status(409).json({message:"We already have this. Give us a little time."});return}
 const doc=await Inquiry.create({type:v.type,email,data:v.data});
 try{await notify(v.type,email,v.data)}
 catch(e){console.error("Email failed:",(e as Error).message);
  res.status(502).json({message:"Your details were saved, but our email alert failed. Please also write to thecreatorscale@gmail.com."});return}
 doc.emailed=true;await doc.save();
 res.status(201).json({message:"Received. We’ll be in touch soon."});
}
