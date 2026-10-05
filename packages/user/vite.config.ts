import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import UnoCSS from 'unocss/vite'

export default defineConfig({
	plugins: [react(), svgr(), UnoCSS()],

	resolve: {
		alias: {
			'@': path.resolve(__dirname, './src')
		}
	}
})
