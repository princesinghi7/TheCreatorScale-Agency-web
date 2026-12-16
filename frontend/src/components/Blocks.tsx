import Link from "next/link";
import {services,steps,concepts} from "@/utils/content";
export const Services=()=><div className="grid gap-x-10 sm:grid-cols-2">{services.map(([t,d])=><article key={t} className="border-t border-navy/20 py-6"><h3>{t}</h3><p className="my-2">{d}</p><Link href="/contact" className="text-cobalt underline">Ask about this service</Link></article>)}</div>;
export const Steps=()=><ol className="grid gap-8 md:grid-cols-4">{steps.map(([t,d],i)=><li key={t}><span className="text-violet font-semibold">0{i+1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>;
export const Work=({filter}:{filter?:string})=><div className="grid gap-4 md:grid-cols-3">{concepts.filter(c=>!filter||c[1]===filter).map(([t,c,d],i)=><article key={t} className={`flex min-h-64 flex-col justify-end rounded p-5 text-white ${["bg-navy","bg-cobalt","bg-violet"][i%3]}`}><p>Concept project, {c}</p><h3 className="!text-white">{t}</h3><p>{d}</p></article>)}</div>;
