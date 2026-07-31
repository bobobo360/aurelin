import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a fully static site to `out/` so it can be served by any web server
  // (nginx, Apache, cPanel) with no Node.js process required.
  output: "export",

  // Emit `/watches/index.html` instead of `/watches.html` so plain static
  // servers resolve every route without extra rewrite rules.
  trailingSlash: true,
};

export default nextConfig;
