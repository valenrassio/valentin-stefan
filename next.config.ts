import type { NextConfig } from 'next'

// En GitHub Pages el sitio vive en /<repo>; en Vercel, en la raíz (sin la variable).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
}
export default config
