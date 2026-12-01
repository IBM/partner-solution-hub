/*
 ################## Copyright IBM Corp. 2026, All Rights Reserved.
 # SPDX-License-Identifier: Apache-2.0#################
*/
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3131,
    proxy: {
      '/api': {
        target: 'http://localhost:8765',
        changeOrigin: true,
      },
    },
  },
})
