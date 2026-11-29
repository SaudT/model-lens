export const SAMPLE_BUDGET_CEILING = 2;
export type Reservation = {model:string;task:string;reservedUsd:number;status:"reserved"|"finished"|"failed"};
export function reserveSample(previous:Reservation[],model:string,task:string,inputBytes:number,inputRate:number,outputRate:number):Reservation {
 if(![inputBytes,inputRate,outputRate].every(v=>Number.isFinite(v)&&v>=0))throw new Error("Invalid budget inputs");
 // UTF-8 bytes conservatively bound ordinary text tokenization; extra input
 // allowance and 2x safety margin cover framing and provider-side instructions.
 const reservedUsd=2*((inputBytes+1024)*inputRate+1024*outputRate)/1_000_000;
 if(previous.some(r=>r.model===model&&r.task===task))throw new Error("This task/model is already reserved; do not silently repeat paid requests");
 if(previous.reduce((sum,r)=>sum+r.reservedUsd,0)+reservedUsd>SAMPLE_BUDGET_CEILING)throw new Error("Sample budget exhausted before request");
 return {model,task,reservedUsd,status:"reserved"};
}
