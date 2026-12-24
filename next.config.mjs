/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // /mood is a self-contained page in public/mood/, copied from the mood-reliability repository.
  rewrites: async () => [{ source: "/mood", destination: "/mood/index.html" }],
};
export default nextConfig;
