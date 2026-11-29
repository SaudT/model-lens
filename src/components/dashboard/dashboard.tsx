"use client";
import { useState, useSyncExternalStore } from "react";
import { Sidebar, type View } from "./sidebar";
import { LearningHome } from "@/components/learning/home";
import { Learn } from "@/components/learning/learn";
import { ModelGuide } from "@/components/learning/guide";
import { RecordedExamples } from "@/components/learning/examples";
import { LearningSandbox } from "@/components/learning/sandbox";
import { LearningCostLab } from "@/components/learning/cost-lab";
import { ExtractionLab } from "@/components/views/extraction-lab";
import { TokenAnalyzer } from "@/components/views/token-analyzer";
import { SAMPLE_TASKS, type Goal } from "@/lib/learning/catalog";
const VIEWS:View[]=["start","model-guide","learn","examples","sandbox","cost-lab","token-analyzer","extraction-lab"];
function subscribe(listener:()=>void){window.addEventListener("hashchange",listener);return()=>window.removeEventListener("hashchange",listener);}
function snapshot():View{const hash=window.location.hash.slice(1);return VIEWS.includes(hash as View)?hash as View:"start";}
export function Dashboard(){
 const active=useSyncExternalStore(subscribe,snapshot,()=>"start" as View);const [visited,setVisited]=useState<View[]>(["start"]);const [goal,setGoal]=useState<Goal|"All">("All");const [selected,setSelected]=useState<string[]>(["gpt-6.1-terra","claude-haiku-5-5"]);const [prompt,setPrompt]=useState<string>(SAMPLE_TASKS[0].prompt);
 function navigate(view:View){setVisited(previous=>[...new Set([...previous,active,view])]);window.location.hash=view;window.scrollTo({top:0,behavior:"instant"});}
 function content(view:View){switch(view){case "start":return <LearningHome navigate={navigate} chooseGoal={g=>{setGoal(g);navigate("model-guide");}}/>;case "learn":return <Learn navigate={navigate}/>;case "model-guide":return <ModelGuide goal={goal} setGoal={setGoal} selected={selected} setSelected={setSelected} tryModels={()=>navigate("sandbox")}/>;case "examples":return <RecordedExamples tryPrompt={p=>{setPrompt(p);navigate("sandbox");}}/>;case "sandbox":return <LearningSandbox selected={selected} setSelected={setSelected} navigate={navigate} prompt={prompt} setPrompt={setPrompt}/>;case "cost-lab":return <LearningCostLab/>;case "token-analyzer":return <div className="ml-stack"><div className="ml-callout">This lab uses cl100k_base, an educational tokenizer example. It does not count tokens for every model in the guide. Use provider usage for actual billing.</div><TokenAnalyzer/><button className="ml-button ml-secondary" onClick={()=>navigate("learn")}>Return to the lessons</button></div>;case "extraction-lab":return <div className="ml-stack"><button className="ml-text-button" onClick={()=>navigate("sandbox")}>Return to the general sandbox</button><ExtractionLab/></div>;}}
 return <div className="ml-site"><a className="ml-skip" href="#main-content" onClick={event=>{event.preventDefault();document.getElementById("main-content")?.focus();}}>Skip to content</a><Sidebar activeView={active} onViewChange={navigate}/><main tabIndex={-1} id="main-content" className="ml-main">{[...new Set([...visited,active])].map(view=><div key={view} hidden={view!==active}>{content(view)}</div>)}</main><footer className="ml-footer"><div><strong>ModelLens</strong><p>Understand the tools. Question the answers.</p></div><p>Learning, examples, and forecasts are free to explore. Live prompts use your own provider account. No shared owner API key.</p><button className="ml-text-button" onClick={()=>navigate("learn")}>Keep learning</button></footer></div>;
}
