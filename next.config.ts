import type { NextConfig } from "next"

// runs tailwind on every css file (uses the @tailwindcss/turbopack package)
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig
