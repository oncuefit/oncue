import type { NextConfig } from "next";

// Clean links that tag where a signup came from, e.g. oncuefit.com/tiktok.
// Each one lands on the home page with ?ref=<word>; the page records the word
// as the signup's source and then removes it from the address bar.
// To add one (say oncuefit.com/flyer), add the word here.
const refLinks = ["share", "tiktok", "instagram"];

const nextConfig: NextConfig = {
  async redirects() {
    return refLinks.map((word) => ({ source: `/${word}`, destination: `/?ref=${word}`, permanent: false }));
  },
};

export default nextConfig;
