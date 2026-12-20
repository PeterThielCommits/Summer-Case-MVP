/** @type {import('next').NextConfig} */
export default {
  output: "export",
  images: { unoptimized: true },
  // Lets parallel dev servers use separate build folders.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};
