import {nav} from "@/utils/content";
export default ()=>nav.map(([,p])=>({url:(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000")+p}));
