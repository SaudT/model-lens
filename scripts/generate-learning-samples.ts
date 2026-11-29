import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { MODEL_GUIDE, SAMPLE_TASKS, rates } from "../src/lib/learning/catalog";
import { reserveSample, SAMPLE_BUDGET_CEILING, type Reservation } from "../src/lib/learning/budget";
import { runHostedPrompt } from "../src/lib/extraction/hosted";
import type { Generation } from "../src/lib/extraction/experiment";

type Row={task:string;model:string;recordedAt:string;generation:Generation};
async function main(){
 const args=process.argv.slice(2);const position=args.indexOf("--env-file");const envPath=position>=0?args[position+1]:undefined;
 const secrets:Record<string,string>={};
 if(envPath){for(const line of readFileSync(envPath,"utf8").split("\n")){const match=/^\s*(OPENAI_API_KEY|ANTHROPIC_API_KEY)\s*=\s*(.*?)\s*$/.exec(line);if(match)secrets[match[1]]=match[2].replace(/^(['"])(.*)\1$/,"$2");}}
 const output="src/lib/learning/recorded-samples.json";const ledgerPath="work/sample-budget.json";mkdirSync(dirname(ledgerPath),{recursive:true});
 const ledger:Reservation[]=existsSync(ledgerPath)?JSON.parse(readFileSync(ledgerPath,"utf8")):[];
 const rows:Row[]=existsSync(output)?JSON.parse(readFileSync(output,"utf8")).rows:[];
 const disabled=new Set<string>();
 const chosen=MODEL_GUIDE.filter(m=>["gpt-6.1-terra","gpt-6.2-sol","claude-haiku-5-5","claude-sonnet-5-5"].includes(m.id));
 for(const model of chosen){const key=process.env[model.provider==="openai"?"OPENAI_API_KEY":"ANTHROPIC_API_KEY"]??secrets[model.provider==="openai"?"OPENAI_API_KEY":"ANTHROPIC_API_KEY"];if(!key||disabled.has(model.provider))continue;
  for(const task of SAMPLE_TASKS){if(ledger.some(r=>r.model===model.id&&r.task===task.id))continue;const price=rates(model);const reservation=reserveSample(ledger,model.id,task.id,Buffer.byteLength(task.prompt,"utf8"),price.input,price.output);ledger.push(reservation);writeFileSync(ledgerPath,JSON.stringify(ledger,null,2));
   const generation=await runHostedPrompt(`${model.provider}:${model.id}`,task.prompt,key);
   reservation.status=generation.error?"failed":"finished";writeFileSync(ledgerPath,JSON.stringify(ledger,null,2));
   if(generation.error){console.log(`${model.provider}: request could not complete; stopping this provider without retries.`);disabled.add(model.provider);break;}
   rows.push({task:task.id,model:model.id,recordedAt:new Date().toISOString(),generation});
   writeFileSync(output,JSON.stringify({version:1,budgetCeilingUsd:SAMPLE_BUDGET_CEILING,rows},null,2)+"\n");
   console.log(`Recorded ${model.id} / ${task.id}; complete=${generation.complete}`);
  }
 }
 console.log(`Recorded outputs: ${rows.length}. Conservative reservation total: $${ledger.reduce((s,r)=>s+r.reservedUsd,0).toFixed(4)} / $${SAMPLE_BUDGET_CEILING}. No credentials written.`);
}
main().catch(()=>{console.error("Sample generation stopped. Check local setup; no automatic retry was made.");process.exitCode=1;});
