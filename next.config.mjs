/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Old addresses (before the SEO pack structure, Dec 2026) redirect permanently to the new pages.
  async redirects() {
    return [
      { source: "/how-we-work", destination: "/procurement", permanent: true },
      { source: "/services/borehole-drilling", destination: "/borehole-drilling", permanent: true },
      { source: "/services/construction-materials", destination: "/construction-materials", permanent: true },
      { source: "/services/butchery", destination: "/institutional-food-supply#butchery", permanent: true },
      { source: "/services/fresh-produce", destination: "/institutional-food-supply#fresh-produce", permanent: true },
      { source: "/services/groceries", destination: "/institutional-food-supply#groceries", permanent: true },
      { source: "/services", destination: "/#services", permanent: true },
    ];
  },
};
export default nextConfig;
