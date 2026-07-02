/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Placeholder assets are served from remote hosts today.
    // When real branding assets arrive (or a CMS is connected), swap the
    // domains here or point them at your asset pipeline / CDN.
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'picsum.photos' },
    ],
    // Kept unoptimized for now so the site renders identically in any
    // environment without the image optimizer needing outbound network.
    // Flip to `false` once assets live on your own CDN for full
    // responsive optimization + AVIF/WebP.
    unoptimized: true,
  },
};

export default nextConfig;
