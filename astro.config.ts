import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://crlf.jp",
  trailingSlash: "ignore",
  markdown: {
    shikiConfig: { themes: { light: "github-light", dark: "github-dark" } },
  },
});
