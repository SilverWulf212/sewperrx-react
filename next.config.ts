import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // SVG placeholders are used for v1; safe because they're authored locally
    // and never served from user-uploaded sources. Replace with raster photos
    // (Unsplash/photographer) before launch and this can be set back to false.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
