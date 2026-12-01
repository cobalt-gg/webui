import { defineConfig } from "tsup";
export default defineConfig({
  entry: ["src/index.ts", "src/registry.ts"],
  format: ["esm"],
  dts: true,
  clean: true,
  sourcemap: true,
  external: [
    "react",
    "react-dom",
    "react/jsx-runtime",
    "radix-ui",
    "lucide-react",
    "@paper-design/shaders-react",
    "@paper-design/shaders",
  ],
  treeshake: true,
});
