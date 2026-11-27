/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true }, // the café photo is pre-optimised WebP; keep pixels exact for screen alignment
};
export default nextConfig;
