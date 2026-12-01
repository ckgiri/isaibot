# isaibot

<p>
  <a href="https://www.npmjs.com/package/@isaibot/isaibot"><img src="https://img.shields.io/npm/v/@isaibot/isaibot" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/@isaibot/isaibot"><img src="https://img.shields.io/npm/dm/@isaibot/isaibot" alt="npm downloads per month"></a>
  <a href="https://bundlephobia.com/package/@isaibot/isaibot"><img src="https://img.shields.io/badge/dependencies-0-brightgreen" alt="zero dependencies"></a>
  <a href="https://github.com/ckgiri/aicrawlers/actions/workflows/check-sources.yml"><img src="https://img.shields.io/badge/list%20updated-2026--12--02-blue" alt="crawler list updated 2026-12-02"></a>
  <a href="https://github.com/ckgiri/isaibot/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/@isaibot/isaibot" alt="MIT license"></a>
</p>

**Is it an AI bot?** One call tells you whether a request comes from GPTBot, ClaudeBot, PerplexityBot, Google-Extended, Bytespider, CCBot, DeepSeekBot, GrokBot or 94 other AI crawlers and agents, and what each one is for. It can also catch fake bots, and it generates blocking rules for robots.txt, nginx, Apache, Caddy, Cloudflare and Next.js.

Zero dependencies. Works in Node, Bun, Deno, edge runtimes and browsers.

```bash
npm install @isaibot/isaibot
```

```js
import { isAiBot, getAiCrawler } from "@isaibot/isaibot";

isAiBot(req.headers["user-agent"]); // true for GPTBot, ClaudeBot, PerplexityBot…

getAiCrawler("Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)");
// { name: "GPTBot", operator: "OpenAI", purpose: "training", ipRanges: "https://openai.com/gptbot.json" }
```

## Block AI training, keep AI search

Blocking every AI bot also removes you from ChatGPT search and Perplexity answers, which send visitors back. Each crawler has a purpose (`training`, `search`, `user` or `other`), so you can block only the ones you don't want:

```js
import { isAiBot } from "@isaibot/isaibot";

app.use((req, res, next) => {
  if (isAiBot(req.get("user-agent"), { purpose: "training" })) return res.status(403).end();
  next();
});
```

## Catch fake AI bots

Scrapers often pretend to be GPTBot or PerplexityBot. Check the request against the operator's official IP ranges or reverse DNS:

```js
import { verifyAiCrawler } from "@isaibot/isaibot/verify";

const { crawler, verified, reason } = await verifyAiCrawler({ userAgent: req.get("user-agent"), ip: req.ip });
if (crawler && verified === false) return res.status(403).end(); // a fake bot
```

## Block AI bots on your server

The rule generators are included. From the command line, use the `aicrawlers` CLI:

| Platform | Command | From code |
|---|---|---|
| robots.txt | `npx aicrawlers robots` | `robotsTxt()` |
| nginx | `npx aicrawlers nginx` | `nginxMap()` |
| Apache / .htaccess | `npx aicrawlers apache` | `apacheRules()` |
| Caddy | `npx aicrawlers caddy` | `caddyRules()` |
| Cloudflare WAF | `npx aicrawlers cloudflare` | `cloudflareExpressions()` |
| Next.js | `npx aicrawlers next` | `nextProxy()` |

Each one blocks AI training by default. Pass `{ block: "all" }` or `--block all` for every AI crawler, and `allow` to leave some out.

## Same as aicrawlers

isaibot is [aicrawlers](https://github.com/ckgiri/aicrawlers) under a second name: the same crawler list and the same API, bundled in so there are no dependencies. The [aicrawlers README](https://github.com/ckgiri/aicrawlers#readme) has every function, option and platform guide.

**Which one should I install?** Either. They contain the same code. Use whichever name reads better in your project.

## Supported AI crawlers

<!-- crawlers:start -->
**102 AI crawlers**, list updated 2026-12-02.

| User-Agent | Operator | Purpose | Notes |
|---|---|---|---|
| QwenBot | Alibaba | AI training |  |
| TongyiBot | Alibaba | User fetch |  |
| AI2Bot | Allen Institute for AI | AI training |  |
| Ai2Bot-Dolma | Allen Institute for AI | AI training |  |
| amazon-kendra | Amazon | AI search |  |
| amazon-QBusiness | Amazon | AI search |  |
| Amazonbot | Amazon | AI training | verifiable (reverse DNS) |
| Amzn-SearchBot | Amazon | AI search |  |
| Amzn-User | Amazon | User fetch |  |
| bedrockbot | Amazon | Other AI |  |
| NovaAct | Amazon | User fetch |  |
| anthropic-ai | Anthropic | AI training |  |
| Claude-Agent | Anthropic | User fetch |  |
| Claude-SearchBot | Anthropic | AI search |  |
| Claude-User | Anthropic | User fetch |  |
| Claude-Web | Anthropic | Other AI |  |
| ClaudeBot | Anthropic | AI training |  |
| Applebot | Apple | AI search | verifiable (IP ranges) |
| Applebot-Extended | Apple | AI training | robots.txt only |
| atlassian-bot | Atlassian | AI search |  |
| ERNIEBot | Baidu | AI training |  |
| YiyanBot | Baidu | User fetch |  |
| Bravebot | Brave | AI search |  |
| Brightbot | Bright Data | Other AI |  |
| Bytespider | ByteDance | AI training |  |
| DoubaoBot | ByteDance | Other AI |  |
| TikTokSpider | ByteDance | AI training |  |
| TerraCotta | Ceramic AI | AI search |  |
| Channel3Bot | Channel3 | AI search | verifiable (reverse DNS) |
| Cloudflare-AI-Search | Cloudflare | AI search |  |
| Cloudflare-AutoRAG | Cloudflare | AI search | robots.txt only |
| cohere-ai | Cohere | Other AI |  |
| cohere-training-data-crawler | Cohere | AI training |  |
| CCBot | Common Crawl | AI training | verifiable (IP ranges) |
| DeepSeekBot | DeepSeek | AI training |  |
| Diffbot | Diffbot | Other AI |  |
| Diffbot-User | Diffbot | User fetch |  |
| DuckAssistBot | DuckDuckGo | AI search | verifiable (IP ranges) |
| ElevenlabsBot | ElevenLabs | User fetch |  |
| ElevenlabsCrawler | ElevenLabs | AI training |  |
| ExaSearchBot | Exa | AI search |  |
| ExaUser | Exa | User fetch |  |
| FirecrawlAgent | Firecrawl | Other AI |  |
| Gemini-Deep-Research | Google | User fetch |  |
| Google-Agent | Google | User fetch | verifiable (IP ranges) |
| Google-CloudVertexBot | Google | Other AI | verifiable (IP ranges) |
| Google-Extended | Google | AI training | robots.txt only |
| Google-GeminiNotebook | Google | User fetch | verifiable (reverse DNS) |
| Google-NotebookLM | Google | User fetch | verifiable (reverse DNS) |
| GoogleAgent-Mariner | Google | User fetch |  |
| GoogleOther | Google | Other AI | verifiable (IP ranges) |
| GoogleOther-Image | Google | Other AI | verifiable (IP ranges) |
| GoogleOther-Video | Google | Other AI | verifiable (IP ranges) |
| Haiku-SearchBot | Haiku | User fetch |  |
| ImagesiftBot | Hive | Other AI |  |
| PanguBot | Huawei | AI training |  |
| PetalBot | Huawei | AI search | verifiable (reverse DNS) |
| iaskspider | iAsk.ai | AI search |  |
| img2dataset | img2dataset | AI training |  |
| kagi-fetcher | Kagi | User fetch |  |
| Kangaroo Bot | Kangaroo LLM | AI training |  |
| KlaviyoAIBot | Klaviyo | Other AI |  |
| Liner-User | Liner | User fetch |  |
| LinerBot | Liner | Other AI |  |
| LinkupBot | Linkup | AI search |  |
| Manus-User | Manus | User fetch |  |
| FacebookBot | Meta | AI training |  |
| Meta-ExternalAgent | Meta | AI training |  |
| Meta-ExternalFetcher | Meta | User fetch |  |
| Meta-WebIndexer | Meta | AI search |  |
| AzureAI-SearchBot | Microsoft | AI search |  |
| MistralAI-Index | Mistral | AI search | verifiable (IP ranges) |
| MistralAI-Training | Mistral | AI training |  |
| MistralAI-User | Mistral | User fetch | verifiable (IP ranges) |
| Kimi-SearchBot | Moonshot AI | AI search | verifiable (IP ranges) |
| Kimi-User | Moonshot AI | User fetch | verifiable (IP ranges) |
| KimiBot | Moonshot AI | AI training | verifiable (IP ranges) |
| Mozilla-Tabstack | Mozilla | User fetch |  |
| ICC-Crawler | NICT (Japan) | Other AI |  |
| ChatGPT Agent | OpenAI | User fetch |  |
| ChatGPT-User | OpenAI | User fetch | verifiable (IP ranges) |
| GPTBot | OpenAI | AI training | verifiable (IP ranges) |
| OAI-AdsBot | OpenAI | Other AI | verifiable (IP ranges) |
| OAI-SearchBot | OpenAI | AI search | verifiable (IP ranges) |
| Shap-User | Parallel Web Systems | User fetch |  |
| ShapBot | Parallel Web Systems | AI search | verifiable (IP ranges) |
| Perplexity-User | Perplexity | User fetch | verifiable (IP ranges) |
| PerplexityBot | Perplexity | AI search | verifiable (IP ranges) |
| PhindBot | Phind | AI search |  |
| Reflectionbot | Reflection AI | AI training | verifiable (IP ranges) |
| Cotoyogi | ROIS (Japan) | Other AI |  |
| SBIntuitionsBot | SB Intuitions (SoftBank) | AI training |  |
| SemrushBot-OCOB | Semrush | Other AI |  |
| TavilyBot | Tavily | AI search |  |
| Hunyuan | Tencent | AI training |  |
| Timpibot | Timpi | AI training |  |
| omgili | Webz.io | Other AI |  |
| Webzio-Extended | Webz.io | AI training | robots.txt only |
| GrokBot | xAI | Other AI |  |
| xAI-Grok | xAI | AI training |  |
| YandexAdditional | Yandex | Other AI | verifiable (reverse DNS) |
| YouBot | You.com | AI search | verifiable (reverse DNS) |
<!-- crawlers:end -->

The list is checked every week against the operators' documentation and the community [ai.robots.txt](https://github.com/ai-robots-txt/ai.robots.txt) list.

## Sponsors

**Free and open source, MIT-licensed.** If this project saves you or your team time, sponsoring is the best way to give back. It funds maintenance, security fixes and new features across all my open-source packages, so they stay reliable, independent and free for everyone.

<p>
  <a href="https://github.com/sponsors/ckgiri"><img src="https://img.shields.io/badge/Sponsor-ckgiri-ea4aaa?logo=githubsponsors&logoColor=white" alt="Sponsor ckgiri on GitHub"></a>
</p>

| Sponsor as | You get |
|---|---|
| **A company** | Your logo here, with a link to your site, and early answers on issues that affect you |
| **An individual** | Your name here, and my thanks |

Thank you to everyone who supports this work. Your logo or name could be the first one here: [become a sponsor](https://github.com/sponsors/ckgiri).

## License

MIT
