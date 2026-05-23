import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react-swc"
import {defineConfig} from "vite"
import process from "process"
import fs from "fs"

// Load TCB env
let tcbEnv = {
  CLOUDBASE_ENV_ID: '',
  CLOUDBASE_REGION: 'ap-shanghai',
  CLOUDBASE_PUBLISH_KEY: '',
}

// Try to read from frontend/.env first (created by ensure-cloudbase-env.sh)
if (fs.existsSync('/workspace/frontend/.env')) {
  const content = fs.readFileSync('/workspace/frontend/.env', 'utf-8')
  content.split('\n').forEach(line => {
    const idx = line.indexOf('=')
    if (idx > 0) {
      const key = line.slice(0, idx).trim()
      const val = line.slice(idx + 1).trim()
      if (key === 'VITE_CLOUDBASE_ENV_ID') tcbEnv.CLOUDBASE_ENV_ID = val
      if (key === 'VITE_CLOUDBASE_REGION') tcbEnv.CLOUDBASE_REGION = val
      if (key === 'VITE_CLOUDBASE_PUBLISH_KEY') tcbEnv.CLOUDBASE_PUBLISH_KEY = val
    }
  })
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  define: {
    'import.meta.env.VITE_CLOUDBASE_ENV_ID': JSON.stringify(tcbEnv.CLOUDBASE_ENV_ID || ''),
    'import.meta.env.VITE_CLOUDBASE_REGION': JSON.stringify(tcbEnv.CLOUDBASE_REGION || 'ap-shanghai'),
    'import.meta.env.VITE_CLOUDBASE_PUBLISH_KEY': JSON.stringify(tcbEnv.CLOUDBASE_PUBLISH_KEY || ''),
    'import.meta.env.VITE_OAUTH_RELAY_URL': JSON.stringify('https://oauth-relay.cloudstudio.club'),
  },
  server: {
    host: '::',
    port: 5173,
    allowedHosts: true,
    cors: true,
    hmr: {
        protocol: 'wss',
        host: `5173-${process.env.X_IDE_SPACE_KEY}.e2b.${process.env.X_IDE_SPACE_REGION}.${process.env.X_IDE_SPACE_HOST}`
    },
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        secure: false,
        ws: true
      },
    },
  },
})
