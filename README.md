# ModelLens

A beginner-friendly field guide to language models, with practical lessons, sourced model profiles, recorded examples, and a sandbox. Built with Next.js 16 / React 19 for Vercel.

## Explore for free

- **Start here:** a guided introduction with no AI background required.
- **Model guide:** nine dated OpenAI, Anthropic, and Google profiles. Filter by task or provider, inspect tradeoffs and official sources, and select models to try. Suggested uses are editorial starting points, not benchmark rankings.
- **Learn:** ten short lessons covering models versus apps, tokens, context, prompting, verification, benchmarks, cost, and privacy. Quizzes and completion progress stay in your browser. Includes an interactive token analyzer and prompt builder.
- **Examples:** 16 actual saved responses across four tasks and four model versions, plus the earlier invoice benchmark. Each response includes its prompt, usage, estimated list-price cost, latency, and provenance. Reading examples never calls a provider.
- **Cost lab:** local forecasts using standard text prices. These are estimates, excluding tools, caching, batch discounts, taxes, and other charges. Gemini Carbon includes its announced December 1 pricing change.
- **Sandbox:** compare one prompt across up to three models with your own API keys, including custom model IDs. No automatic retries, substitutions, or paid judge.

Model facts and prices were reviewed **November 29, 2026**. Profiles link to official sources, show their review date, and warn when the snapshot is old. This is a manually maintained guide, not a live leaderboard. The token analyzer illustrates `cl100k_base`; it is not a universal model tokenizer.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. Navigation uses client-side hash views, preserving drafts when switching tools.

## Optional live prompts: bring your own key

1. Open **Sandbox → API Key Settings**.
2. Follow the provider link to create a developer API key for OpenAI, Anthropic, or Google. A ChatGPT/Claude consumer subscription does not automatically include API credit. Check the provider's billing and quota settings.
3. Paste the key into its matching provider field and save. Keys stay in page memory by default; remembering them on this browser is optional. Only use that option on a trusted device.
4. Choose models your account can access, write a prompt, acknowledge potential charges, then click **Run with my keys**. A saved key does not confirm available credit or model access.
5. Inspect output, reported tokens, completion status, timing, and estimated cost. Unknown custom model prices remain unknown. Exports exclude keys.

Live requests pass through the ModelLens server to fixed official provider endpoints. Keys are request parameters, never supplied from owner environment variables. Do not send secrets or personal records. Requests run sequentially with a 25-second timeout; a timeout can still incur a provider charge. Planning estimates are not a spending limit. Free-tier eligibility and quotas depend on the provider/account; open weights do not imply free hosted inference.

The advanced invoice exercise remains available from Sandbox. The browser rules baseline is free. Local Ollama inference requires an installed model, a local deployment, and `MODELLENS_ENABLE_OLLAMA=1`; it is disabled by default and is not a public Vercel inference service. See `evals/run_extraction.ts` for local batch evaluation.

## Vercel

Import this repository using Vercel's Next.js preset, or merge changes into the branch already connected to the Vercel project. Keep the repository root as the project root. **No owner/provider API environment variables are required** for the learning site or visitor BYOK sandbox. Leave Ollama disabled on Vercel. Review a preview deployment before promoting it to production. A draft PR does not update the live site until merged/deployed.

## Recorded sample maintenance

The bundled 16-response sample run used about **$0.018** at listed prices, calculated from reported token usage; the provider invoice remains authoritative. The site serves the saved JSON and does not regenerate it at runtime.

The optional maintainer-only `npm run samples:generate` CLI reads provider keys from environment variables or `--env-file /private/path`. It makes billable requests: run only with explicit authorization. It journals conservative reservations to ignored `work/sample-budget.json` **before** sending each request, stops at a $2 reservation ceiling, and refuses duplicate task/model pairs. Failed/time-out reservations remain spent. Never delete/reset the journal to retry a paid run silently. Never commit private environment files or keys. Legacy `npm run evals` is a separate paid runner and is not used by this site.

## Checks

```sh
npm test
npm run lint
npm run typecheck
npm run build
```

Learning content and prices: `src/lib/learning/catalog.ts` and `lessons.ts`. Saved evidence: `recorded-samples.json` and `recorded-invoice-run.json`. Hosted adapters: `src/lib/extraction/hosted.ts`. Update source links, rates, and review dates together; preserve historical sample pricing/provenance.
