import { describe, expect, it } from "vitest";
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import * as aicrawlers from "aicrawlers";
import * as aiVerify from "aicrawlers/verify";
import * as isaibot from "../dist/index.js";
import * as verify from "../dist/verify.js";

describe("isaibot", () => {
  it("exports the same API as aicrawlers", () => {
    expect(Object.keys(isaibot).sort()).toEqual(Object.keys(aicrawlers).sort());
  });

  it("exports the same verify API", () => {
    expect(Object.keys(verify).sort()).toEqual(Object.keys(aiVerify).sort());
  });

  it("detects AI crawlers", () => {
    expect(isaibot.isAiBot("Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)")).toBe(true);
    expect(isaibot.isAiBot("Mozilla/5.0 (compatible; Googlebot/2.1)")).toBe(false);
    expect(isaibot.getAiCrawler("ClaudeBot/1.0")?.operator).toBe("Anthropic");
    expect(isaibot.robotsTxt()).toContain("User-agent: GPTBot");
  });

  it("has no runtime dependencies: the built files load with no node_modules", async () => {
    const pkg = JSON.parse(readFileSync("package.json", "utf8"));
    expect(pkg.dependencies).toBeUndefined();
    const dir = mkdtempSync(join(tmpdir(), "isaibot-"));
    cpSync("dist", dir, { recursive: true });
    writeFileSync(join(dir, "package.json"), '{"type":"module"}');
    const esm = await import(pathToFileURL(join(dir, "index.js")).href);
    const esmVerify = await import(pathToFileURL(join(dir, "verify.js")).href);
    const cjs = createRequire(import.meta.url)(join(dir, "index.cjs"));
    expect(esm.isAiBot("GPTBot/1.0")).toBe(true);
    expect(cjs.isAiBot("GPTBot/1.0")).toBe(true);
    expect(typeof esmVerify.verifyAiCrawler).toBe("function");
  });

  it("lists every crawler in the README (run npm run readme)", () => {
    const readme = readFileSync("README.md", "utf8");
    for (const c of isaibot.aiCrawlers) expect(readme, c.name).toContain(`| ${c.name} |`);
  });
});
