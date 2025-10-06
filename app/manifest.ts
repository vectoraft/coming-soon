import { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Vectoraft - Brand Design & Visual Identity',
    short_name: 'Vectoraft',
    description: 'Premium brand design, visual identity, and creative solutions',
    start_url: '/',
    display: 'standalone',
    background_color: '#030303',
    theme_color: '#F16001',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
