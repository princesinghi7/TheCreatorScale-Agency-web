import Link from "next/link";
import {ServiceIndex,Steps,Work,ClientWork,Reviews} from "@/components/Blocks";
export default function Home(){return <div className="wrap space-y-24">
<section className="grid items-center gap-10 rounded-[2rem] bg-violet/10 p-6 md:grid-cols-[1.4fr_1fr] md:p-12 xl:min-h-[36rem] xl:p-16"><div>
<h1 className="!text-[clamp(2.25rem,4.4vw,5.25rem)]">{["Good Content.","Great Connections.","Bigger Growth."].map(x=><span key={x} className="block lg:whitespace-nowrap">{x}</span>)}</h1>
<p className="my-6 max-w-xl text-lg md:text-xl">We help brands stand out, creators grow and ideas turn into meaningful digital experiences.</p>
<div className="flex flex-wrap gap-3"><Link href="/contact" className="btn">Work With Us</Link><Link href="/for-creators" className="btn alt">Join Our Creator Network</Link></div></div>
<img src="/logo.png" alt="CreatorScale logo: Create, Grow, Collaborate" width={900} height={900} className="mx-auto w-full max-w-[30rem] drop-shadow-2xl"/></section>
<section className="grid items-start gap-8 lg:grid-cols-2"><div><h2>Your Creative Growth Partner.</h2><p className="mt-4 max-w-xl text-lg">CreatorScale brings brands and creators together through content, collaborations and social media marketing.</p></div>
<ul className="grid gap-4 sm:grid-cols-3">{[["Content","Posts, Reels and UGC planned around your goals."],["Collaborations","Creators matched to your brand and campaign."],["Social media","Planning, publishing and steady improvement."]].map(([t,d])=><li key={t} className="rounded-2xl border border-navy/10 bg-white p-5"><h3>{t}</h3><p className="mt-2">{d}</p></li>)}</ul></section>
<section><h2 className="mb-8">What we do</h2><ServiceIndex/></section>
<section><h2 className="mb-8">How we work</h2><Steps/></section>
<section className="grid gap-5 md:grid-cols-2">{[
{who:"For brands",h:"Looking to grow your brand?",p:"Brand promotion, creator partnerships, UGC campaigns and social media support.",tags:["Promotion","UGC","Creators","Social media"],href:"/for-brands",cta:"Grow Your Brand",dark:true},
{who:"For creators",h:"Ready for your next opportunity?",p:"Creator collaborations, brand partnerships and new opportunities.",tags:["Collaborations","Brand partnerships","Creator meets"],href:"/for-creators",cta:"Join Our Creator Network",dark:false}
].map(x=><div key={x.href} className={`flex flex-col items-start rounded-3xl p-8 md:p-10 ${x.dark?"bg-navy text-white":"bg-violet/10"}`}><p className="font-semibold">{x.who}</p><h2 className={`mt-3 !text-3xl md:!text-4xl ${x.dark?"!text-white":""}`}>{x.h}</h2><p className="mt-4 text-lg">{x.p}</p><ul className="my-6 flex flex-wrap gap-2">{x.tags.map(t=><li key={t} className={`rounded-full px-3 py-1 text-sm ${x.dark?"bg-white/15":"bg-white"}`}>{t}</li>)}</ul><Link href={x.href} className="btn mt-auto">{x.cta}</Link></div>)}</section>
<section><h2 className="mb-8">Our work</h2><ClientWork/><Work/></section>
<Reviews/>
<section className="rounded-3xl bg-violet px-6 py-14 text-center text-white md:py-20"><h2 className="!text-white">Have an idea? Let’s make it happen.</h2><div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/for-brands" className="btn !bg-white !text-navy">Start a Project</Link><Link href="/contact" className="btn alt !text-white !shadow-[inset_0_0_0_1.5px_white]">Contact Us</Link></div></section></div>}
