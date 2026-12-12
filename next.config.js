/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
  experimental: {
    // Blog routes read content/blog with fs at request time. File tracing misses
    // that folder for the per-post opengraph-image route, so on Vercel it crashed
    // with ENOENT. Ship the posts with every blog route explicitly.
    outputFileTracingIncludes: {
      '/blog/**': ['./content/blog/**/*'],
    },
  },
}

module.exports = nextConfig
