import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Maison Fashion - Luxury Clothing',
    short_name: 'Maison',
    description: 'Discover Maison\'s exclusive collection of luxury clothing. Premium fabrics, timeless designs, and sustainable fashion.',
    start_url: '/',
    display: 'standalone',
    background_color: '#faf8f5',
    theme_color: '#6d3b47',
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
