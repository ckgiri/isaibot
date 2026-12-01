import { defineConfig } from "tsup";

export default defineConfig({
  entry: { index: "src/index.ts" },
  format: ["esm", "cjs"],
  dts: { resolve: ["aicrawlers"] },
  target: "node18",
  clean: true,
  noExternal: ["aicrawlers"],
});
