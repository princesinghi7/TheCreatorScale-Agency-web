import Link from "next/link";
import {notFound} from "next/navigation";
import {EMAIL,INSTAGRAM} from "@/utils/brand";
import InquiryForm from "@/components/InquiryForm";
import {Services,Steps,Work,ClientWork} from "@/components/Blocks";
const pages:Record<string,[string,string,string]>={
about:["About","Who we are","CreatorScale is a growing social media and creator marketing agency."],
services:["Services","What we can do for you","Pick one service or combine several."],
"for-brands":["For Brands","Let’s Make Your Brand Stand Out.","Influencer partnerships, UGC campaigns, social media marketing, brand promotions and content production."],
"for-creators":["For Creators","Your Creativity Deserves Opportunities.","Tell us about your content so we can consider you for suitable brand collaborations."],
portfolio:["Portfolio","Our work","Client work, followed by clearly labelled concept projects."],
contact:["Contact","Let’s talk","Send a message and tell us what you have in mind."]};
const about=[["Our mission","Help businesses build their digital presence, connect with creators and grow through creative content and smart social strategy."],["Our vision","A place where brands and creators of any size can do good work together."],["What makes us different","We plan content and creator partnerships together."],["Our approach","Listen first, plan, make, then improve."],["Why brands choose us","One team for strategy, content and creator coordination."],["Why creators work with us","Clear briefs and collaborations matched to their content."]];
type P={params:Promise<{page:string}>;searchParams:Promise<{category?:string;service?:string}>};
export async function generateMetadata({params}:P){const p=pages[(await params).page];return p?{title:p[0],description:p[2]}:{}}
export default async function Page({params,searchParams}:P){
const {page}=await params;if(!Object.hasOwn(pages,page))notFound();
const [,h,intro]=pages[page],{category,service}=await searchParams;
return <div className="wrap space-y-10 py-10"><div><h1>{h}</h1><p className="mt-5 max-w-2xl text-lg">{intro}</p></div>
{page==="about"&&<><div className="grid gap-8 md:grid-cols-2">{about.map(([t,d])=><section key={t}><h3>{t}</h3><p>{d}</p></section>)}</div><Steps/></>}
{page==="services"&&<Services/>}
{page==="portfolio"&&<><div className="flex flex-wrap gap-2">{["All","Social Media","UGC","Branding","Campaigns","Content Creation"].map(c=><Link key={c} className={`btn ${(category||"All")===c?"":"alt"}`} href={c==="All"?"/portfolio":`/portfolio?category=${encodeURIComponent(c)}`}>{c}</Link>)}</div>{(!category||category==="Campaigns")&&<ClientWork/>}<Work filter={category}/></>}
{page==="for-brands"&&<InquiryForm key={service} type="brand" service={service}/>}
{page==="for-creators"&&<InquiryForm type="creator"/>}
{page==="contact"&&<><div className="flex flex-wrap gap-3"><a className="btn break-all" href={`mailto:${EMAIL}`}>Email {EMAIL}</a><a className="btn alt" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram @thecreatorscale</a></div><InquiryForm type="contact"/></>}
</div>}
