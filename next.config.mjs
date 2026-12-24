/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // The live demos are self-contained pages in public/: mood/ is copied from the mood-reliability repository, flappy/ runs the network from the flappy-bird one.
  rewrites: async () => ["mood", "flappy"].map((p) => ({ source: `/${p}`, destination: `/${p}/index.html` })),
};
export default nextConfig;
