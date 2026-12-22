/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
 
  basePath: '/portfolio',
  assetPrefix: '/portfolio/',
  reactStrictMode: true,
 swcMinify:true,
 images:{unoptimized : true},
    typescript: {
      // !! WARN !!
      // Dangerously allow sproduction builds to successfully complete even if
      // your project has type errors.
      // !! WARN !!
      ignoreBuildErrors: true,
    },
  }


module.exports = nextConfig

