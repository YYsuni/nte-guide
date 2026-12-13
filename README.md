# 异环档案

非官方《异环》国服资料站。Next.js App Router、TypeScript、Tailwind CSS、Turbopack。未配置 ESLint。

## 本地运行

```powershell
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3001
```

访问 http://127.0.0.1:3001 。生产验证使用 `npm run build` 和 `npm start`。

## 维护资料

本地静态数据截至 2026-12-13。版本日程与前瞻材料位于 src/app/data.ts，旧角色基础信息位于 src/app/characters.json。首页标题、版本文案和材料图标坐标在 src/app/page.tsx。换版本时同时核对日期、图标、角色顺序和来源链接。兑换码和有效期位于 src/app/redeem-codes.tsx。妮夏和绘莉封面及 16 枚材料图标为 AI 重绘。public/loot.webp 按两位角色的材料顺序排成四列。

- [官方 1.6 前瞻及材料图标](https://yh.wanmei.com/m/news/gamebroad/20261209/265464.html)
- [前瞻截图与卡池日程](https://www.taptap.cn/moment/879823507813304046)
- [妮夏和绘莉材料估算](https://www.taptap.cn/moment/879840795098614280)
- [妮夏材料核对](https://test.oslink.io/tw/blog/guide/neverness-to-everness-nitsa-material-guide.html)
- [旧角色与图像](https://gachage.win/zh/nte/characters/)及[突破材料](https://gachage.win/zh/nte/materials/)
- [曳尔沐](https://ntegame.net/zh-cn/guides/elyms-build-guide/)与[EXE](https://ntegame.net/zh-cn/guides/upcoming-characters/)
- [妮夏宣传图](https://i.playground.ru/e/pupu9haAPQYNFi7xbiyqLQ.jpeg)

游戏素材归各自权利人所有。本站为非官方资料整理。

## 本地 3D 预览

在开发模式下访问 `/studio`。查看器需要 WebGL 2 和本机独立保存的 `.local-models/elyms.glb`，仓库中不包含模型。当前只支持曳尔沐静态预览，使用模拟材质与程序绘制的虹膜。鼠标拖动旋转，滚轮缩放，右键拖动平移。生产环境不提供模型和预览入口。

## 副本掉落速查

`src/app/drops.json` 与 `public/drops` 收录旧工具中的 19 个关卡、25 张图标及 12 套卡带效果。心跳夜、黑帽子优先展示采集图标。套装效果以当前游戏内说明为准。
