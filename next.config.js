/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
 swcMinify:true,
 output:'portfolio',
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
