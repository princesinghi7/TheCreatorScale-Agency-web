import nodemailer from "nodemailer";
import {env} from "../config/env";
const subjects={contact:"New Contact Inquiry",brand:"New Brand Collaboration Inquiry",creator:"New Creator Registration"};
export async function notify(type:keyof typeof subjects,email:string,data:Record<string,string>){
 if(!env.pass)throw new Error("SMTP_APP_PASSWORD is not set");
 const t=nodemailer.createTransport({service:"gmail",auth:{user:env.user,pass:env.pass},connectionTimeout:10000});
 await t.sendMail({from:`"CreatorScale Website" <${env.user}>`,to:"thecreatorscale@gmail.com",replyTo:email,
  subject:`${subjects[type]} – CreatorScale`,
  text:`${subjects[type]}\n\n${Object.entries(data).map(([k,v])=>`${k}:\n${v}`).join("\n\n")}`});
}
