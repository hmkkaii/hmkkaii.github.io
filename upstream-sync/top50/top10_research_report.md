# GitHub Top 50 开源 AI × Design 重点研究报告（Top 10 深度拆解）

> **研究基准日期**：2026-11-20  
> **数据来源**：GitHub 官方公开仓库与 API 实时数据 + 浏览器实测交互记录  
> **选品原则**：从本次严选的 50 个开源项目中，兼顾**综合评分、五大赛道代表性、MIT/Apache-2.0 友好许可证、AI 辅助复刻可行性与产品设计启发度**，精选最值得深入研究、复刻与二次开发的 10 个核心标杆项目。  
> **重要说明**：文中引用的 Star / Fork 仅反映 GitHub 社区关注与派生热度，不等同于实际活跃用户规模。

---

## 零、四大指定种子项目核验结论（非免审准入审计）

在将 4 个指定种子项目纳入 Top 50 前，均已逐一完成 GitHub 实时地址、许可证、维护活跃度与浏览器 Demo 实测核查，并从每个种子扩展出 **≥15 个**去重候选仓库：

| 种子项目 | 实测仓库当前地址 | Star / Fork | 许可证（实测 LICENSE） | 最近提交 | 扩展候选数 | Demo 实测结论与准入说明 |
|---|---|---:|---|---|---:|---|
| **React Bits** | `DavidHDev/react-bits` | ★52,339 / ⑂2,644 | MIT | 2026-11-19 | 17 | **准入（总榜 #01，视觉分 60/60）**：`reactbits.dev` 免登录实测 Holo Mosaic 全息预设实时切换与 URL 同步；扩展入选 `ThreeUI`、`SmoothUI`、`metal-fx`、`Paper Shaders` 等 |
| **Magic UI** | `magicuidesign/magicui` | ★23,380 / ⑂1,271 | MIT | 2026-11-17 | 23 | **准入（视觉分 56/60）**：`magicui.design` 免登录实测暗黑模式与 Animated Beam 光束重播；扩展入选 `Kokonut UI`、`Animate UI`、`tweakcn`、`Neobrutalism UI` 等 |
| **Bolt.new** | `stackblitz/bolt.new` | ★16,606 / ⑂14,844 | MIT | **2024-12-17** | 40 | **带风险标注准入**：公开主仓已于 `2024-12-17` 暂停提交（活跃开源维护延续至 `stackblitz-labs/bolt.diy`），活跃分已如实扣减为 `3/7`；官网 `bolt.new` 正常加载可测试意图卡片与输入，提交生成需登录（Free 300K/日，Pro \$25/月）；扩展入选 `Understand Anything`、`GrapesJS`、`T3 Code`、`Onlook`、`Puck` 等 |
| **LobeChat / LobeHub** | `lobehub/lobe-chat` → **`lobehub/lobehub`** | ★85,889 / ⑂16,348 | LobeHub Community License（基于 Apache-2.0） | 2026-11-20 | 15 | **带更名与协议标注准入**：原仓已正式更名重定向至 `lobehub/lobehub`；官网 `lobehub.com` 31.9 万 Agent/MCP 市场免登录可检索与查看示例对话，云端实时聊天（`app.lobehub.com`）需登录；扩展入选 `Cherry Studio`、`holaOS`、`Open WebUI`、`Morphic`、`Scira` 等 |

---

## Top 10 精选一览（已同步视觉优先 60% 权重评分）

| 序号 | 项目名称 | 视觉优先总榜排名 | 综合评分 | 视觉灵感分 | 赛道分类 | 开源协议 | 复刻难度 | 核心学习标签 |
|---:|---|---:|---:|---:|---|---|---:|---|
| 1 | **shadcn/ui** | #05 | 96 | 57/60 | UI/UX 与交互设计 | MIT | 1/5 | 现代 Web 审美基座 · CLI Registry 分发范式 |
| 2 | **AFFiNE** | #02 | 96 | 59/60 | 完整开源产品 | MIT | 5/5 | Docs + 无限白板双模合一 · 本地优先块引擎 |
| 3 | **Excalidraw** | #04 | 96 | 58/60 | 完整开源产品 | MIT | 3/5 | 手绘 Canvas 渲染 · 零噪音悬浮工具栏 |
| 4 | **React Bits** *(种子)* | #01 | 96 | 60/60 | UI/UX 与交互设计 | MIT | 2/5 | 217+ 创意动效与 WebGL 背景 · Copy for AI |
| 5 | **React Flow / xyflow** | #07 | 95 | 59/60 | UI/UX 与交互设计 | MIT | 2/5 | 节点画布事实标准 · AI Workflow 底层引擎 |
| 6 | **HyperFrames** | #18 | 91 | 53/60 | AI 产品与应用 | Apache-2.0 | 3/5 | HTML+GSAP 可编辑 AI 视频 · Agent Skill 集成 |
| 7 | **assistant-ui** | #03 | 96 | 59/60 | UI/UX 与交互设计 | MIT | 2/5 | AI 对话原语 · 流式 Generative UI 组件渲染 |
| 8 | **Onlook** | #20 | 90 | 53/60 | Vibe Coding / AI Coding | Apache-2.0 | 4/5 | 设计师版 Cursor · DOM 画布双向改写代码 |
| 9 | **ThreeUI** | #10 | 92 | 58/60 | 创意编程与 3D | MIT | 3/5 | 程序化 Three.js 场景 · Shader 实时调参与 JSX 同步 |
| 10 | **Morphic** | #30 | 88 | 54/60 | AI 产品与应用 | Apache-2.0 | 2/5 | 极简 Generative UI AI 搜索 · 轻量全栈范本 |

---

## 1. shadcn/ui（#01 · 97/100 · ★128,598 · MIT）

- **GitHub**：https://github.com/shadcn-ui/ui
- **Live Demo**：https://ui.shadcn.com/（实测免登录全量可交互）

### 1.1 为什么值得研究？
`shadcn/ui` 是近三年对 Web 前端工程与 AI Coding 影响最深远的开源项目之一。它彻底颠覆了传统“安装黑盒 npm 组件包 + 覆盖 CSS”的组件库范式，转而用 **CLI Registry 把干净的源码直接拷贝进用户仓库**。由于源码透明、语义清晰、基于 Tailwind CSS + Radix/Base UI 标准化约束，它已成为几乎所有 AI Coding 工具（Cursor、v0、Claude Code 等）生成成功率最高、审美下限最稳的默认 UI 语言。

### 1.2 UI 有什么特点？
- **极简中性高对比系统**：严格使用语义化 CSS 变量（`background`、`foreground`、`card`、`muted`、`border`），在浅色纯白与深色黑曜石模式之间切换零违和。
- **精密 1px 描边与克制留白**：抛弃厚重阴影，依赖极细微的边框对比与柔和圆角建立层级；官网首页三栏 Bento 展板把表单、图表、余额卡片与 AI 聊天框融为一体的排布堪称现代 Dashboard 教科书。

### 1.3 最值得学习的交互是什么？
- **无障碍键盘与焦点管理**：基于 Radix UI / Base UI 底座的焦点陷阱（Dialog）、方向键导航（Radio / Menu / Tabs）和状态同步（实测单选框、通知开关、暗色主题均瞬间无闪烁响应）。
- **Registry JSON 声明式组件分发机制**：不仅能分发按钮，还能一键分发整套带依赖的 Blocks、Charts 甚至跨库第三方组件（如 Magic UI、React Bits、Cult UI 均复用其 Registry 协议）。

### 1.4 哪些功能适合使用 AI 辅助复刻？
- **语义化 Design Tokens 与主题系统**：让 AI 按品牌主色生成整套 OKLCH 明暗 CSS 变量（可配合榜单中的 `tweakcn`）。
- **业务级 Blocks 拼装**：利用 AI 基于标准组件原语快速组合登录页、设置页、数据表格和 AI 对话框。

### 1.5 如果要复刻，应该从什么模块开始？
1. **第 1 步（Token 底座）**：先定义 `globals.css` 的明暗双模语义变量与 `cn()`（`clsx` + `tailwind-merge`）工具函数。
2. **第 2 步（核心 8 组件）**：`Button`、`Input`、`Card`、`Badge`、`Dialog`、`Tabs`、`DropdownMenu`、`Tooltip`。
3. **第 3 步（Registry 化）**：抽象 `registry.json` 元数据清单，让你自己的组件库也能被团队或 AI Agent 一键拉取。

### 1.6 哪些设计或代码可以在遵守许可证的前提下复用？
- 采用极宽松的 **MIT 许可证**：只需保留版权声明，即可直接复用其组件源码、Tailwind 变体写法（CVA）、CSS 变量命名规范与 Registry JSON 结构于商业或开源项目。

### 1.7 原项目有没有可改进的产品体验？
- **同质化风险高**：默认黑白灰风格太普及，容易让新产品显得“千篇一律”，需要结合自定义排版、品牌色彩系统（如 `tweakcn`）或动效层（如 `Motion Primitives`）做差异化。
- **组件升级维护**：源码拷贝到本地后，上游无障碍或样式修复无法像普通依赖包那样无脑 `npm update`，需要借助 diff 工具或 CLI 增量比对。

---

## 2. AFFiNE（#02 · 97/100 · ★75,272 · MIT）

- **GitHub**：https://github.com/toeverything/AFFiNE
- **Live Demo**：https://app.affine.pro/（实测免登录直接进入完整 Docs + Edgeless Demo 工作区）

### 2.1 为什么值得研究？
绝大多数知识工具要么像 Notion 一样强于线性文档、弱于空间发散，要么像 Miro 一样强于自由白板、弱于结构化沉淀。AFFiNE 用自研的 **BlockSuite 块数据引擎**，让**同一份内容在结构化 Page 文档和无限点阵 Edgeless 画布之间无损一键切换**，同时坚持本地优先（Local-First）与 CRDT 协作，是完整开源产品架构与交互创新的天花板之一。

### 2.2 UI 有什么特点？
- **低噪音双模视觉统一**：Page 模式下保持干净的 Notion 级阅读排版，切换至 Edgeless 模式后自动呈现柔和微点阵画布、彩色思维导图节点与手绘元素，视觉语言无缝衔接。
- **紧凑悬浮工具坞**：底部居中浮动白板工具栏（选择、画框、连接线、便签、画笔、形状、思维导图、模板）不抢占中心创作空间。

### 2.3 最值得学习的交互是什么？
- **Page ↔ Edgeless 瞬时无损变形**：实测在 `app.affine.pro` 免登录点击顶部模式切换按钮（`?mode=edgeless`），同一文档立刻变成可缩放拖拽的画布卡片，旁边无缝共处手绘涂鸦与思维导图。
- **零门槛本地沙盒体验**：未登录访客直接获得完整的浏览器本地持久化 Demo Workspace，极大降低首次体验流失率。

### 2.4 哪些功能适合使用 AI 辅助复刻？
- **局部复刻“文档卡片 + 简易画布双视图”**：完全没必要重写 BlockSuite，可用 AI 快速组合 `Tiptap/BlockNote` + `React Flow / Canvas` 实现轻量版双模视图切换。
- **行内 AI 写作与画布摘要浮层**：选中画布上多个卡片后召唤浮层 AI 进行总结、扩写或转成大纲文档。

### 2.5 如果要复刻，应该从什么模块开始？
1. **第 1 步（统一 Block JSON Schema）**：先定义同时带有 `content`（富文本块）和 `xywh`（画布坐标尺寸）的数据模型。
2. **第 2 步（Page 线性渲染器）**：按树形顺序渲染块列表与表格/看板视图。
3. **第 3 步（Edgeless 视口容器）**：加上 CSS Transform / Canvas 缩放平移容器，按 `xywh` 把相同 Block 渲染到无限平面上，并实现平滑视图切换。

### 2.6 哪些设计或代码可以在遵守许可证的前提下复用？
- 主仓采用 **MIT 许可证**：其 BlockSuite 块编辑器组件、数据模型思想、双模切换交互模式及本地 Demo 引导体验均可在保留 MIT 许可声明下学习与复用（需注意其商业云同步/企业增值模块若独立目录有不同声明应核对对应子目录 LICENSE）。

### 2.7 原项目有没有可改进的产品体验？
- **首屏资源体积偏重**：官网与 Web 应用初次加载资源较多（实测官网 hero 视频较大导致 full load 较慢），轻量场景下首次冷启动等待感明显。
- **新手功能密度高**：左侧边栏同时出现 All docs、Journals、Intelligence、Folders、Tags、Templates 以及右下角多套白板工具，初次进入 Edgeless 时缺乏分步微引导。

---

## 3. Excalidraw（#03 · 96/100 · ★135,993 · MIT）

- **GitHub**：https://github.com/excalidraw/excalidraw
- **Live Demo**：https://excalidraw.com/（实测免登录直接绘出矩形并切换深色模式）

### 3.1 为什么值得研究？
Excalidraw 用极简的单屏白板拿下了 **13.6 万 GitHub Stars**，它证明了“克制的产品减法 + 鲜明的情感化视觉风格 + 零门槛即开即用”能产生多大的产品穿透力。不仅本身是顶级开源产品，其 `@excalidraw/excalidraw` 组件包更是无数 AI 架构图、思维导图和在线协作应用的首选画布底座。

### 3.2 UI 有什么特点？
- **情感化手绘风格（Rough.js）**：略带随机抖动的线条与手写字体消除了传统流程图工具的冰冷工程压迫感，让草图自带亲和力与可读性。
- **渐进式显隐 UI**：画布未选中图形时极度干净；实测一选中矩形工具并绘制，左侧属性栏（描边、填充、手绘度、圆角、透明度、图层）才精准浮现，绝不常驻占屏。

### 3.3 最值得学习的交互是什么？
- **0 秒进入创作状态**：打开网页无需注册、无需新建文件弹窗，按 `R` 或点一下顶部工具栏直接就能在画布上拖出图形，浏览器 `localStorage` 自动持久化。
- **全键盘快捷键 + 深色画布自适应反色**：深色模式下会自动对浅色手绘笔触做对比度反转映射，确保团队中明/暗主题成员协作同一画布都清晰可读。

### 3.4 哪些功能适合使用 AI 辅助复刻？
- **Text-to-Diagram（自然语言/Mermaid 自动生图）**：用 LLM 将架构描述生成结构化 JSON 或 Mermaid，再通过 Excalidraw 转换器直接渲染成可继续拖拽编辑的手绘架构图。
- **轻量 Canvas 手绘图形子集**：AI 非常适合辅助编写 Rough.js 封装、矩形/箭头吸附连接、框选与 Undo/Redo 历史栈。

### 3.5 如果要复刻，应该从什么模块开始？
1. **第 1 步（场景数据结构 + Rough.js 渲染循环）**：定义 `Element[]`（id、type、x、y、w、h、seed、stroke），用 `requestAnimationFrame` + HTML5 Canvas 渲染。
2. **第 2 步（交互状态机）**：实现 `idle / drawing / dragging / resizing / panning` 五态指针状态机与视口缩放坐标换算。
3. **第 3 步（历史栈 + 悬浮工具栏）**：加入不可变快照 Undo/Redo、局部属性面板与 JSON/PNG/SVG 导出。

### 3.6 哪些设计或代码可以在遵守许可证的前提下复用？
- **MIT 许可证**：可直接通过 `npm install @excalidraw/excalidraw` 合法嵌入商业或个人 AI 产品中，也可自由复用其属性面板渐进显隐交互、手绘抖动参数设计与键盘快捷键方案。

### 3.7 原项目有没有可改进的产品体验？
- **多页管理与文档整合偏弱**：免费开源单画布模式面向单图创作，面对大型系统的多页架构图目录管理与版本对比不如专业文档工具直观。
- **移动端触控精细度**：在小屏触控设备上微调连线锚点与右侧属性栏略显局促，缺乏移动端专属精简工具条。

---

## 4. React Bits（#04 · 95/100 · ★52,339 · MIT）

- **GitHub**：https://github.com/DavidHDev/react-bits
- **Live Demo**：https://reactbits.dev/（实测免登录畅玩 217+ 动效组件与 Holo Mosaic WebGL 预设）

### 4.1 为什么值得研究？
如果说 `shadcn/ui` 解决了“好用且不丑”，那么 **React Bits** 解决了“让人一眼记住的创意动效与质感”。它汇聚了 **217+ 开源交互动效与 WebGL 背景组件**，并率先为 AI Coding 时代重构了组件文档形态——每个组件不仅可实时调参，还把全部参数同步到 URL 并提供 **`Copy for AI`** 一键导出。

### 4.2 UI 有什么特点？
- **黑曜石暗色创意实验室质感**：深炭黑界面配合极细边框，让高饱和的全息金属马赛克（Holo Mosaic）、文字分裂、流体光波等动效成为绝对视觉主角。
- **工具化的组件展示台**：顶部集成了 Preview/Code 切换、视口尺寸切换与 `Copy for AI`，下方紧跟 20+ 个分组清晰的实时参数滑块。

### 4.3 最值得学习的交互是什么？
- **参数滑块 ↔ WebGL 实时渲染 ↔ URL 查询串三向同步**：实测在 Holo Mosaic 页将预设从 `Chrome` 切换至 `Prism`，画面瞬间由冷银转为虹彩光波，同时 URL 自动变为 `?preset=prism&saturation=1&...`，任意调好的视觉效果复制链接即可分享复现。
- **面向 AI Agent 的组件交付（Copy for AI）**：把组件安装命令、Props 说明和当前调优后的参数值打包成一段 LLM 友好提示词，极大减少 Vibe Coding 反复沟通成本。

### 4.4 哪些功能适合使用 AI 辅助复刻？
- **定制专属视觉动效变体**：选中其任意文本动画或背景组件后，让 AI 结合自身品牌色系与动效时长改写 GSAP / Motion / GLSL 参数。
- **搭建个人/团队“动效调参画廊”**：用 AI 极快复刻其“左侧分类目录 + 实时舞台 + 动态 Props 滑块表 + URL 参数同步”四件套文档框架。

### 4.5 如果要复刻，应该从什么模块开始？
1. **第 1 步（组件 Schema 驱动的调参器）**：先写一个通用的 `ControlPanel`（输入 props schema 自动渲染滑块、取色器、预设下拉框，并同步 URL `searchParams`）。
2. **第 2 步（文本与微交互层）**：优先实现 5–8 个高频组件（`SplitText`、`BlurText`、`SpotlightCard`、`MagneticButton`）。
3. **第 3 步（WebGL 背景层）**：用原生 WebGL 或 OGL 封装 2–3 个低开销背景 Shader，并做好 `IntersectionObserver` 离屏暂停优化。

### 4.6 哪些设计或代码可以在遵守许可证的前提下复用？
- **MIT 许可证**：217+ 免费开源组件源码可直接通过 `npx shadcn@latest add @react-bits/...` 或源码拷贝合规复用（需区分官网付费的 React Bits Pro 扩展内容，仅复用开源仓库 MIT 部分）。

### 4.7 原项目有没有可改进的产品体验？
- **重动画页面性能负载高**：首页同时挂载较多实时动效与懒加载媒体（实测初次全量 `load` 较慢），在低配笔记本或核显设备上风扇转速易上升，可加强视口外自动降帧/暂停策略。
- **免费与 Pro 边界提示**：目录中部分效果与 React Bits Pro 推广弹窗略微打断开发者快速找组件的心流，筛选栏增加显眼的“仅看 MIT 开源组件”开关会更友好。

---

## 5. React Flow / xyflow（#06 · 95/100 · ★39,091 · MIT）

- **GitHub**：https://github.com/xyflow/xyflow
- **Live Demo**：https://reactflow.dev/（实测免登录在首屏节点画布切换 3D 几何体并拖拽节点连线）

### 5.1 为什么值得研究？
无论是 Dify、Langflow 还是各种 AI Agent 工作流编排器、提示词串联工具、多模态生成画布，背后几乎都绕不开 **React Flow (`@xyflow/react`)**。研究它不仅能掌握节点画布交互精髓，更相当于掌握了当前 AI 应用最主流的“可视化编排产品形态”的底层引擎。

### 5.2 UI 有什么特点？
- **干净的工程蓝图画布**：细密点阵背景 + 柔和渐变底色 + 圆角卡片节点 + 虚线动画贝塞尔边，让复杂图拓扑在视觉上依然清爽可读。
- **节点即微型应用（Node-as-App）**：官网首屏直接把颜色选择器、单选按钮（cube/pyramid）和缩放滑块做进输入节点里，通过连线实时驱动下游 3D 预览节点。

### 5.3 最值得学习的交互是什么？
- **响应式数据流画布**：实测点击 `shape type` 节点中的 `pyramid` 单选按钮，连线另一端的 `output` 节点瞬间把粉色 3D 立方体切换成金字塔；同时拖拽 `shape color` 节点，贝塞尔连接线零卡顿动态重算曲线。
- **高频画布操控手势**：双指/滚轮缩放、空格拖拽平移、框选多节点、小地图（Minimap）视口同步与一键 `fitView`。

### 5.4 哪些功能适合使用 AI 辅助复刻？
- **自然语言生成工作流节点图（Prompt-to-Graph）**：让 LLM 输出标准的 `{ nodes, edges }` JSON 结构，配合 `dagre` / `elkjs` 自动布局，一键把自然语言需求变成可拖拽的 AI 工作流画布。
- **自定义 AI 节点卡片库**：用 AI 批量生成 LLM 节点、条件分支节点、知识检索节点和流式输出预览节点的 UI 与校验逻辑。

### 5.5 如果要复刻，应该从什么模块开始？
1. **第 1 步（基础画布集成）**：直接安装 `@xyflow/react`，用 Zustand 维护 `nodes`、`edges` 和 `selectedNodeId`。
2. **第 2 步（自定义节点 + 拓扑执行器）**：封装 3 种基础节点（输入、AI 处理、输出），写一个轻量的拓扑排序执行引擎按边顺序流式传递结果。
3. **第 3 步（节点运行态视觉反馈）**：给正在执行的边加流动光点动画、给完成节点加绿色耗时徽章（可借鉴 Windmill 的单步高亮交互）。

### 5.6 哪些设计或代码可以在遵守许可证的前提下复用？
- **MIT 许可证**：`@xyflow/react` 与 `@xyflow/svelte` 核心库完全 MIT 开源，可直接用于任何开源或商业 AI 画布产品（注意保留右下角可选署名政策或遵守 Pro 示例的单独授权条款，不混用付费 Pro 模板代码）。

### 5.7 原项目有没有可改进的产品体验？
- **大规模节点（500+）DOM 渲染瓶颈**：因为自定义节点使用真实 HTML/React DOM，节点数极多且内部交互复杂时容易掉帧，实际项目中需配合虚拟化视口裁剪与 `React.memo` 深度优化。
- **移动端触摸连线偏难**：在平板或触屏上精准命中微小端口（Handle）拉出连线体验一般，可增加点击端口自动高亮可连接目标的辅助交互。

---

## 6. HyperFrames（#07 · 94/100 · ★87,115 · Apache-2.0）

- **GitHub**：https://github.com/heygen-com/hyperframes
- **Live Demo**：https://hyperframes.heygen.com/（实测免登录暂停案例墙、播放 Studio 时间轴视频灯箱并切换 Agent Skill 接入页）

### 6.1 为什么值得研究？
传统 AI 视频生成最大的死穴是“黑盒像素抽卡”——改一个字幕、调半秒节奏就得整段重新生成。HeyGen 开源的 **HyperFrames** 给出了一个极具启发性的新范式：**把视频编译成可精确编辑的 HTML + CSS + GSAP 帧动画工程，并开放为 Coding Agent Skill（`npx skills add heygen-com/hyperframes`）**，让开发者和 AI 用写前端的方式做出商业级产品发布片与动态图形视频！

### 6.2 UI 有什么特点？
- **视觉张力极强的动态棱镜美学**：暖白底色衬托 3D 三角棱镜虹彩视频矩阵与双排自动滚动的商业案例墙，兼具品牌视觉高级感与开源工具克制感。
- **设计工具 + 代码工作流双入口**：清晰区分了桌面 Studio App 与 Coding Agent（Claude Code / Codex / Cursor）两条上手路径。

### 6.3 最值得学习的交互是什么？
- **动效可控的媒体展示墙**：案例墙默认流畅滚动制造第一眼震撼，但贴心提供醒目的 `Pause animation` 按钮（实测可一键停驻），点击卡片弹出带完整时间轴与播放控件的高清灯箱。
- **“代码即时间轴”创作流**：通过命令行 `npx hyperframes init` 即可生成带本地实时预览的视频项目，配合 Agent 实现指哪改哪的精准视频迭代。

### 6.4 哪些功能适合使用 AI 辅助复刻？
- **HTML + GSAP 商业发布片模板生成器**：完全可以借助 AI 编写一套基于 GSAP Timeline 的 16:9 场景化 Web 动效舞台，实现分镜 JSON → HTML 动画预览。
- **时间轴播放头控制条**：用 AI 快速实现播放/暂停、进度拖动（直接映射 `gsap.globalTimeline.progress()`）、倍速与逐帧步进控制条。

### 6.5 如果要复刻，应该从什么模块开始？
1. **第 1 步（确定性帧时钟舞台）**：搭建固定 `1920×1080` 等比缩放容器，统一用单个主 GSAP `Timeline` 驱动全部文字、卡片与转场动效。
2. **第 2 步（可视化时间轴控制器）**：实现播放、拖动进度、分镜标记点（Label）跳转和属性实时微调面板。
3. **第 3 步（离线无头帧渲染导出）**：通过无头浏览器按固定 FPS（如 30/60fps）步进 `timeline.seek(t)` 截帧并交由 `ffmpeg` 合成 MP4。

### 6.6 哪些设计或代码可以在遵守许可证的前提下复用？
- **Apache-2.0 许可证**：允许商业与二次开发复用其开源 CLI、Agent Skill 规范及渲染框架架构（需保留 Apache-2.0 版权声明与 NOTICE 变更说明）。

### 6.7 原项目有没有可改进的产品体验？
- **`/examples` 案例页并发视频负载过大**：实测 `/examples` 同时自动播放多路高码率展示视频容易导致浏览器脚本主线程卡顿，建议默认显示静态首帧 poster，鼠标悬停或进入视口再按需播。
- **浏览器在线轻量沙盒缺失**：目前实际编辑必须装桌面端 Studio 或本地跑 CLI，若官网提供一个仅支持改文案/配色的轻量 Web 实时预览沙盒，转化体验会再上一层楼。

---

## 7. assistant-ui（#09 · 94/100 · ★13,345 · MIT）

- **GitHub**：https://github.com/assistant-ui/assistant-ui
- **Live Demo**：https://www.assistant-ui.com/（实测免登录触发真实流式 Generative UI 销售看板并实时切换标签页）

### 7.1 为什么值得研究？
很多团队做 AI 产品时，花大量时间从零手搓流式 Markdown、自动滚动锁定、消息分支编辑、工具调用折叠态和上下文 Token 计量，结果体验依然磕磕绊绊。**assistant-ui** 相当于 **AI 对话界面界的 Radix UI + shadcn/ui**：把复杂 AI 聊天与 **Generative UI（对话内嵌实时交互组件）** 拆解成无样式/可定制的 React 原语，周下载量已达 350 万级。

### 7.2 UI 有什么特点？
- **生产级极简 AI 工作台规范**：左侧可折叠多会话搜索栏、顶部全屏与演示开关、底部带实时上下文容量提示（实测展示 `23.9k / 1M`）的复合输入框，信息克制却专业感十足。
- **富组件无缝内嵌对话流**：AI 回复不再只是大段干巴巴文字，而是直接渲染带标签切换、KPI 卡片、柱状图与排行表的完整交互式仪表盘。

### 7.3 最值得学习的交互是什么？
- **真实流式 Generative UI 交互闭环**：本次实测最惊艳的瞬间之一——免登录点击首页提示芯片「Show a sales dashboard」，系统不仅流式吐出完整 Q3 咖啡烘焙销售仪表盘并自动给左侧会话命名为 `Coffee Roaster Sales Dashboard`，点击生成卡片里的 `Wholesale` 标签还能**实时切换图表与营收数据**（从 `$162,300` 切到 `$214,800`）！
- **多 Agent 运行时统一抽象**：同一套前端原语可无缝切换 Vercel AI SDK、LangGraph、LangChain 或自研后端协议。

### 7.4 哪些功能适合使用 AI 辅助复刻？
- **自定义 Tool UI 组件集**：结合 `assistant-ui` 的 `makeAssistantToolUI`，让 AI 批量编写天气卡片、股票走势图、SQL 查询表格、审批确认按钮（Human-in-the-loop）等对话内交互组件。
- **对话分支与引用体验**：利用 AI 辅助扩展消息级编辑重生成（Branching）与侧边 Artifact 预览抽屉。

### 7.5 如果要复刻，应该从什么模块开始？
1. **第 1 步（脚手架起步）**：直接运行 `npx assistant-ui@latest create` 跑通最小流式对话线程与侧边历史栏。
2. **第 2 步（注册首个 Generative UI Tool）**：定义 1 个结构化工具（例如销售/项目看板数据查询），绑定自定义 React 图表组件替代纯文本返回。
3. **第 3 步（打磨流式细节）**：加入智能自动滚底（用户上滑阅读时自动停止抢滚动条）、Token 进度条与建议追问芯片。

### 7.6 哪些设计或代码可以在遵守许可证的前提下复用？
- **MIT 许可证**：核心原语库（`<ThreadPrimitive>`、`<ComposerPrimitive>`、Tool UI 适配器）与默认样式模板完全 MIT 开源，可直接用于商业或自研 AI 产品。

### 7.7 原项目有没有可改进的产品体验？
- **文档原语抽象层略陡峭**：对刚接触 Radix 风格组合模式的新手而言，`<ThreadPrimitive.Viewport>` 等多层嵌套写法初期上手成本略高于开箱即用的单组件模板，增加更多“一键复制整页场景模板”会更友好。
- **匿名会话初始化偶发中止**：实测首次加载时 `/api/anonymous-session` 出现一次瞬态 aborted 后重试成功，可在前端做好静默重试与骨架屏衔接。

---

## 8. Onlook（#16 · 90/100 · ★27,443 · Apache-2.0）

- **GitHub**：https://github.com/onlook-dev/onlook
- **Live Demo**：https://www.onlook.com/（实测免登录拖拽平移首屏内嵌的 1512×982 多画板可视化 React 编辑器）

### 8.1 为什么值得研究？
Vibe Coding 时代最大的痛点不是“从 0 生成第一版”，而是**“把 80 分的 AI 生成界面精修到 98 分”**——用文字反复描述“把这个卡片左边距减 4px、标题稍微往上移一点”极其低效。**Onlook（设计师版 Cursor）**直接打通了 Figma 式可视化多画板操作与真实 React/Tailwind 源码 AST 修改，是整个 **AI × Design** 融合赛道最具战略想象力的开源项目之一。

### 8.2 UI 有什么特点？
- **黑曜石暗色工艺美学**：极简深黑界面衬托微弱绯红主光晕，专业感直逼高端设计软件。
- **Figma × Cursor 三栏融合架构**：左栏是页面与多端画板树（Pages / Designs），中间是带 `Design | Interact` 模式条的多视口无限画布，右栏是展示 `Read / Edited / Created` 文件操作记录的 AI Agent 面板。

### 8.3 最值得学习的交互是什么？
- **画布直连真实 DOM 源码**：用户像在 Figma 中一样拖拽画布（实测官网嵌入式 1512×982 画布支持真实平移拖拽）和点选元素，修改的不是静态设计稿而是真实运行的 Next.js / React / Tailwind 代码。
- **`Design | Interact` 双态即时切换**：在画布上既能锁定元素做间距/字体/配色编辑，又能切回 Interact 模式直接点击按钮测试交互逻辑。

### 8.4 哪些功能适合使用 AI 辅助复刻？
- **轻量版“点击页面元素 → AI 定向改 Tailwind 类名”插件**：用 AI 极易实现一个轻量开发期 Overlay（点击 DOM 读取组件文件路径/行号 + 当前 `className`，附带简短指令发给 LLM 精准局部替换）。
- **右侧可视化样式检查器**：用 AI 快速生成 Tailwind Spacing / Typography / Radius / Flex 可视化控件面板，双向同步类字符串。

### 8.5 如果要复刻，应该从什么模块开始？
1. **第 1 步（DOM ↔ 源码映射注入）**：编写轻量 Babel / SWC / Vite 插件，在开发构建时给 JSX 元素注入 `data-oid="file:line:col"` 源码位置标记。
2. **第 2 步（iframe 沙盒 + 选区 Overlay）**：在外部编辑器壳子里嵌入本地 dev server iframe，通过 `postMessage` 实现悬停高亮盒模型与点击回传 `data-oid`。
3. **第 3 步（样式双向同步 + AI 局部编辑）**：实现可视化 Tailwind 属性修改器回写 AST，并把选中节点的源码上下文直接喂给 AI Agent 做定向精修。

### 8.6 哪些设计或代码可以在遵守许可证的前提下复用？
- **Apache-2.0 许可证**：允许研究、二次开发与商业使用其开源核心架构（如 DOM 映射插件机制、三栏编辑器布局与画布缩放容器，需按 Apache-2.0 要求保留许可与变更声明）。

### 8.7 原项目有没有可改进的产品体验？
- **官网缺少可点击编辑的轻量沙盒**：目前官网嵌入式编辑器虽能拖拽画布，但顶部 `Interact`、项目选项卡与右侧输入框处于静态/禁用态，若允许访客在官网直接选中一个按钮改颜色并实时看到右侧 JSX Diff，产品“啊哈时刻”会强烈数倍。
- **第三方跟踪脚本拖慢首屏**：实测官网因外部广告像素与 GitHub API 请求导致 full load 超过 10s，精简营销脚本可显著改善第一印象。

---

## 9. ThreeUI（#21 · 89/100 · ★7,363 · MIT）

- **GitHub**：https://github.com/MengTo/threeui
- **Live Demo**：https://threeui.com/three-js/temple-night（实测免登录调参 Energy Orb Shader 同步 JSX，并漫游 Temple Night 3D 场景）

### 9.1 为什么值得研究？
过去 Three.js 创意编程与日常前端业务之间隔着厚厚的技术墙：要么源码零散难复用，要么缺乏面向现代 React + AI Coding 的封装。由知名设计教育者 Meng To 开源的 **ThreeUI** 将 **电影级程序化 Three.js 场景 + 实时 WebGL 调参 + React JSX 代码同步 + `Copy Prompt` / `Skill.md` / MCP** 融为一体，极大降低了高质感 3D 视觉进入现代 Web 产品的门槛。

### 9.2 UI 有什么特点？
- **极简暗黑工艺目录**：纯炭黑侧边栏配等宽字体、极细描边与高对比白底激活胶囊，让右侧 3D WebGL 舞台成为视觉绝对中心。
- **电影级程序化美学**：实测的 `Temple Night` 场景完全通过代码构建出京都暮色山寺、绯红圆月、鸟居、石阶暖光灯笼、微风摇曳草丛与飘落枫叶，叠加半色调与辉光后处理，审美水准极高。

### 9.3 最值得学习的交互是什么？
- **Shader 参数滑块实时反写 React JSX**：实测在 `Energy Orb` 页面将 `Orb hue` 从 `0` 拖至 `133`、`Glow` 从 `1.00` 调至 `1.74`，画面瞬间从紫罗兰球体变成炽烈琥珀等离子球，同时下方 `<GlobeCollection hue={133} glow={1.74} />` 代码片段实时同步更新！
- **内置性能观测与 AI 交付**：画布直接显示实时 FPS 与相机重置按钮，并提供 `Copy Prompt` 与 `Skill.md` 一键复制给 Coding Agent。

### 9.4 哪些功能适合使用 AI 辅助复刻？
- **程序化 Three.js 场景与 Shader 变体**：把 ThreeUI 的单个场景源码作为 Few-Shot 参考喂给 AI，快速衍生赛博霓虹城、极光雪山或悬浮科技球等品牌专属 Hero 3D 场景。
- **3D 调参台组件**：用 AI 轻松搭建左侧目录 + 右侧 R3F/Three Canvas + 实时 Props 滑块 + 动态代码生成器。

### 9.5 如果要复刻，应该从什么模块开始？
1. **第 1 步（可复用 WebGL Canvas 容器）**：先封装自带 `ResizeObserver`、DPR 限制（`Math.min(dpr, 2)`）、离屏暂停与 FPS 监控的 `<ThreeCanvas>` 组件。
2. **第 2 步（首个参数化 Shader 球体/背景）**：用 Uniform 暴露 `hue`、`glow`、`speed` 三个核心参数并接入 React Props。
3. **第 3 步（后处理管线与相机微视差）**：叠加轻量 Bloom / Halftone 后处理以及随鼠标坐标平滑缓动（`lerp`）的微视差相机。

### 9.6 哪些设计或代码可以在遵守许可证的前提下复用？
- **MIT 许可证**：`MengTo/threeui` 开源社区版中的全部免费组件源码、Shader 写法与 `@designcodeio/threeui` 包均可在遵守 MIT 声明的前提下自由复用（注意区分网站上标注为 ThreeUI Pro 的付费会员组件）。

### 9.7 原项目有没有可改进的产品体验？
- **个别重型 HTML iframe 预览失效**：实测 `hero/dark-souls-holo-card` 使用了高达 15MB 的沙盒 iframe（叠加 `x-frame-options: SAMEORIGIN`），在浏览器中呈现白屏，建议统一采用轻量化原生 React/WebGL 挂载模式。
- **GitHub API 限流导致 Star 显示为 0**：前端直接请求未认证 `api.github.com` 遇到 403 后侧边栏直接渲染为 `0`，应改为服务端缓存或构建期静态注入。

---

## 10. Morphic（#28 · 88/100 · ★9,341 · Apache-2.0）

- **GitHub**：https://github.com/miurla/morphic
- **Live Demo**：https://chat.morphic.sh/（实测免登录执行真实联网搜索并流式输出 13 条信源与关联追问）

### 10.1 为什么值得研究？
在所有开源 AI 搜索产品中，**Morphic** 是“**视觉克制度 × 流式 Generative UI 体验 × 复刻上手速度**”综合平衡最好的一座轻量宝藏。相比动辄几十个微服务容器的重型平台，Morphic 用极为清爽的 Next.js + Vercel AI SDK 代码库，就跑出了媲美商业级 AI 搜索引擎的完整产品体验，而且官网免登录即可真机实测全流程联网回答。

### 10.2 UI 有什么特点？
- **极度克制的极简搜索美学**：标志性双点眼图形配大面积呼吸留白、柔和圆角搜索框与五枚轻量意图胶囊（`Decide`、`Troubleshoot`、`How-to`、`Understand`、`Create`），毫无冗余噪音。
- **信息分层清晰的流式答案页**：顶部收拢展示“检索词 + 13 条信源网站 favicon 折叠栏”，正文使用高可读排版与内联来源角标，底部衔接 3 条可一键触发的 `Related` 追问建议。

### 10.3 最值得学习的交互是什么？
- **意图胶囊 → 示范问题展开 → 流式检索与引用的丝滑引导**：实测点击 `Understand` 胶囊立刻展开 4 条优质示范问题，点选「What causes the northern lights?」后无需登录直接流式渲染检索进度、13 条实时信源 favicon、带引用的结构化正文及关联追问，完美解决 AI 产品的“空白输入框冷启动难题”。
- **温和克制的分级登录引导**：免费开放 Quick mode 完整体验，仅当用户主动点击高阶 `Adaptive mode` 时弹出非侵入式说明弹窗。

### 10.4 哪些功能适合使用 AI 辅助复刻？
- **几乎整个前端与流式编排层都极适合 Vibe Coding 复刻**（复刻难度仅 `2/5`）：包括首页意图胶囊、流式状态机（Searching → Reading Sources → Synthesizing → Related）、信源卡片横向滚动条与内联引用角标悬停预览。
- **垂直领域专属 AI 搜索变体**：基于同一框架，只需替换检索源 API（例如接入 GitHub、ArXiv、设计灵感库或企业文档库），1–2 天即可用 AI 做出垂直领域 AI 搜索引擎。

### 10.5 如果要复刻，应该从什么模块开始？
1. **第 1 步（流式搜索 API 管道）**：使用 Next.js App Router + Vercel AI SDK `streamText` + 工具调用（接入 Tavily / Exa / SearXNG 检索工具）。
2. **第 2 步（结构化流式消息 UI）**：把一次回答拆为 4 个渐进状态块：`SearchSteps`、`SourceFaviconBar`、`CitedMarkdown`、`RelatedQuestions`。
3. **第 3 步（冷启动意图胶囊 + 本地历史）**：加入首页意图胶囊、一键复制/重试反馈栏与可选登录持久化。

### 10.6 哪些设计或代码可以在遵守许可证的前提下复用？
- **Apache-2.0 许可证**：可合法研究、修改与二次开发其 Next.js App Router 架构、Vercel AI SDK 流式工具调用封装、检索信源聚合组件及意图胶囊 UI 设计（按 Apache-2.0 保留许可证与变更说明）。

### 10.7 原项目有没有可改进的产品体验？
- **缺少内联引用悬停摘要卡**：点击引用标签可跳外链，但悬停时若能直接浮现对应网页的原句摘录与发布时间，事实核查体验会更加安心。
- **多源切换粒度不如 Scira**：相比榜单同赛道的 `Scira`（支持 19 种垂类信源自由勾选组合），Morphic 默认偏通用全网搜索，增加“学术 / 代码 / 设计 / 社区”信源开关将显著增强专业研究场景体验。

---

## 总结：给你的 AI × Design 复刻与二次开发路线建议

如果你计划用 **Vibe Coding / AI 辅助开发**快速做出既有惊艳视觉又有真实产品力的开源或商业应用，建议采用如下**三层黄金组合栈**：

1. **视觉与交互底座**：以 **`shadcn/ui`（MIT）** 奠定语义变量与无障碍组件规范，按需叠加 **`React Bits` / `Motion` / `Paper Shaders`（MIT / Apache-2.0）** 打造差异化动效与品牌记忆点。
2. **AI 交互核心层**：对话与流式卡片直接复用 **`assistant-ui`（MIT）**，节点编排画布直接复用 **`React Flow / xyflow`（MIT）**，轻量全栈 AI 搜索直接参考 **`Morphic`（Apache-2.0）**。
3. **差异化王牌创新**：若切入设计/创作工具赛道，重点深研 **`Onlook`**（DOM 双向编辑）、**`AFFiNE`**（文档+无限白板双模合一）、**`HyperFrames`**（代码化可编辑 AI 视频）与 **`ThreeUI`**（参数化 Three.js 场景 + AI Skill 交付）。
