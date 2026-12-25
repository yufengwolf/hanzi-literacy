# 汉字认字量检测 H5

基于《现代汉语常用字表》前 2500 个高频汉字的分层频率抽样识字量检测工具，纯前端运行，面向幼儿园及小学低年级儿童（1-15 岁）。

独立部署的 Web H5 版本，由 [ChineseDetection](https://github.com/wangwang4git/ChineseDetection) 的 uni-app 工程 H5 化改造而来；从「御风的空间」首页以外链导流，不与原站构建链耦合。

## 功能

- **分层抽样**：6 层频率权重（L1 全部 50 字，L2-L6 分层抽样，共 175 题），估算认字量 `W = Σ(各层认识数 × 权重)`
- **动态熔断**：连续 5 个不认识或错误率 > 80% 提前结束，避免儿童挫败
- **米字格 + 拼音 + 组词**：`cnchar` 生成拼音与常用词语，点喇叭朗读单字和词语
- **生字本**：自动收集不认识的汉字，支持学习模式复习
- **历史与统计**：检测记录、最高/平均认字量、进步追踪（浏览器 localStorage）
- **分龄建议 & 科学原理**：4-5 岁 / 5-6 岁 / 幼小衔接 / 1-2 年级 / 3-4 年级共 5 套建议页
- **桌面适配**：≥768px 时按 480px 手机宽度居中呈现

## 本地开发

需要 Node.js 20 或 22（推荐 22）。

```bash
npm install
npm run dev:h5        # 本地开发服务
npm run build:h5      # 构建到 dist/build/h5
```

## 部署到 Cloudflare Pages

纯静态产物，无需后端。

**方式 A：连接 GitHub 仓库自动构建**

| 配置项 | 值 |
|---|---|
| Framework preset | None |
| Build command | `npm run build:h5` |
| Build output directory | `dist/build/h5` |
| Node version | 22 |

**方式 B：直接上传构建产物**

本地执行 `npm run build:h5` 后，把 `dist/build/h5` 整个目录拖到 CF Pages 上传。

## H5 与微信小程序的差异

| 能力 | H5 实现 |
|---|---|
| 汉字朗读 | Web Speech API（`speechSynthesis`，zh-CN），依赖浏览器/系统中文语音包 |
| 用户身份 | 本地随机 ID，数据存浏览器 localStorage，不跨设备同步 |
| AI 辅导 | 依赖微信云开发 AI，H5 下进页会提示「仅支持微信小程序」 |
| 微信分享 / 同声传译插件 | 不可用（条件编译已裁掉） |

## 目录说明

- `src/pages/`：13 个页面（home / test / result / profile / history-detail / vocabulary-notebook / ai-assistant / science-principle / 5 个 literacy-advice 页）
- `src/utils/levelConfig.js`、`calculate.js`：分层配置、抽样、认字量计算与熔断
- `src/static/top_2500_chars_with_words.json`：2500 字频与词语数据
- `src/App.vue`：H5 全局样式（原生 `uni-tabbar` 隐藏、桌面 480px 居中）

## 许可

MIT，见 [LICENSE](./LICENSE)。
