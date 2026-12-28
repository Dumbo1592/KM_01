import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// WJ 수정 (12/21) : base는 기본값(/) 사용. "./"이면 /items/0에서 새로고침할 때 파일 경로가 어긋남
export default defineConfig({
  plugins: [react()],
});
