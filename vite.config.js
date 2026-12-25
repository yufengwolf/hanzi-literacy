import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'

// H5 专用配置：微信平台插件与环境变量注入已移除，构建日志由 uni CLI 输出
export default defineConfig({
  plugins: [uni()]
})
