import { describe, expect, it } from "vitest";
import * as aicrawlers from "aicrawlers";
import * as isaibot from "../dist/index.js";

describe("isaibot", () => {
  it("exports the same API as aicrawlers", () => {
    expect(Object.keys(isaibot).sort()).toEqual(Object.keys(aicrawlers).sort());
  });

  it("detects AI crawlers", () => {
    expect(isaibot.isAiBot("Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)")).toBe(true);
    expect(isaibot.isAiBot("Mozilla/5.0 (compatible; Googlebot/2.1)")).toBe(false);
    expect(isaibot.getAiCrawler("ClaudeBot/1.0")?.operator).toBe("Anthropic");
    expect(isaibot.robotsTxt()).toContain("User-agent: GPTBot");
  });

  it("has no runtime dependencies", async () => {
    const { readFile } = await import("node:fs/promises");
    const pkg = JSON.parse(await readFile("package.json", "utf8"));
    expect(pkg.dependencies).toBeUndefined();
    for (const f of ["dist/index.js", "dist/index.cjs"]) expect(await readFile(f, "utf8")).not.toMatch(/from ["']aicrawlers["']|require\(["']aicrawlers["']\)/);
  });
});
