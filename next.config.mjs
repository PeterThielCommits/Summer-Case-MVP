/** @type {import('next').NextConfig} */
export default { output: "export", images: { unoptimized: true }, distDir: process.env.NEXT_DIST_DIR || ".next" };
