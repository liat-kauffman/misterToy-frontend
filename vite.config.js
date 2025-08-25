import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/


   export default defineConfig({
     base: 'https://liat-kauffman.github.io/misterToy-frontend/', // Add this line
     plugins: [react()]
   })