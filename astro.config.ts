import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

export default defineConfig({
  site: "https://crlf.jp",
  trailingSlash: "ignore",
  markdown: {
    shikiConfig: { theme: "github-dark" },
  },
  integrations: [mdx()],
});
