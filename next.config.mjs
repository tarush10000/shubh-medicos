/** @type {import('next').NextConfig} */
const nextConfig = {
  // Make sure the price list ships with the serverless/static build on Vercel.
  outputFileTracingIncludes: { "/**": ["./data/**"] },
};
export default nextConfig;
