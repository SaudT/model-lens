import assert from 'node:assert/strict';
import test from 'node:test';
import {apiCost,modelById} from '../src/lib/learning/catalog';
import {reserveSample} from '../src/lib/learning/budget';
import {runHostedPrompt} from '../src/lib/extraction/hosted';
import samples from '../src/lib/learning/recorded-samples.json';
test('scheduled price changes apply on their effective day',()=>{
 const carbon=modelById('gemini-4-carbon')!;
 assert.equal(apiCost(carbon,1_000_000,1_000_000,1,'2026-11-30'),12);
 assert.equal(apiCost(carbon,1_000_000,1_000_000,1,'2026-12-01'),24);
});
test('paid sample reservations reject duplicates, invalid inputs and overspending',()=>{
 const first=reserveSample([],'model','task',100,2,10);
 assert.throws(()=>reserveSample([first],'model','task',100,2,10));
 assert.throws(()=>reserveSample([],'model','task',NaN,2,10));
 assert.throws(()=>reserveSample([{...first,reservedUsd:2}],'other','task',100,2,10));
});
test('general prompts stay general and use current model settings without retries',async()=>{
 let calls=0;
 const mock:typeof fetch=async(_url,init)=>{
  calls++; const body=JSON.parse(String(init?.body));
  assert.equal(body.messages[1].content,'Write a short poem.');
  assert.equal(body.max_completion_tokens,1024);
  assert.equal(body.reasoning_effort,'low');
  assert.equal(body.response_format,undefined);
  return Response.json({choices:[{message:{content:'A poem'},finish_reason:'stop'}],usage:{prompt_tokens:10,completion_tokens:5}});
 };
 assert.equal((await runHostedPrompt('openai:gpt-6.2-sol','Write a short poem.','test-key',mock)).complete,true);
 assert.equal(calls,1);
});
test('recorded examples retain complete measured evidence for every task/model pair',()=>{
 assert.equal(samples.rows.length,16);
 assert.equal(new Set(samples.rows.map(row=>row.model+row.task)).size,16);
 for(const row of samples.rows){assert.ok(row.generation.complete);assert.ok(row.generation.response);assert.ok(row.generation.inputTokens>0);assert.ok(row.generation.outputTokens>0);assert.ok(row.generation.hosted.actualModel);}
});
