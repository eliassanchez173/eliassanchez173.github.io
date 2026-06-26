import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Netlify serves the site from the domain root, so base stays "/".
// If you deploy to GitHub Pages as a PROJECT site (i.e. your repo is
// NOT named "<your-username>.github.io"), GitHub serves it from
// "https://<username>.github.io/<repo-name>/" instead of the root.
// In that case, uncomment the line below and replace <repo-name>:
//
//   base: '/<repo-name>/',
//
// If your repo IS named "<your-username>.github.io", leave base as "/".
export default defineConfig({
  base: '/',
  plugins: [react()],
})
