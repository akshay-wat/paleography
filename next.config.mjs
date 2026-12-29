/** @type {import('next').NextConfig} */
// Yerel geliştirmede kök dizin, kişisel sitenin alt dizininde ise
// SITE_BASE_PATH değişkeni kullanılır (ör. /osmanli-yazi-sistemleri).
const basePath = process.env.SITE_BASE_PATH || "";
if (basePath && (!basePath.startsWith("/") || basePath.endsWith("/"))) {
  throw new Error("SITE_BASE_PATH / ile başlamalı, / ile bitmemelidir.");
}
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
};
export default nextConfig;
