import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://crlf.jp",
  trailingSlash: "ignore",
  markdown: {
    shikiConfig: { theme: "github-dark" },
  },
});
