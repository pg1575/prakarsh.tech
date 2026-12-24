/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // The live demos are self-contained pages in public/: mood/ is copied from the mood-reliability repository, flappy/ runs the network from the flappy-bird one, boston/ the tests from the Boston Housing one.
  rewrites: async () => ["mood", "flappy", "boston"].map((p) => ({ source: `/${p}`, destination: `/${p}/index.html` })),
};
export default nextConfig;
