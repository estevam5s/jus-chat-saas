import type { MetadataRoute } from 'next'
export default function manifest(): MetadataRoute.Manifest {
  return { name: 'JusChat — Assistente Jurídico com IA', short_name: 'JusChat', description: 'Pesquise, entenda e analise questões do direito brasileiro com IA.', start_url: '/', display: 'standalone', background_color: '#0a0a14', theme_color: '#4f46e5', icons: [{ src: '/icon.png', sizes: '512x512', type: 'image/png', purpose: 'any' }, { src: '/icon.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' }] }
}
