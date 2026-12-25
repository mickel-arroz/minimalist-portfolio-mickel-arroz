import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";

export default defineConfig({
  output: "server",
  adapter: vercel(),
  security: {
    allowedDomains: [
      { protocol: "https", hostname: "portfolio-mickel-arroz.vercel.app" },
    ],
  },
});
