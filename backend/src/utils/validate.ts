export const required={
 brand:["Full Name","Company / Brand Name","Email","Phone Number","Required Services","Project Details"],
 creator:["Full Name","Instagram Username","Instagram Profile Link","Email","Phone / WhatsApp","City","Content Category","Follower Range","Short Introduction"],
 contact:["Full Name","Email","Inquiry Type","Message"]};
export type Type=keyof typeof required;
export function validate(type:unknown,data:unknown){
 if(typeof type!=="string"||!Object.hasOwn(required,type)||!data||typeof data!=="object")return null;
 const entries=Object.entries(data);
 if(entries.length>15||entries.some(([k,v])=>k.length>50||typeof v!=="string"||v.length>2000))return null;
 const d=Object.fromEntries(entries.map(([k,v])=>[k,(v as string).trim()])) as Record<string,string>;
 if(required[type as Type].some(k=>!d[k])||!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(d.Email))return null;
 return {type:type as Type,data:d};
}
