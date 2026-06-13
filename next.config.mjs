/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "elitevoyage.com" },
      { protocol: "https", hostname: "lp-cms-production.imgix.net" },
      { protocol: "https", hostname: "static.standard.co.uk" },
      { protocol: "https", hostname: "lyn-websites-images.s3.eu-west-3.amazonaws.com" },
      { protocol: "https", hostname: "tse1.mm.bing.net" },
      { protocol: "https", hostname: "tse4.mm.bing.net" },
      { protocol: "https", hostname: "th.bing.com" },
    ],
  },
}


export default nextConfig
