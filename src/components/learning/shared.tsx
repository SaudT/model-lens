"use client";
import { useSyncExternalStore } from "react";
import { REVIEWED_ON } from "@/lib/learning/catalog";
export type LearningView = "start" | "model-guide" | "learn" | "examples" | "sandbox" | "cost-lab" | "token-analyzer" | "extraction-lab";
export type Navigate = (view: LearningView) => void;
export function Eyebrow({children}:{children:React.ReactNode}) { return <p className="ml-eyebrow">{children}</p>; }
export function PageIntro({label,title,children}:{label:string;title:string;children:React.ReactNode}) { return <header className="ml-intro"><Eyebrow>{label}</Eyebrow><h1>{title}</h1><p>{children}</p></header>; }
function subscribeDate(listener:()=>void){window.addEventListener("focus",listener);const timer=window.setInterval(listener,60000);return()=>{window.removeEventListener("focus",listener);window.clearInterval(timer);};}
function today(){return new Date().toISOString().slice(0,10);}
export function Freshness() { const day=useSyncExternalStore(subscribeDate,today,()=>REVIEWED_ON); const stale=(Date.parse(day)-Date.parse(REVIEWED_ON))/86400000>30; return <p className="ml-source">Reviewed {REVIEWED_ON}. {stale ? "This guide is due for review; check provider sources before choosing or paying." : "A dated editorial snapshot, not a live leaderboard. Follow source links for changes."}</p>; }
export function Money({value}:{value:number|null|undefined}) { return <>{value==null ? "Unknown" : `$${value.toFixed(value<.01?5:2)}`}</>; }
