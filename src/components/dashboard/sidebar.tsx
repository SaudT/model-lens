"use client";
import type { LearningView } from "@/components/learning/shared";
export type View = LearningView;
const ITEMS:{id:View;label:string}[]=[{id:"start",label:"Start here"},{id:"model-guide",label:"Model guide"},{id:"learn",label:"Learn"},{id:"examples",label:"Examples"},{id:"sandbox",label:"Sandbox"},{id:"cost-lab",label:"Cost lab"}];
export function Sidebar({activeView,onViewChange}:{activeView:View;onViewChange:(view:View)=>void}){
 return <header className="ml-site-header"><div className="ml-nav-wrap"><a className="ml-brand" href="#start" onClick={e=>{e.preventDefault();onViewChange("start");}}><svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><rect x="1" y="1" width="34" height="34" rx="10" fill="currentColor"/><circle cx="15" cy="18" r="7" fill="none" stroke="white" strokeWidth="2"/><circle cx="22" cy="18" r="7" fill="none" stroke="white" strokeWidth="2"/></svg><span>ModelLens<small>A clearer view of AI</small></span></a><nav aria-label="Main navigation">{ITEMS.map(item=><a key={item.id} href={`#${item.id}`} aria-current={activeView===item.id?"page":undefined} onClick={e=>{e.preventDefault();onViewChange(item.id);}}>{item.label}</a>)}</nav></div></header>;
}
