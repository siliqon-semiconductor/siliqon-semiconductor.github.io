"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {Brand} from "./Brand";
const links=[["Technology","/technology"],["Products","/products"],["Engineering","/engineering"],["Research","/research"],["About","/about"]];
export function Nav(){const [scrolled,setScrolled]=useState(false);useEffect(()=>{const f=()=>setScrolled(window.scrollY>20);f();window.addEventListener("scroll",f,{passive:true});return()=>window.removeEventListener("scroll",f)},[]);return <header className={`nav ${scrolled?"scrolled":""}`}><div className="container navin"><Brand/><nav className="links">{links.map(([n,h])=><Link key={h} href={h}>{n}</Link>)}<Link className="navcta" href="/contact">Contact ↗</Link></nav></div></header>}
