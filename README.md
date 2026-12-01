# isaibot

**Is it an AI bot?** One call tells you whether a request comes from GPTBot, ClaudeBot, PerplexityBot or 36 other AI crawlers, and what that crawler is for.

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

## Same as aicrawlers

isaibot is [aicrawlers](https://github.com/ckgiri/aicrawlers) under a second name: the same crawler list and the same API, bundled in so there are no dependencies. Everything in the aicrawlers docs works here:

| Export | Returns |
|---|---|
| `isAiBot(userAgent, options?)` | `true` for a known AI crawler. `isAiCrawler` is the same function. |
| `getAiCrawler(userAgent, options?)` | The crawler (`name`, `operator`, `purpose`, `ipRanges` or `rdns`), or `undefined`. |
| `aiCrawlers` | Every known crawler. |
| `aiCrawlerPattern` | A `RegExp` for web server, CDN and WAF rules. |
| `robotsTxt(options?)` | robots.txt rules, e.g. `robotsTxt({ block: ["training"] })`. |
| `nginxMap(options?)` | An nginx `map` that sets `$ai_crawler`. |

For the command line, use `npx aicrawlers robots --block training`.

**Which one should I install?** Either. They contain the same code. Use whichever name reads better in your project.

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
