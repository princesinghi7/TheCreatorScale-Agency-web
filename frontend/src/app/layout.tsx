import "@/styles/globals.css";
import {EMAIL,INSTAGRAM} from "@/utils/brand";
import {nav} from "@/utils/content";
import Header from "@/components/Header";
export const metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000"),title:{default:"CreatorScale | Create. Grow. Collaborate.",template:"%s | CreatorScale"},description:"Social media and creator marketing agency connecting brands and creators.",openGraph:{siteName:"CreatorScale",type:"website" as const,title:"CreatorScale",description:"Create. Grow. Collaborate."}};
export default function Layout({children}:{children:React.ReactNode}){
const wa=process.env.NEXT_PUBLIC_WHATSAPP;
return <html lang="en"><head><link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Instrument+Sans:wght@400;600&display=swap" rel="stylesheet"/></head><body>
<Header/><main>{children}</main>
<footer className="mt-24 bg-navy text-white"><div className="wrap py-14">
<div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1.2fr]">
<div><p className="flex items-center gap-3 font-display text-3xl font-extrabold"><img src="/mark.jpg" alt="" width={56} height={56} className="rounded-full ring-2 ring-violet"/>CreatorScale</p>
<p className="mt-4 max-w-sm text-white/75">A social media and creator marketing agency helping brands and creators grow together.</p>
<a href="/contact" className="btn mt-6">Let’s work together</a></div>
<nav aria-label="Footer"><h3 className="!text-lg !text-white">Explore</h3><ul className="mt-4 grid grid-cols-2 gap-3">{nav.map(([n,h])=><li key={h}><a href={h} className="text-white/75 hover:text-white">{n}</a></li>)}</ul></nav>
<div><h3 className="!text-lg !text-white">Get in touch</h3><div className="mt-4 grid gap-3">
{[["Email",EMAIL,`mailto:${EMAIL}`],["Instagram","@thecreatorscale",INSTAGRAM]].map(([k,v,h])=><a key={k} href={h} {...(h.startsWith("http")?{target:"_blank",rel:"noopener noreferrer"}:{})} className="rounded-2xl border border-white/15 p-4 hover:bg-white/10"><span className="block text-sm text-white/60">{k}</span><span className="break-all font-semibold">{v}</span></a>)}
</div></div></div>
<div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-white/15 pt-6 text-sm text-white/60"><p>© {new Date().getFullYear()} CreatorScale</p><p>Create. Grow. Collaborate.</p></div>
</div></footer>
{wa&&/^\d+$/.test(wa)&&<a className="btn fixed bottom-4 right-4" href={`https://wa.me/${wa}?text=${encodeURIComponent("Hi CreatorScale! I'm interested in discussing a collaboration.")}`}>WhatsApp</a>}
</body></html>}
