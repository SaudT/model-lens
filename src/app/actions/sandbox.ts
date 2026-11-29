"use server";
import { runHostedPrompt } from "@/lib/extraction/hosted";
import type { Generation } from "@/lib/extraction/experiment";
export async function runSandboxPrompt(candidateId: string, prompt: string, apiKey: string): Promise<Generation> {
  if (typeof prompt !== "string" || !prompt.trim() || prompt.length > 8000) return {response:"",latencyMs:0,inputTokens:null,outputTokens:null,complete:false,finishReason:"error",modelDigest:null,error:"Enter a prompt of 1–8,000 characters."};
  return runHostedPrompt(candidateId,prompt.trim(),apiKey);
}
