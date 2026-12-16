import "@/styles/globals.css";
import {EMAIL,INSTAGRAM} from "@/utils/brand";
import Header from "@/components/Header";
export const metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000"),title:{default:"CreatorScale | Create. Grow. Collaborate.",template:"%s | CreatorScale"},description:"Social media and creator marketing agency connecting brands and creators.",openGraph:{siteName:"CreatorScale",type:"website" as const,title:"CreatorScale",description:"Create. Grow. Collaborate."}};
export default function Layout({children}:{children:React.ReactNode}){
const wa=process.env.NEXT_PUBLIC_WHATSAPP;
return <html lang="en"><head><link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Instrument+Sans:wght@400;600&display=swap" rel="stylesheet"/></head><body>
<Header/><main>{children}</main>
<footer className="wrap mt-24 flex flex-wrap justify-between gap-4 border-t border-navy/20 py-10">
<p>CreatorScale. Create. Grow. Collaborate.</p><a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@thecreatorscale</a></footer>
{wa&&/^\d+$/.test(wa)&&<a className="btn fixed bottom-4 right-4" href={`https://wa.me/${wa}?text=${encodeURIComponent("Hi CreatorScale! I'm interested in discussing a collaboration.")}`}>WhatsApp</a>}
</body></html>}
