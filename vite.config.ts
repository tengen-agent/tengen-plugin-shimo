import tailwindcss from "@tailwindcss/vite";
import { tengenPluginFederation } from "@tengen-agent/plugin-vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
    tengenPluginFederation({ name: "shimo_reader", entry: "./src/index.tsx", hostThemeUi: true })
  ],
  oxc: { jsx: { runtime: "automatic", importSource: "react" } },
  resolve: { dedupe: ["react", "react-dom"] }
});
