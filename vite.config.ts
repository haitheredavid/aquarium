import react from '@vitejs/plugin-react-swc'
import glsl from 'vite-plugin-glsl'
import path from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
	plugins: [react(), glsl()],
	optimizeDeps: {
		esbuildOptions: {
			tsconfig: './tsconfig.json',
		},
	},
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './src'),
		},
	},
	build: {
		outDir: 'build',
	},
})
