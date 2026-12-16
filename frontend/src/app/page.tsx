import Link from "next/link";
import {Services,Steps,Work} from "@/components/Blocks";
export default function Home(){return <div className="wrap space-y-24">
<section className="grid items-center gap-10 py-10 md:grid-cols-[1.4fr_1fr]"><div>
<h1>Good Content.<br/>Great Connections.<br/>Bigger Growth.</h1>
<p className="my-6 max-w-md text-lg">We help brands stand out, creators grow and ideas turn into meaningful digital experiences.</p>
<div className="flex flex-wrap gap-3"><Link href="/contact" className="btn">Work With Us</Link><Link href="/for-creators" className="btn alt">Join Our Creator Network</Link></div></div>
<div aria-label="Campaign board: brief, shoot, post" role="img" className="grid h-96 grid-cols-2 gap-3 font-display text-3xl font-extrabold text-white">
<div className="row-span-2 flex items-end rounded-2xl bg-cobalt p-4">The Reel</div><div className="flex items-end rounded bg-navy p-4">The brief</div><div className="flex items-end rounded-full bg-violet p-6">The post</div></div></section>
<section><h2>Your Creative Growth Partner.</h2><p className="mt-4 max-w-2xl text-lg">CreatorScale brings brands and creators together through content, collaborations and social media marketing.</p></section>
<section><h2 className="mb-8">What we do</h2><Services/></section>
<section><h2 className="mb-8">How we work</h2><Steps/></section>
<section className="grid gap-4 md:grid-cols-2">
<div className="bg-navy p-8 text-white"><h2 className="!text-white">Looking to grow your brand?</h2><p className="my-4">Brand promotion, creator partnerships, UGC campaigns and social media support.</p><Link href="/for-brands" className="btn">Grow Your Brand</Link></div>
<div className="border-2 border-violet p-8"><h2>Ready for your next opportunity?</h2><p className="my-4">Creator collaborations, brand partnerships and new opportunities.</p><Link href="/for-creators" className="btn">Join Our Creator Network</Link></div></section>
<section><h2 className="mb-8">Concept work</h2><Work/></section>
<section><h2>Have an idea? Let’s make it happen.</h2><div className="mt-6 flex gap-3"><Link href="/for-brands" className="btn">Start a Project</Link><Link href="/contact" className="btn alt">Contact Us</Link></div></section></div>}
