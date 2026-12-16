"use client";
import {useState,FormEvent} from "react";
const forms={
brand:{button:"Send Brand Inquiry",fields:["Full Name*","Company / Brand Name*","Email*","Phone Number*","Instagram / Website","Required Services*","Campaign Budget","Project Details*"]},
creator:{button:"Join CreatorScale",fields:["Full Name*","Instagram Username*","Instagram Profile Link*","Email*","Phone / WhatsApp*","City*","Content Category*","Follower Range*","Engagement Information","Portfolio Link","Short Introduction*"]},
contact:{button:"Send message",fields:["Full Name*","Email*","Phone","Inquiry Type*","Message*"]}};
export default function InquiryForm({type,service}:{type:keyof typeof forms;service?:string}){
const [state,set]=useState<{busy?:boolean;ok?:boolean;msg?:string}>({});
async function submit(e:FormEvent<HTMLFormElement>){
e.preventDefault();const f=e.currentTarget;set({busy:true});
try{const r=await fetch(`${process.env.NEXT_PUBLIC_API_URL||"http://localhost:5000"}/api/inquiry`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type,data:Object.fromEntries(new FormData(f))})});
const j=await r.json();if(r.ok)f.reset();set({ok:r.ok,msg:j.message});}
catch{set({msg:"Couldn’t send. Check your connection and try again."})}}
return <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
{forms[type].fields.map(x=>{const req=x.endsWith("*"),n=x.replace("*",""),long=/Details|Introduction|Message/.test(n);
const p={name:n,defaultValue:n==="Required Services"?service:undefined,required:req,maxLength:2000,className:"field"};
return <label key={n} className={long?"sm:col-span-2":""}>{n}{!req&&" (optional)"}
{long?<textarea {...p} rows={4}/>:<input {...p} type={n==="Email"?"email":/Link$/.test(n)?"url":"text"}/>}</label>})}
<input name="trap" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden/>
<button disabled={state.busy} className="btn justify-self-start">{state.busy?"Sending…":forms[type].button}</button>
<p role="status" className={`sm:col-span-2 ${state.ok?"text-cobalt":"text-red-700"}`}>{state.msg}</p></form>}
