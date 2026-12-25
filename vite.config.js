import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Smart Picking Demo',
        short_name: 'Picking',
        theme_color: '#8b5cf6', // สีม่วงหลัก
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          {
            src: 'picking.svg',
            sizes: 'any',
            type: 'image/svg+xml'
          }
        ]
      }
    })
  ],
})