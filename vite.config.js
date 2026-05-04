// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // 혹은 @vitejs/plugin-react

export default defineConfig({
  plugins: [react()],
  base: "/pair-game/", // 👈 본인의 GitHub 저장소 이름을 꼭 넣어주세요! (예: /pair-game/)
})