import { defineConfig } from "tsup";

export default defineConfig({
  entry: { index: "src/index.ts", verify: "src/verify.ts" },
  format: ["esm", "cjs"],
  dts: { resolve: ["aicrawlers"] },
  target: "node18",
  removeNodeProtocol: false,
  clean: true,
  noExternal: ["aicrawlers"],
});
