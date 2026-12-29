/** @type {import('next').NextConfig} */
const nextConfig = {
  // `next build` writes plain files to out/, which Cloudflare serves (wrangler.jsonc).
  output: process.env.NODE_ENV === "production" ? "export" : undefined,
};

module.exports = nextConfig;
