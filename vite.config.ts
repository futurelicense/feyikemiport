import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

import { anchorHomepageRoute } from "./scripts/anchor-homepage-route";

export default defineConfig({
  server: { port: 3000 },
  plugins: [tsConfigPaths(), tanstackStart(), nitro({
    // The homepage is the same for every visitor: serve it from Vercel's cache
    // for a day (the footer shows the year) instead of running a function per view.
    routeRules: { "/": { isr: { expiration: 86400, allowQuery: [] } } },
    modules: [anchorHomepageRoute],
  }), viteReact()],
});
