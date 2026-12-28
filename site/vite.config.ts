import path from 'node:path'
import { fileURLToPath } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const root = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  resolve: { tsconfigPaths: true },
  server: {
    port: 3000,
    fs: { allow: [path.resolve(root, '..')] },
  },
  plugins: [tanstackStart(), viteReact(), tailwindcss()],
})
