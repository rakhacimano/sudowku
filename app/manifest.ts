import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Sudoku PWA',
    short_name: 'Sudoku',
    description: 'A modern minimalist Sudoku Progressive Web App',
    start_url: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#f5f1ed',
    theme_color: '#27231e',
    categories: ['games', 'entertainment'],
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  }
}
