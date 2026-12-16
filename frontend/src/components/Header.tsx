"use client";
import Link from "next/link";
import {useState} from "react";
import {nav} from "@/utils/content";
export default function Header(){
const [open,setOpen]=useState(false);
return <header className="wrap flex flex-wrap items-center justify-between gap-3 py-5">
<Link href="/" className="flex items-center gap-2 font-display text-2xl font-extrabold text-navy"><img src="/mark.jpg" alt="" width={48} height={48} className="rounded-full"/>CreatorScale</Link>
<button className="lg:hidden text-2xl" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?"✕":"☰"}</button>
<nav className={`${open?"flex":"hidden"} w-full flex-col gap-4 lg:flex lg:w-auto lg:flex-row lg:items-center`}>
{nav.map(([n,h])=><Link key={h} href={h} onClick={()=>setOpen(false)}>{n}</Link>)}
<Link href="/contact" onClick={()=>setOpen(false)} className="btn">Let’s work together</Link></nav></header>}
