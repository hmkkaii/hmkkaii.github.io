# GitHub Top 50 灵感库 V2：Top 10 重点项目源码分析与 AI 复刻实战报告

> **研究与源码核验日期**：2026-11-20  
> **核验方法**：通过真实 Git 仓库树（`git clone --depth=1 --filter=blob:none --no-checkout` + `git ls-tree`）与 `package.json` 逐项验证目录结构、核心组件与动效源码路径，**0 路径虚构**；同时结合真实 Chrome 浏览器录屏（24 个 H.264 MP4）核验动态交互表现。  
> **合规原则**：本报告所有 Antigravity 复刻 Prompt 均明确区分「学习式复刻」「基于许可证源码复用」「重新设计并二次创作」，不鼓励无视协议照搬原仓库全量代码。

---

## 总览表：Top 10 源码实测深研标杆

| 序号 | 项目名称 | 分类 | 核验分支 & Commit | 真实文件数 | 动态实录视频 | 开源协议 | 复刻难度 |
|---:|---|---|---|---:|---|---|---:|
| 1 | **React Bits** | UI/UX 与交互设计 | `main` @ `701a8ac` | 9,647 | ✅ `9.14s` (446.0 KB) | MIT | 2/5 |
| 2 | **Motion** | UI/UX 与交互设计 | `main` @ `cd009de` | 3,611 | ✅ `8.25s` (597.0 KB) | MIT | 2/5 |
| 3 | **WebGL Fluid Simulation** | 创意编程与 3D | `master` @ `a2d2929` | 14 | ✅ `8.94s` (629.7 KB) | MIT | 3/5 |
| 4 | **Paper Shaders** | 创意编程与 3D | `main` @ `e7003a2` | 357 | ✅ `7.32s` (530.8 KB) | Apache-2.0 | 2/5 |
| 5 | **AFFiNE** | 完整开源产品 | `canary` @ `dc2b221` | 10,283 | ⚠️ 回退实图（Recorded clip too …） | MIT | 5/5 |
| 6 | **assistant-ui** | UI/UX 与交互设计 | `main` @ `ca7c132` | 8,719 | ✅ `8.41s` (251.5 KB) | MIT | 2/5 |
| 7 | **React Flow / xyflow** | UI/UX 与交互设计 | `main` @ `29ab9e0` | 1,020 | ✅ `8.58s` (332.0 KB) | MIT | 2/5 |
| 8 | **shadcn/ui** | UI/UX 与交互设计 | `main` @ `f50887a` | 6,411 | ✅ `7.82s` (525.0 KB) | MIT | 1/5 |
| 9 | **Magic UI** | UI/UX 与交互设计 | `main` @ `b0b2e49` | 977 | ✅ `7.02s` (166.6 KB) | MIT | 1/5 |
| 10 | **Onlook** | Vibe Coding / AI Coding | `main` @ `721de14` | 2,830 | 🖼 实测高清截图 | Apache-2.0 | 4/5 |

> 注：除上述 Top 10 之外，本地灵感库 V2 还额外完成了 **Excalidraw**、**Morphic**、**metal-fx** 3 个项目的真实 Git 源码树核验（总计 13 个源码核验标杆），并在其余 37 个项目中提供完整的视觉拆解、3 个可复刻效果与一键 Prompt 生成器。

---

## 1. React Bits（总榜 #01 · ★52,339 · MIT）

- **GitHub 仓库**：https://github.com/DavidHDev/react-bits（已核验分支 `main`，提交 `701a8ac`，共 9,647 文件）
- **官方 Live Demo**：https://reactbits.dev/
- **多维可体验状态**：`online_free` · `local_deploy`（验证日期：2026-11-20）
- **真实录屏状态**：✅ 已录制 `dashboard/previews/react_bits.mp4`（9.14s / 446.0 KB：Holo Mosaic 实时 WebGL 全息波纹光标视差交互与参数区域滚动演示）

### A. 视觉与交互拆解
- **UI 布局结构**：深邃黑曜石画布为底，左侧为可折叠分类侧边栏，主舞台为大尺寸 16:9 实时可调参组件画框，下方无缝衔接参数控件与四变体代码面板（JS/TS × CSS/Tailwind）。
- **色彩与视觉风格**：纯黑近黑底色（#060010 级）叠加高饱和紫蓝/青紫全息光晕，把全部视觉重心留给舞台内的创意组件本身。
- **字体与层级**：几何无衬线大标题（紧凑负字距）+ 等宽代码与数值滑块标注，数字参数使用等宽对齐避免拖动抖动。
- **核心组件**：组件展示舞台（Stage）、实时参数控制面板（Controls + 预设）、四变体代码切换器、Copy for AI 按钮与 Registry CLI 命令条。
- **交互动效**：集 WebGL 全息光标视差、流体拖拽拖尾、物理弹簧 Dock、逐字符拆解文字动效于一体，所有参数改动即时 60fps 反馈。
- **响应式设计**：桌面端左侧导航 + 中央宽屏预览 + 下方调参区；移动端收起侧栏为抽屉，舞台自动缩放保持交互可用。

### B. 真实源码分析（全部路径均经 Git `ls-tree` 核验）
- **技术栈**：React / TypeScript / Tailwind CSS / GSAP / WebGL / GLSL / Framer Motion / Motion / Three.js
- **动效与图形框架**：GSAP (@gsap/react) + Motion + React Three Fiber / Three.js + WebGL GLSL
- **实测主要依赖**：`@gsap/react, @react-three/fiber, @react-three/drei, @react-three/postprocessing, @use-gesture/react, @tailwindcss/vite, clsx`
- **本地运行命令**：`npx shadcn@latest add @react-bits/SplitText-TS-TW  # 或克隆仓库本地启动文档站`

```text
DavidHDev/react-bits/
├── src/
│   ├── content/
│   │   ├── Backgrounds/HoloMosaic/HoloMosaic.jsx   # WebGL 全息马赛克着色器背景
│   │   ├── Animations/SplashCursor/SplashCursor.jsx # 流体光标交互特效
│   │   ├── TextAnimations/SplitText/SplitText.jsx   # 逐字拆分进场动效
│   │   └── Components/Dock/Dock.jsx                 # macOS 弹性放大 Dock
│   ├── tailwind/                                    # 同步维护 Tailwind 变体
│   ├── demo/Backgrounds/HoloMosaicDemo.jsx          # 实时调参交互演示壳
│   └── components/code/CliInstallation.jsx          # CLI & Copy for AI 工具栏
├── public/r/                                        # shadcn Registry JSON 产物
└── scripts/generateLlmsText.js                      # 自动生成 llms.txt 供 AI 检索
```

**已核验关键组件与动效源码文件**：
- [`src/content/Backgrounds/HoloMosaic/HoloMosaic.jsx`](https://github.com/DavidHDev/react-bits/blob/main/src/content/Backgrounds/HoloMosaic/HoloMosaic.jsx) — Holo Mosaic 全息网格背景核心实现（含实时交互着色与参数响应）
- [`src/demo/Backgrounds/HoloMosaicDemo.jsx`](https://github.com/DavidHDev/react-bits/blob/main/src/demo/Backgrounds/HoloMosaicDemo.jsx) — 实时参数面板、预设切换与 URL Query 双向同步演示壳
- [`src/components/code/CliInstallation.jsx`](https://github.com/DavidHDev/react-bits/blob/main/src/components/code/CliInstallation.jsx) — 多包管理器 CLI 安装切换与组件代码一键分发视图
- [`scripts/generateLlmsText.js`](https://github.com/DavidHDev/react-bits/blob/main/scripts/generateLlmsText.js) — 面向 AI Coding 工具自动生成组件清单与说明文本脚本
- [`src/content/Animations/SplashCursor/SplashCursor.jsx`](https://github.com/DavidHDev/react-bits/blob/main/src/content/Animations/SplashCursor/SplashCursor.jsx) — WebGL 流体追踪光标动效组件
- [`src/content/TextAnimations/SplitText/SplitText.jsx`](https://github.com/DavidHDev/react-bits/blob/main/src/content/TextAnimations/SplitText/SplitText.jsx) — GSAP / 物理缓动逐字符拆分文字动效
- [`src/content/Components/Dock/Dock.jsx`](https://github.com/DavidHDev/react-bits/blob/main/src/content/Components/Dock/Dock.jsx) — 距离感知弹簧放大 Dock 导航组件
- [`src/content/Backgrounds/Aurora/Aurora.jsx`](https://github.com/DavidHDev/react-bits/blob/main/src/content/Backgrounds/Aurora/Aurora.jsx) — 极光渐变流动着色器背景

### C. 最值得学习的 3 个可复刻功能

#### 1.1 Holo Mosaic 实时 WebGL 全息波纹背景（复刻难度：3/5）
- **效果描述**：随鼠标坐标与预设参数实时扭曲色散的全息像素网格背景，支持一键切换多组视觉预设并同步 URL 参数。
- **真实 Demo 参考**：https://reactbits.dev/backgrounds/holo-mosaic
- **对应源码位置**：[`src/content/Backgrounds/HoloMosaic/HoloMosaic.jsx`](https://github.com/DavidHDev/react-bits/blob/main/src/content/Backgrounds/HoloMosaic/HoloMosaic.jsx)
- **实现原理**：通过 WebGL Fragment Shader 采样屏幕 UV 与鼠标 uniform 向量，叠加色相偏移（chromatic dispersion）与网格采样量化，并在 requestAnimationFrame 中平滑插值阻尼。
- **技术依赖**：WebGL / OGL 或 Three.js + 自定义 Fragment Shader
- **可能遇到的问题**：高 DPR 屏幕（Retina 3x）全屏着色器易导致 GPU 过热，建议限制 devicePixelRatio <= 2 并在页面不可见时暂停 rAF。

#### 1.2 SplashCursor 鼠标流体拖尾交互层（复刻难度：4/5）
- **效果描述**：鼠标划过页面即在透明覆盖层激起柔和液态彩色流纹，不阻塞底层按钮点击。
- **真实 Demo 参考**：https://reactbits.dev/animations/splash-cursor
- **对应源码位置**：[`src/content/Animations/SplashCursor/SplashCursor.jsx`](https://github.com/DavidHDev/react-bits/blob/main/src/content/Animations/SplashCursor/SplashCursor.jsx)
- **实现原理**：采用固定全屏 pointer-events: none 的 WebGL Canvas 运行轻量化 Navier-Stokes 速度场与染料平流着色器，监听全局 pointermove 注入冲量。
- **技术依赖**：原生 WebGL2 / WebGL1（支持半浮点纹理降级）
- **可能遇到的问题**：部分移动浏览器不支持 EXT_color_buffer_float，需要提前检测扩展并回退到普通纹理或降级关闭。

#### 1.3 「调参即分享」URL 同步演示舞台 + Copy for AI（复刻难度：2/5）
- **效果描述**：任意调整组件滑块与预设，URL 查询串自动更新；同时提供面向 AI 编程助手的一键完整上下文复制。
- **真实 Demo 参考**：https://reactbits.dev/backgrounds/holo-mosaic
- **对应源码位置**：[`src/demo/Backgrounds/HoloMosaicDemo.jsx`](https://github.com/DavidHDev/react-bits/blob/main/src/demo/Backgrounds/HoloMosaicDemo.jsx)
- **实现原理**：将 Demo 状态序列化至 URLSearchParams（防抖 replaceState），再结合组件代码模板与 props Schema 拼接 Markdown 文本供剪贴板复制。
- **技术依赖**：React Hooks + URLSearchParams + Clipboard API
- **可能遇到的问题**：频繁滑动滑块直接调用 history.replaceState 会触发浏览器限流警告，必须做 150ms–300ms 防抖。

### D. 可直接复制的 Antigravity 复刻 Prompt（默认：学习式复刻）

> 可直接在灵感库详情页切换 **「🎓 学习式复刻 / ⚖️ 基于许可证源码复用 / 🎨 重新设计并二次创作」** 三种模式与目标技术栈动态生成。

```markdown
# Antigravity 复刻任务：React Bits — Holo Mosaic 实时 WebGL 全息波纹背景（学习式复刻）

## 1. 参考项目与原始链接
- 项目名称：React Bits（UI/UX 与交互设计）
- GitHub：https://github.com/DavidHDev/react-bits
- Live Demo：https://reactbits.dev/
- 复刻模式：学习式复刻（请先吸收视觉与实现原理，独立编写原创代码，严禁直接复制原仓库全部代码；如需合规复用局部模块请切换为「基于许可证源码复用」模式并保留版权声明；如需商业差异化请采用「重新设计并二次创作」模式）。

## 2. 需要复刻的具体视觉和交互效果
- 核心目标：Holo Mosaic 实时 WebGL 全息波纹背景 — 随鼠标坐标与预设参数实时扭曲色散的全息像素网格背景，支持一键切换多组视觉预设并同步 URL 参数。
- 实现原理参考：通过 WebGL Fragment Shader 采样屏幕 UV 与鼠标 uniform 向量，叠加色相偏移（chromatic dispersion）与网格采样量化，并在 requestAnimationFrame 中平滑插值阻尼。
- 真实源码参考路径：src/content/Backgrounds/HoloMosaic/HoloMosaic.jsx (https://github.com/DavidHDev/react-bits/blob/main/src/content/Backgrounds/HoloMosaic/HoloMosaic.jsx)

## 3. 目标技术栈
- 推荐栈：Next.js 15 / React + TypeScript + Tailwind CSS（核心依赖：WebGL / OGL 或 Three.js + 自定义 Fragment Shader）

## 4. 视觉还原要求
- 布局：深邃黑曜石画布为底，左侧为可折叠分类侧边栏，主舞台为大尺寸 16:9 实时可调参组件画框，下方无缝衔接参数控件与四变体代码面板（JS/TS × CSS/Tailwind）。
- 色彩：纯黑近黑底色（#060010 级）叠加高饱和紫蓝/青紫全息光晕，把全部视觉重心留给舞台内的创意组件本身。
- 动效：集 WebGL 全息光标视差、流体拖拽拖尾、物理弹簧 Dock、逐字符拆解文字动效于一体，所有参数改动即时 60fps 反馈。

## 5. 功能实现要求
- 保持高内聚组件边界，支持 prefers-reduced-motion 降级与性能保护。
- 重点规避已知坑点：高 DPR 屏幕（Retina 3x）全屏着色器易导致 GPU 过热，建议限制 devicePixelRatio <= 2 并在页面不可见时暂停 rAF。

## 6. 响应式适配要求
- 桌面端左侧导航 + 中央宽屏预览 + 下方调参区；移动端收起侧栏为抽屉，舞台自动缩放保持交互可用。

## 7. 开发步骤
1. 建立 Design Tokens 与基础布局骨架；
2. 实现核心视觉样式与静态组件态；
3. 接入动效/着色器/交互状态机并调优参数；
4. 补齐移动端触控交互、加载/失败兜底态并完成桌面与移动端浏览器验收。

## 8. 验收标准
- 桌面端（1440×900）与移动端（390×844）零横向溢出、核心动效流畅、控制台 0 报错。

## 9. 开源许可证与使用限制
- 原项目许可证：MIT。本次为学习式复刻，请独立编写实现并避免直接使用原项目品牌商标或受版权保护素材。
```

---

## 2. Motion（总榜 #06 · ★35,378 · MIT）

- **GitHub 仓库**：https://github.com/motiondivision/motion（已核验分支 `main`，提交 `cd009de`，共 3,611 文件）
- **官方 Live Demo**：https://motion.dev/
- **多维可体验状态**：`online_free` · `official_video` · `local_deploy`（验证日期：2026-11-20）
- **真实录屏状态**：✅ 已录制 `dashboard/previews/motion.mp4`（8.25s / 597.0 KB：Motion 官网金色 3D 粒子球与物理弹簧动画实验室流畅滚动实录）

### A. 视觉与交互拆解
- **UI 布局结构**：官网采用高对比深色舞台 + 亮黄色强调色（#fff312），首屏 3D 金色粒子球配合可交互物理滑块卡片，下方分区呈现 Layout / Scroll / Gesture 实操沙盒。
- **色彩与视觉风格**：纯黑底色 + 炭灰卡片容器 + 极高识别度电光黄主点缀色，呈现强科技感与精准工程调性。
- **字体与层级**：粗重几何展示字体作为大标语，配合等宽数值读数与交互式代码预览块。
- **核心组件**：交互式弹簧曲线调试器、可拖拽手势卡片、共享 layoutId 选项卡切换器与滚动视差画廊。
- **交互动效**：全部动画具备「可中途打断 + 速度继承（velocity preservation）」特性，并自动把 transform/opacity 下沉至浏览器合成线程（WAAPI）。
- **响应式设计**：桌面端多栏演示网格，移动端自动折叠为纵向全宽卡片并兼容原生触控拖拽手势。

### B. 真实源码分析（全部路径均经 Git `ls-tree` 核验）
- **技术栈**：React / TypeScript / Vue / Web Animations API / GSAP
- **动效与图形框架**：Motion (motion / motion-dom / framer-motion) + WAAPI 硬件加速混合引擎
- **实测主要依赖**：`motion, motion-dom, motion-utils, framer-motion, react, three`
- **本地运行命令**：`npm install motion  # React/JS 通用`

```text
motiondivision/motion/
├── packages/
│   ├── motion/                                         # 统一对外包（JS + React 入口）
│   ├── motion-dom/
│   │   └── src/animation/
│   │       ├── generators/spring.ts                    # 真实物理弹簧积分求解器
│   │       └── waapi/accelerate.ts                     # Web Animations API 硬件加速桥接
│   ├── framer-motion/
│   │   └── src/
│   │       ├── motion/index.tsx                        # <motion.div> 核心代理组件
│   │       ├── components/AnimatePresence/index.tsx    # 卸载离场动画调度器
│   │       ├── projection/use-instant-layout-transition.ts # FLIP 布局投影引擎
│   │       └── value/use-scroll.ts                     # 滚动驱动时间线 Hook
│   └── motion-utils/                                   # 零依赖数学与缓动工具
└── dev/                                                # HTML / React / Next / Remix 沙盒
```

**已核验关键组件与动效源码文件**：
- [`packages/framer-motion/src/motion/index.tsx`](https://github.com/motiondivision/motion/blob/main/packages/framer-motion/src/motion/index.tsx) — React 侧 <motion.*> 动态组件入口与特性装载
- [`packages/framer-motion/src/components/AnimatePresence/index.tsx`](https://github.com/motiondivision/motion/blob/main/packages/framer-motion/src/components/AnimatePresence/index.tsx) — 组件卸载生命周期拦截与离场动画编排
- [`packages/framer-motion/src/value/use-scroll.ts`](https://github.com/motiondivision/motion/blob/main/packages/framer-motion/src/value/use-scroll.ts) — 基于 ScrollTimeline / 监听器的滚动进度绑定 Hook
- [`packages/framer-motion/src/projection/use-instant-layout-transition.ts`](https://github.com/motiondivision/motion/blob/main/packages/framer-motion/src/projection/use-instant-layout-transition.ts) — 共享元素 / 布局变化自动 FLIP 投影控制
- [`packages/motion-dom/src/animation/generators/spring.ts`](https://github.com/motiondivision/motion/blob/main/packages/motion-dom/src/animation/generators/spring.ts) — 物理弹簧（stiffness/damping/mass/bounce）求解器
- [`packages/motion-dom/src/value/spring-value.ts`](https://github.com/motiondivision/motion/blob/main/packages/motion-dom/src/value/spring-value.ts) — 响应式弹簧数值流管理
- [`packages/motion-dom/src/animation/waapi/accelerate.ts`](https://github.com/motiondivision/motion/blob/main/packages/motion-dom/src/animation/waapi/accelerate.ts) — WAAPI 合成线程硬件加速判定与派发

### C. 最值得学习的 3 个可复刻功能

#### 2.1 可中途打断的物理弹簧（Spring）微交互（复刻难度：2/5）
- **效果描述**：鼠标快速移入移出或连续点击切换状态时，元素平滑继承当前瞬时速度反向回弹，彻底消除生硬跳变。
- **真实 Demo 参考**：https://motion.dev/
- **对应源码位置**：[`packages/motion-dom/src/animation/generators/spring.ts`](https://github.com/motiondivision/motion/blob/main/packages/motion-dom/src/animation/generators/spring.ts)
- **实现原理**：以二阶微分方程（弹簧刚度 stiffness、阻尼 damping、质量 mass）结合当前 velocity 计算下一帧位置与速度，直到位移与速度均低于静止阈值。
- **技术依赖**：motion (npm i motion) 或自写 60 行 RK4 / 解析弹簧积分函数
- **可能遇到的问题**：过低 damping 会导致持续振荡耗电；务必设置合理的 restDelta / restSpeed 终止条件。

#### 2.2 共享元素 layoutId 丝滑变形（FLIP 布局投影）（复刻难度：3/5）
- **效果描述**：选项卡高亮底色条、网格卡片展开为详情页时，位置与尺寸在跨 DOM 层级间自动丝滑形变过渡。
- **真实 Demo 参考**：https://motion.dev/
- **对应源码位置**：[`packages/framer-motion/src/projection/use-instant-layout-transition.ts`](https://github.com/motiondivision/motion/blob/main/packages/framer-motion/src/projection/use-instant-layout-transition.ts)
- **实现原理**：在 React DOM 提交前后分别测量元素 bounding box（First / Last），反向施加 transform scale/translate（Invert），再动画归零至自然态（Play）并对子元素做逆缩放防变形。
- **技术依赖**：motion/react (<LayoutGroup> + layoutId) 或原生 View Transitions API
- **可能遇到的问题**：圆角（border-radius）和子文字在非等比缩放时易拉伸，需使用 borderRadius 独立投影校正或 View Transitions。

#### 2.3 滚动进度驱动时间线（Scroll-Linked Animation）（复刻难度：2/5）
- **效果描述**：将页面或容器滚动百分比直接映射为元素位移、缩放、透明度与视差层次，丝滑无卡顿。
- **真实 Demo 参考**：https://motion.dev/
- **对应源码位置**：[`packages/framer-motion/src/value/use-scroll.ts`](https://github.com/motiondivision/motion/blob/main/packages/framer-motion/src/value/use-scroll.ts)
- **实现原理**：优先利用浏览器原生 ScrollTimeline 跑在合成线程，不支持时降级为 passive scroll 监听写入 MotionValue，绕过 React 重渲染。
- **技术依赖**：motion/react (useScroll + useTransform) 或 CSS animation-timeline: scroll()
- **可能遇到的问题**：切勿把 scrollY 存入 React useState，否则每次滚动触发全树重渲染导致严重掉帧。

### D. 可直接复制的 Antigravity 复刻 Prompt（默认：学习式复刻）

> 可直接在灵感库详情页切换 **「🎓 学习式复刻 / ⚖️ 基于许可证源码复用 / 🎨 重新设计并二次创作」** 三种模式与目标技术栈动态生成。

```markdown
# Antigravity 复刻任务：Motion — 可中途打断的物理弹簧（Spring）微交互（学习式复刻）

## 1. 参考项目与原始链接
- 项目名称：Motion（UI/UX 与交互设计）
- GitHub：https://github.com/motiondivision/motion
- Live Demo：https://motion.dev/
- 复刻模式：学习式复刻（请先吸收视觉与实现原理，独立编写原创代码，严禁直接复制原仓库全部代码；如需合规复用局部模块请切换为「基于许可证源码复用」模式并保留版权声明；如需商业差异化请采用「重新设计并二次创作」模式）。

## 2. 需要复刻的具体视觉和交互效果
- 核心目标：可中途打断的物理弹簧（Spring）微交互 — 鼠标快速移入移出或连续点击切换状态时，元素平滑继承当前瞬时速度反向回弹，彻底消除生硬跳变。
- 实现原理参考：以二阶微分方程（弹簧刚度 stiffness、阻尼 damping、质量 mass）结合当前 velocity 计算下一帧位置与速度，直到位移与速度均低于静止阈值。
- 真实源码参考路径：packages/motion-dom/src/animation/generators/spring.ts (https://github.com/motiondivision/motion/blob/main/packages/motion-dom/src/animation/generators/spring.ts)

## 3. 目标技术栈
- 推荐栈：Next.js 15 / React + TypeScript + Tailwind CSS（核心依赖：motion (npm i motion) 或自写 60 行 RK4 / 解析弹簧积分函数）

## 4. 视觉还原要求
- 布局：官网采用高对比深色舞台 + 亮黄色强调色（#fff312），首屏 3D 金色粒子球配合可交互物理滑块卡片，下方分区呈现 Layout / Scroll / Gesture 实操沙盒。
- 色彩：纯黑底色 + 炭灰卡片容器 + 极高识别度电光黄主点缀色，呈现强科技感与精准工程调性。
- 动效：全部动画具备「可中途打断 + 速度继承（velocity preservation）」特性，并自动把 transform/opacity 下沉至浏览器合成线程（WAAPI）。

## 5. 功能实现要求
- 保持高内聚组件边界，支持 prefers-reduced-motion 降级与性能保护。
- 重点规避已知坑点：过低 damping 会导致持续振荡耗电；务必设置合理的 restDelta / restSpeed 终止条件。

## 6. 响应式适配要求
- 桌面端多栏演示网格，移动端自动折叠为纵向全宽卡片并兼容原生触控拖拽手势。

## 7. 开发步骤
1. 建立 Design Tokens 与基础布局骨架；
2. 实现核心视觉样式与静态组件态；
3. 接入动效/着色器/交互状态机并调优参数；
4. 补齐移动端触控交互、加载/失败兜底态并完成桌面与移动端浏览器验收。

## 8. 验收标准
- 桌面端（1440×900）与移动端（390×844）零横向溢出、核心动效流畅、控制台 0 报错。

## 9. 开源许可证与使用限制
- 原项目许可证：MIT。本次为学习式复刻，请独立编写实现并避免直接使用原项目品牌商标或受版权保护素材。
```

---

## 3. WebGL Fluid Simulation（总榜 #21 · ★16,868 · MIT）

- **GitHub 仓库**：https://github.com/PavelDoGreat/WebGL-Fluid-Simulation（已核验分支 `master`，提交 `a2d2929`，共 14 文件）
- **官方 Live Demo**：https://paveldogreat.github.io/WebGL-Fluid-Simulation/
- **多维可体验状态**：`online_free` · `local_deploy`（验证日期：2026-11-20）
- **真实录屏状态**：✅ 已录制 `dashboard/previews/webgl_fluid.mp4`（8.94s / 629.7 KB：全屏 WebGL 流体多轨迹拖拽搅动与随机喷射（Random splats）实时渲染）

### A. 视觉与交互拆解
- **UI 布局结构**：100vw × 100vh 零干扰全屏黑底沉浸式画布，仅在右上角折叠一枚半透明 dat.GUI 控制抽屉。
- **色彩与视觉风格**：纯黑背景衬托高动态范围（HDR）霓虹流体染料，通过 Bloom 辉光与 Sunrays 体积光散射呈现丝绸般的发光质感。
- **字体与层级**：全画布无主文案干扰，仅 dat.GUI 面板采用紧凑等宽控制标签。
- **核心组件**：全屏交互 Canvas、多指/鼠标速度采样器、悬浮参数折叠面板（支持快捷键 Space 随机喷射与 P 暂停）。
- **交互动效**：真实流体涡旋卷曲（Vorticity Confinement）与自然粘滞耗散，手指/光标拖拽产生实时彩色丝带涡流。
- **响应式设计**：同时绑定 mouse 与多点 touch 事件，并动态按设备能力自适应降低模拟网格分辨率保障移动端帧率。

### B. 真实源码分析（全部路径均经 Git `ls-tree` 核验）
- **技术栈**：JavaScript / WebGL / GLSL / HTML5 Canvas / dat.GUI
- **动效与图形框架**：零依赖原生 WebGL2/WebGL1 + Navier-Stokes GLSL Ping-Pong FBO 着色器管线
- **实测主要依赖**：`无 npm 运行时依赖（纯原生 script.js + dat.gui.min.js）`
- **本地运行命令**：`git clone https://github.com/PavelDoGreat/WebGL-Fluid-Simulation.git && cd WebGL-Fluid-Simulation && python3 -m http.server 8000`

```text
PavelDoGreat/WebGL-Fluid-Simulation/
├── index.html          # 全屏 Canvas 容器与移动端 viewport / PWA 声明
├── script.js           # 完整 WebGL 流体物理求解器、GLSL 着色器与交互引擎（单文件核心）
└── dat.gui.min.js      # 右上角悬浮物理参数实时调节控件
```

**已核验关键组件与动效源码文件**：
- [`index.html`](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation/blob/master/index.html) — 极简全屏画布宿主、meta 视口锁定与脚本加载入口
- [`script.js`](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation/blob/master/script.js) — 全部流体物理步进（旋度、压力泊松迭代、平流、Bloom/Sunrays 后处理）与指针交互
- [`dat.gui.min.js`](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation/blob/master/dat.gui.min.js) — 轻量级实时调参面板（模拟分辨率、密度耗散、涡度、Bloom 强度与 Random Splats）
- [`script.js`](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation/blob/master/script.js) — 内联全部 Vertex/Fragment GLSL：advectionShader、curlShader、vorticityShader、pressureShader、bloomPrefilterShader、sunraysShader

### C. 最值得学习的 3 个可复刻功能

#### 3.1 Ping-Pong 双缓冲 FBO 流体求解管线（复刻难度：5/5）
- **效果描述**：在 GPU 上实时求解不可压缩欧拉流体方程，实现丝滑 60fps 彩色染料流动与涡旋。
- **真实 Demo 参考**：https://paveldogreat.github.io/WebGL-Fluid-Simulation/
- **对应源码位置**：[`script.js`](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation/blob/master/script.js)
- **实现原理**：维护速度场/压力场/染料场三组 Double FBO（read/write 交替翻转），每帧依次执行 Curl → Vorticity → Divergence → 20 次 Jacobi Pressure 迭代 → Gradient Subtract → Advection。
- **技术依赖**：原生 WebGL2 (OES_texture_half_float / EXT_color_buffer_float)
- **可能遇到的问题**：浮点纹理格式在 Safari / 移动端兼容性差异极大，必须像原项目一样编写 getSupportedFormat() 自动回退 RGBA16F → RGBA。

#### 3.2 多级下采样 Bloom 辉光后处理（复刻难度：3/5）
- **效果描述**：为高亮度流体染料边缘叠加柔和电影级发光晕染，极大提升暗黑背景下的视觉高级感。
- **真实 Demo 参考**：https://paveldogreat.github.io/WebGL-Fluid-Simulation/
- **对应源码位置**：[`script.js`](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation/blob/master/script.js)
- **实现原理**：先用 Prefilter 提取超过阈值的亮部，逐级缩小 4–8 层金字塔纹理做盒式模糊，再逐级线性叠加回主渲染缓冲。
- **技术依赖**：WebGL Framebuffer + 3 个轻量后处理 Fragment Shader
- **可能遇到的问题**：Bloom 迭代层数过多或阈值过低会导致画面过曝发白，建议将 threshold 设为 0.6–0.8 并暴露 softKnee 参数。

#### 3.3 随机色彩喷射（Random Splats）与指针冲量映射（复刻难度：2/5）
- **效果描述**：点击或按空格自动触发多点彩色喷射，用于 Hero 背景自动巡演或等待空态吸睛动效。
- **真实 Demo 参考**：https://paveldogreat.github.io/WebGL-Fluid-Simulation/
- **对应源码位置**：[`script.js`](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation/blob/master/script.js)
- **实现原理**：将指针前后帧坐标差 (dx, dy) 乘以 SPLAT_FORCE 作为高斯核半径内的速度与 HSV 转 RGB 染料注入纹理。
- **技术依赖**：Canvas Pointer Events + 简单 HSV→RGB 色彩生成
- **可能遇到的问题**：高刷屏（120Hz）与 60Hz 屏幕的帧间隔不同，必须用 clamped dt（<= 0.0166s）归一化位移速度避免物理爆炸。

### D. 可直接复制的 Antigravity 复刻 Prompt（默认：学习式复刻）

> 可直接在灵感库详情页切换 **「🎓 学习式复刻 / ⚖️ 基于许可证源码复用 / 🎨 重新设计并二次创作」** 三种模式与目标技术栈动态生成。

```markdown
# Antigravity 复刻任务：WebGL Fluid Simulation — Ping-Pong 双缓冲 FBO 流体求解管线（学习式复刻）

## 1. 参考项目与原始链接
- 项目名称：WebGL Fluid Simulation（创意编程与 3D）
- GitHub：https://github.com/PavelDoGreat/WebGL-Fluid-Simulation
- Live Demo：https://paveldogreat.github.io/WebGL-Fluid-Simulation/
- 复刻模式：学习式复刻（请先吸收视觉与实现原理，独立编写原创代码，严禁直接复制原仓库全部代码；如需合规复用局部模块请切换为「基于许可证源码复用」模式并保留版权声明；如需商业差异化请采用「重新设计并二次创作」模式）。

## 2. 需要复刻的具体视觉和交互效果
- 核心目标：Ping-Pong 双缓冲 FBO 流体求解管线 — 在 GPU 上实时求解不可压缩欧拉流体方程，实现丝滑 60fps 彩色染料流动与涡旋。
- 实现原理参考：维护速度场/压力场/染料场三组 Double FBO（read/write 交替翻转），每帧依次执行 Curl → Vorticity → Divergence → 20 次 Jacobi Pressure 迭代 → Gradient Subtract → Advection。
- 真实源码参考路径：script.js (https://github.com/PavelDoGreat/WebGL-Fluid-Simulation/blob/master/script.js)

## 3. 目标技术栈
- 推荐栈：Next.js 15 / React + TypeScript + Tailwind CSS（核心依赖：原生 WebGL2 (OES_texture_half_float / EXT_color_buffer_float)）

## 4. 视觉还原要求
- 布局：100vw × 100vh 零干扰全屏黑底沉浸式画布，仅在右上角折叠一枚半透明 dat.GUI 控制抽屉。
- 色彩：纯黑背景衬托高动态范围（HDR）霓虹流体染料，通过 Bloom 辉光与 Sunrays 体积光散射呈现丝绸般的发光质感。
- 动效：真实流体涡旋卷曲（Vorticity Confinement）与自然粘滞耗散，手指/光标拖拽产生实时彩色丝带涡流。

## 5. 功能实现要求
- 保持高内聚组件边界，支持 prefers-reduced-motion 降级与性能保护。
- 重点规避已知坑点：浮点纹理格式在 Safari / 移动端兼容性差异极大，必须像原项目一样编写 getSupportedFormat() 自动回退 RGBA16F → RGBA。

## 6. 响应式适配要求
- 同时绑定 mouse 与多点 touch 事件，并动态按设备能力自适应降低模拟网格分辨率保障移动端帧率。

## 7. 开发步骤
1. 建立 Design Tokens 与基础布局骨架；
2. 实现核心视觉样式与静态组件态；
3. 接入动效/着色器/交互状态机并调优参数；
4. 补齐移动端触控交互、加载/失败兜底态并完成桌面与移动端浏览器验收。

## 8. 验收标准
- 桌面端（1440×900）与移动端（390×844）零横向溢出、核心动效流畅、控制台 0 报错。

## 9. 开源许可证与使用限制
- 原项目许可证：MIT。本次为学习式复刻，请独立编写实现并避免直接使用原项目品牌商标或受版权保护素材。
```

---

## 4. Paper Shaders（总榜 #13 · ★3,989 · Apache-2.0）

- **GitHub 仓库**：https://github.com/paper-design/shaders（已核验分支 `main`，提交 `e7003a2`，共 357 文件）
- **官方 Live Demo**：https://shaders.paper.design/mesh-gradient
- **多维可体验状态**：`online_free` · `local_deploy`（验证日期：2026-11-20）
- **真实录屏状态**：✅ 已录制 `dashboard/previews/paper_shaders.mp4`（7.32s / 530.8 KB：Paper MeshGradient 实时 WebGL 着色器连续切换 Purple / Beach / Ink 预设动态）

### A. 视觉与交互拆解
- **UI 布局结构**：全屏沉浸式着色器画布作为主舞台，左侧浮动精简着色器目录与预设切换，右侧浮动 Leva/Base UI 参数滑块面板。
- **色彩与视觉风格**：由用户色板动态主导（Purple / Beach / Ink 等多色域有机融合），Chrome UI 采用极低存在感的半透明磨砂胶囊控件。
- **字体与层级**：简洁现代无衬线标题配紧凑等宽参数名与 Hex 色彩值，保证调参效率与视觉克制。
- **核心组件**：ShaderMount 画布引擎、Preset 预设条、实时色板拾取器、Scale/Speed/Distortion 滑块与代码导出框。
- **交互动效**：丝滑有机渐变变形、低频呼吸感流动，切换预设时色彩与畸变平滑过渡无闪烁。
- **响应式设计**：全视口响应式自适应长宽比（aspect-ratio uniform 自动更新），避免移动端拉伸变形。

### B. 真实源码分析（全部路径均经 Git `ls-tree` 核验）
- **技术栈**：React / TypeScript / WebGL / GLSL / Canvas
- **动效与图形框架**：零依赖 @paper-design/shaders WebGL2 引擎 + React 薄封装 (@paper-design/shaders-react)
- **实测主要依赖**：`@paper-design/shaders, @paper-design/shaders-react, culori, leva, next, react`
- **本地运行命令**：`npm install @paper-design/shaders-react  # 或克隆完整仓库 npm install && npm run dev`

```text
paper-design/shaders/
├── packages/
│   ├── shaders/src/
│   │   ├── shader-mount.ts                # 零依赖 WebGL2 上下文挂载、ResizeObserver 与帧循环管理
│   │   └── shaders/
│   │       ├── mesh-gradient.ts           # MeshGradient 流动网格渐变 GLSL 与参数契约
│   │       ├── dot-orbit.ts               # DotOrbit 粒子轨道着色器
│   │       └── god-rays.ts                # GodRays 体积光束着色器
│   └── shaders-react/src/
│       ├── shader-mount.tsx               # React 组件封装与属性热更新桥接
│       └── shaders/mesh-gradient.tsx      # 声明式 <MeshGradient /> 组件
└── docs/                                  # Next.js 交互式着色器调参实验室
```

**已核验关键组件与动效源码文件**：
- [`packages/shaders/src/shader-mount.ts`](https://github.com/paper-design/shaders/blob/main/packages/shaders/src/shader-mount.ts) — 框架无关 WebGL2 Canvas 挂载器、Uniform 差分更新与视口可见性暂停
- [`packages/shaders-react/src/shader-mount.tsx`](https://github.com/paper-design/shaders/blob/main/packages/shaders-react/src/shader-mount.tsx) — React 侧薄包装组件，负责 props 变更同步到 GPU Uniforms 而不重建上下文
- [`packages/shaders-react/src/shaders/mesh-gradient.tsx`](https://github.com/paper-design/shaders/blob/main/packages/shaders-react/src/shaders/mesh-gradient.tsx) — <MeshGradient colors={...} distortion={...} /> 类型安全组件入口
- [`packages/shaders/src/shaders/mesh-gradient.ts`](https://github.com/paper-design/shaders/blob/main/packages/shaders/src/shaders/mesh-gradient.ts) — 平滑多色域噪声畸变网格渐变 Fragment Shader
- [`packages/shaders/src/shaders/dot-orbit.ts`](https://github.com/paper-design/shaders/blob/main/packages/shaders/src/shaders/dot-orbit.ts) — 几何点阵轨道呼吸动效着色器
- [`packages/shaders/src/shaders/god-rays.ts`](https://github.com/paper-design/shaders/blob/main/packages/shaders/src/shaders/god-rays.ts) — 柔光射线散射着色器

### C. 最值得学习的 3 个可复刻功能

#### 4.1 框架无关的 WebGL2 ShaderMount 挂载引擎（复刻难度：3/5）
- **效果描述**：将纯 WebGL 初始化、ResizeObserver、IntersectionObserver 离屏自动休眠与 React 渲染解耦，零重编译热更新参数。
- **真实 Demo 参考**：https://shaders.paper.design/mesh-gradient
- **对应源码位置**：[`packages/shaders/src/shader-mount.ts`](https://github.com/paper-design/shaders/blob/main/packages/shaders/src/shader-mount.ts)
- **实现原理**：核心类封装 WebGL2 Program 编译、Uniform 缓存映射与 IntersectionObserver，React 层仅通过 useEffect 调用 setUniforms()，彻底避免每次 props 变更销毁重建 WebGL Context。
- **技术依赖**：原生 WebGL2 + TypeScript（零第三方 3D 库依赖）
- **可能遇到的问题**：浏览器单页 WebGL 上下文数量上限约 8–16 个；列表页多卡片同时渲染时必须限制活跃实例或离开视口释放上下文。

#### 4.2 有机多色 MeshGradient（网格流动渐变）着色器（复刻难度：3/5）
- **效果描述**：传入任意 2–10 个品牌色值，即可在 GPU 上生成如苹果/Stripe 级别的高级液态渐变背景。
- **真实 Demo 参考**：https://shaders.paper.design/mesh-gradient
- **对应源码位置**：[`packages/shaders/src/shaders/mesh-gradient.ts`](https://github.com/paper-design/shaders/blob/main/packages/shaders/src/shaders/mesh-gradient.ts)
- **实现原理**：在片元着色器中以时间与 Simplex/Value Noise 扭曲多个控制点坐标，再通过反距离加权混合多组 RGBA 颜色并叠加细微胶片颗粒（grain）消除色带（banding）。
- **技术依赖**：@paper-design/shaders-react 或自定义 GLSL Fragment Shader
- **可能遇到的问题**：8-bit 显示器下平滑暗色渐变容易出现明显色阶断层，加入微弱随机抖动噪点（dithering）可彻底消除。

#### 4.3 无刷新实时 Preset 预设切换与参数调音台（复刻难度：2/5）
- **效果描述**：一键切换多组设计预设（Purple/Beach/Ink），实时联动调色盘、速度、扭曲度与代码片段复制。
- **真实 Demo 参考**：https://shaders.paper.design/mesh-gradient
- **对应源码位置**：[`packages/shaders-react/src/shaders/mesh-gradient.tsx`](https://github.com/paper-design/shaders/blob/main/packages/shaders-react/src/shaders/mesh-gradient.tsx)
- **实现原理**：声明严格类型化的 Shader Preset 配置对象，点击预设直接批量下发 Uniform 数组并动态拼装 JSX 代码预览字符串。
- **技术依赖**：React + TypeScript + 任意轻量控件库（如 Leva 或原生 range input）
- **可能遇到的问题**：颜色字符串（Hex/HSL/OKLCH）转着色器 vec4(0..1) 时注意统一线性/sRGB 空间转换以免色偏。

### D. 可直接复制的 Antigravity 复刻 Prompt（默认：学习式复刻）

> 可直接在灵感库详情页切换 **「🎓 学习式复刻 / ⚖️ 基于许可证源码复用 / 🎨 重新设计并二次创作」** 三种模式与目标技术栈动态生成。

```markdown
# Antigravity 复刻任务：Paper Shaders — 框架无关的 WebGL2 ShaderMount 挂载引擎（学习式复刻）

## 1. 参考项目与原始链接
- 项目名称：Paper Shaders（创意编程与 3D）
- GitHub：https://github.com/paper-design/shaders
- Live Demo：https://shaders.paper.design/mesh-gradient
- 复刻模式：学习式复刻（请先吸收视觉与实现原理，独立编写原创代码，严禁直接复制原仓库全部代码；如需合规复用局部模块请切换为「基于许可证源码复用」模式并保留版权声明；如需商业差异化请采用「重新设计并二次创作」模式）。

## 2. 需要复刻的具体视觉和交互效果
- 核心目标：框架无关的 WebGL2 ShaderMount 挂载引擎 — 将纯 WebGL 初始化、ResizeObserver、IntersectionObserver 离屏自动休眠与 React 渲染解耦，零重编译热更新参数。
- 实现原理参考：核心类封装 WebGL2 Program 编译、Uniform 缓存映射与 IntersectionObserver，React 层仅通过 useEffect 调用 setUniforms()，彻底避免每次 props 变更销毁重建 WebGL Context。
- 真实源码参考路径：packages/shaders/src/shader-mount.ts (https://github.com/paper-design/shaders/blob/main/packages/shaders/src/shader-mount.ts)

## 3. 目标技术栈
- 推荐栈：Next.js 15 / React + TypeScript + Tailwind CSS（核心依赖：原生 WebGL2 + TypeScript（零第三方 3D 库依赖））

## 4. 视觉还原要求
- 布局：全屏沉浸式着色器画布作为主舞台，左侧浮动精简着色器目录与预设切换，右侧浮动 Leva/Base UI 参数滑块面板。
- 色彩：由用户色板动态主导（Purple / Beach / Ink 等多色域有机融合），Chrome UI 采用极低存在感的半透明磨砂胶囊控件。
- 动效：丝滑有机渐变变形、低频呼吸感流动，切换预设时色彩与畸变平滑过渡无闪烁。

## 5. 功能实现要求
- 保持高内聚组件边界，支持 prefers-reduced-motion 降级与性能保护。
- 重点规避已知坑点：浏览器单页 WebGL 上下文数量上限约 8–16 个；列表页多卡片同时渲染时必须限制活跃实例或离开视口释放上下文。

## 6. 响应式适配要求
- 全视口响应式自适应长宽比（aspect-ratio uniform 自动更新），避免移动端拉伸变形。

## 7. 开发步骤
1. 建立 Design Tokens 与基础布局骨架；
2. 实现核心视觉样式与静态组件态；
3. 接入动效/着色器/交互状态机并调优参数；
4. 补齐移动端触控交互、加载/失败兜底态并完成桌面与移动端浏览器验收。

## 8. 验收标准
- 桌面端（1440×900）与移动端（390×844）零横向溢出、核心动效流畅、控制台 0 报错。

## 9. 开源许可证与使用限制
- 原项目许可证：Apache-2.0。本次为学习式复刻，请独立编写实现并避免直接使用原项目品牌商标或受版权保护素材。
```

---

## 5. AFFiNE（总榜 #02 · ★75,272 · MIT）

- **GitHub 仓库**：https://github.com/toeverything/AFFiNE（已核验分支 `canary`，提交 `dc2b221`，共 10,283 文件）
- **官方 Live Demo**：https://app.affine.pro/
- **多维可体验状态**：`online_free` · `local_deploy`（验证日期：2026-11-20）
- **真实录屏状态**：⚠️ 无头录制未水合回退至真实截图：Recorded clip too small (2.6 KB) — SPA/Canvas did not finish hydrating in headless mode

### A. 视觉与交互拆解
- **UI 布局结构**：左侧可收起知识库导航树 + 顶部极简模式切换胶囊（Page ↔ Edgeless）+ 中央超大沉浸编辑区；白板模式下底部悬浮工具坞。
- **色彩与视觉风格**：高阅读舒适度中性白/柔和暗黑双模体系，辅以淡蓝聚焦轮廓与柔和马卡龙便签/思维导图节点色。
- **字体与层级**：文档模式下采用类 Notion 的舒适行高（1.6–1.7）与清晰标题阶梯，工具栏采用紧凑 12px 图标配文字。
- **核心组件**：Page/Edgeless 双模切换开关、块级斜杠命令菜单（/）、无限点阵画布、底部居中白板工具坞与双向链接卡片。
- **交互动效**：同一份块内容在文档态与画布便签态间无缝切换，缩放平移具备惯性阻尼与辅助对齐磁吸线。
- **响应式设计**：桌面端完整双模工作台；窄屏自动折叠左侧栏为抽屉，白板工具坞自适应横向滚动。

### B. 真实源码分析（全部路径均经 Git `ls-tree` 核验）
- **技术栈**：TypeScript / React / Vite / Rust / Electron / BlockSuite / Electron / Tauri
- **动效与图形框架**：BlockSuite 自研 Canvas/Lit 混合双模块引擎 + Vanilla Extract + CSS Transitions
- **实测主要依赖**：`@rspack/core, @swc/core, @vanilla-extract/webpack-plugin, yjs (CRDT), lit, react`
- **本地运行命令**：`git clone https://github.com/toeverything/AFFiNE.git && cd AFFiNE && yarn install && yarn dev`

```text
toeverything/AFFiNE/
├── blocksuite/
│   ├── affine/blocks/root/src/
│   │   ├── page/page-root-block.ts         # 结构化线性文档（Page）根块渲染器
│   │   └── edgeless/edgeless-root-block.ts # 无限白板（Edgeless）视口与画布根块引擎
│   └── framework/store/src/                # 本地优先 CRDT 块数据存储抽象
├── packages/frontend/core/src/
│   ├── blocksuite/editors/
│   │   ├── page-editor.ts                  # 文档视图宿主包装器
│   │   └── edgeless-editor.ts              # 无界白板宿主包装器
│   └── modules/doc/entities/doc.ts         # 单文档双模状态与生命周期管理
└── tools/cli/                              # Monorepo 构建与 Rspack 开发脚手架
```

**已核验关键组件与动效源码文件**：
- [`blocksuite/affine/blocks/root/src/page/page-root-block.ts`](https://github.com/toeverything/AFFiNE/blob/canary/blocksuite/affine/blocks/root/src/page/page-root-block.ts) — 线性富文本 Page 模式根节点与块编排实现
- [`blocksuite/affine/blocks/root/src/edgeless/edgeless-root-block.ts`](https://github.com/toeverything/AFFiNE/blob/canary/blocksuite/affine/blocks/root/src/edgeless/edgeless-root-block.ts) — Edgeless 无限点阵白板根引擎、手势与图元编排
- [`packages/frontend/core/src/blocksuite/editors/page-editor.ts`](https://github.com/toeverything/AFFiNE/blob/canary/packages/frontend/core/src/blocksuite/editors/page-editor.ts) — 前端应用层 PageEditor 挂载包装
- [`packages/frontend/core/src/blocksuite/editors/edgeless-editor.ts`](https://github.com/toeverything/AFFiNE/blob/canary/packages/frontend/core/src/blocksuite/editors/edgeless-editor.ts) — 前端应用层 EdgelessEditor 挂载包装
- [`packages/frontend/core/src/modules/doc/entities/doc.ts`](https://github.com/toeverything/AFFiNE/blob/canary/packages/frontend/core/src/modules/doc/entities/doc.ts) — 文档实体状态机（统一驱动 Page 与 Edgeless 切换）
- [`blocksuite/affine/blocks/root/src/edgeless/edgeless-root-block.ts`](https://github.com/toeverything/AFFiNE/blob/canary/blocksuite/affine/blocks/root/src/edgeless/edgeless-root-block.ts) — 白板视口平滑缩放、框选、对齐吸附与悬浮工具栏过渡逻辑

### C. 最值得学习的 3 个可复刻功能

#### 5.1 同一数据源的 Page（文档）↔ Edgeless（无限白板）双模切换（复刻难度：5/5）
- **效果描述**：一份数据模型既能按线性富文本阅读编辑，一键切换后立即化为可自由缩放摆放的画布节点与思维导图。
- **真实 Demo 参考**：https://app.affine.pro/
- **对应源码位置**：[`packages/frontend/core/src/blocksuite/editors/edgeless-editor.ts`](https://github.com/toeverything/AFFiNE/blob/canary/packages/frontend/core/src/blocksuite/editors/edgeless-editor.ts)
- **实现原理**：将数据存储（Block JSON / CRDT 树）与视图渲染彻底解耦：每个内容块同时携带富文本内容与可选画布坐标 xywh，切换模式仅替换顶层视图组件而不复制数据。
- **技术依赖**：React / Lit + 统一 Block Store（轻量复刻可用 Zustand + Tiptap + React Flow）
- **可能遇到的问题**：全量复刻 BlockSuite 工程量极高；学习或 MVP 复刻应采用「共享 JSON Block 数组 + 两套轻量渲染器」的简化架构。

#### 5.2 底部居中悬浮白板工具坞（Floating Toolbar）（复刻难度：2/5）
- **效果描述**：把选择、手抓、便签、形状、连线、画笔、思维导图收纳于底部极低干扰的玻璃拟态悬浮胶囊，点击工具向上弹出二级调色/线宽子菜单。
- **真实 Demo 参考**：https://app.affine.pro/
- **对应源码位置**：[`blocksuite/affine/blocks/root/src/edgeless/edgeless-root-block.ts`](https://github.com/toeverything/AFFiNE/blob/canary/blocksuite/affine/blocks/root/src/edgeless/edgeless-root-block.ts)
- **实现原理**：基于当前 activeTool 状态机驱动工具坞高亮与弹出子菜单定位，同时支持 V/H/S/P/C 等单键快捷键无缝切工具。
- **技术依赖**：React + CSS Backdrop Filter + 键盘快捷键监听器
- **可能遇到的问题**：在文本块输入过程中必须屏蔽单字母快捷键，避免打字时误切白板工具。

#### 5.3 免登录本地优先（Local-First）沙盒工作区（复刻难度：3/5）
- **效果描述**：首次打开即自动创建含演示内容的浏览器本地工作区（IndexedDB），让访客零门槛直接体验全部核心交互。
- **真实 Demo 参考**：https://app.affine.pro/
- **对应源码位置**：[`packages/frontend/core/src/modules/doc/entities/doc.ts`](https://github.com/toeverything/AFFiNE/blob/canary/packages/frontend/core/src/modules/doc/entities/doc.ts)
- **实现原理**：抽象本地持久化 Adapter（IndexedDB / localStorage），首次进入写入预置模板数据并标注 guest workspace，后续登录时再触发增量合并同步。
- **技术依赖**：IndexedDB (idb / localForage) + 状态序列化层
- **可能遇到的问题**：无头浏览器或隐私模式下 IndexedDB 初始化可能延迟或受限，需要提供内存态兜底与清晰的加载骨架屏。

### D. 可直接复制的 Antigravity 复刻 Prompt（默认：学习式复刻）

> 可直接在灵感库详情页切换 **「🎓 学习式复刻 / ⚖️ 基于许可证源码复用 / 🎨 重新设计并二次创作」** 三种模式与目标技术栈动态生成。

```markdown
# Antigravity 复刻任务：AFFiNE — 同一数据源的 Page（文档）↔ Edgeless（无限白板）双模切换（学习式复刻）

## 1. 参考项目与原始链接
- 项目名称：AFFiNE（完整开源产品）
- GitHub：https://github.com/toeverything/AFFiNE
- Live Demo：https://app.affine.pro/
- 复刻模式：学习式复刻（请先吸收视觉与实现原理，独立编写原创代码，严禁直接复制原仓库全部代码；如需合规复用局部模块请切换为「基于许可证源码复用」模式并保留版权声明；如需商业差异化请采用「重新设计并二次创作」模式）。

## 2. 需要复刻的具体视觉和交互效果
- 核心目标：同一数据源的 Page（文档）↔ Edgeless（无限白板）双模切换 — 一份数据模型既能按线性富文本阅读编辑，一键切换后立即化为可自由缩放摆放的画布节点与思维导图。
- 实现原理参考：将数据存储（Block JSON / CRDT 树）与视图渲染彻底解耦：每个内容块同时携带富文本内容与可选画布坐标 xywh，切换模式仅替换顶层视图组件而不复制数据。
- 真实源码参考路径：packages/frontend/core/src/blocksuite/editors/edgeless-editor.ts (https://github.com/toeverything/AFFiNE/blob/canary/packages/frontend/core/src/blocksuite/editors/edgeless-editor.ts)

## 3. 目标技术栈
- 推荐栈：Next.js 15 / React + TypeScript + Tailwind CSS（核心依赖：React / Lit + 统一 Block Store（轻量复刻可用 Zustand + Tiptap + React Flow））

## 4. 视觉还原要求
- 布局：左侧可收起知识库导航树 + 顶部极简模式切换胶囊（Page ↔ Edgeless）+ 中央超大沉浸编辑区；白板模式下底部悬浮工具坞。
- 色彩：高阅读舒适度中性白/柔和暗黑双模体系，辅以淡蓝聚焦轮廓与柔和马卡龙便签/思维导图节点色。
- 动效：同一份块内容在文档态与画布便签态间无缝切换，缩放平移具备惯性阻尼与辅助对齐磁吸线。

## 5. 功能实现要求
- 保持高内聚组件边界，支持 prefers-reduced-motion 降级与性能保护。
- 重点规避已知坑点：全量复刻 BlockSuite 工程量极高；学习或 MVP 复刻应采用「共享 JSON Block 数组 + 两套轻量渲染器」的简化架构。

## 6. 响应式适配要求
- 桌面端完整双模工作台；窄屏自动折叠左侧栏为抽屉，白板工具坞自适应横向滚动。

## 7. 开发步骤
1. 建立 Design Tokens 与基础布局骨架；
2. 实现核心视觉样式与静态组件态；
3. 接入动效/着色器/交互状态机并调优参数；
4. 补齐移动端触控交互、加载/失败兜底态并完成桌面与移动端浏览器验收。

## 8. 验收标准
- 桌面端（1440×900）与移动端（390×844）零横向溢出、核心动效流畅、控制台 0 报错。

## 9. 开源许可证与使用限制
- 原项目许可证：MIT。本次为学习式复刻，请独立编写实现并避免直接使用原项目品牌商标或受版权保护素材。
```

---

## 6. assistant-ui（总榜 #03 · ★13,345 · MIT）

- **GitHub 仓库**：https://github.com/assistant-ui/assistant-ui（已核验分支 `main`，提交 `ca7c132`，共 8,719 文件）
- **官方 Live Demo**：https://www.assistant-ui.com/
- **多维可体验状态**：`online_free` · `official_video` · `local_deploy`（验证日期：2026-11-20）
- **真实录屏状态**：✅ 已录制 `dashboard/previews/assistant_ui.mp4`（8.41s / 251.5 KB：assistant-ui 嵌入式 AI 对话流式生成交互式销售仪表盘与数据切换实录）

### A. 视觉与交互拆解
- **UI 布局结构**：参考 ChatGPT / Claude / Linear 的克制居中单栏对话流（max-width ~768px），底部吸附胶囊式多模态输入栏，官网首页直接嵌入带真实交互图表生成的 Generative UI 沙盒。
- **色彩与视觉风格**：高对比极简中性色（明/暗双主题无缝适配），工具调用卡片与 Generative UI 图表通过细边框卡片自然嵌入消息流。
- **字体与层级**：对话正文优化长文可读性（清晰 Markdown 标题、代码块语法高亮与表格），交互按钮采用紧凑 13px 字号。
- **核心组件**：ThreadViewport 消息流、Composer 多模态输入胶囊、AttachmentDropzone 拖拽区、Tool UI 动态组件渲染槽与分支切换条。
- **交互动效**：流式打字机平滑吐字、AI 工具执行中骨架态→真实交互式图表无缝过渡、用户向上翻看历史时智能暂停自动滚底。
- **响应式设计**：移动端自动撑满屏宽、底部输入栏适配安全区域（safe-area-inset），附件预览缩略图横向紧凑排布。

### B. 真实源码分析（全部路径均经 Git `ls-tree` 核验）
- **技术栈**：React / TypeScript / Tailwind CSS / shadcn/ui / Vercel AI SDK / LangChain / LangGraph
- **动效与图形框架**：Headless React Primitives（仿 Radix 组合模式）+ Tailwind CSS + 自动滚动锚定引擎
- **实测主要依赖**：`@assistant-ui/react, @assistant-ui/react-ai-sdk, ai (Vercel AI SDK), react`
- **本地运行命令**：`npx assistant-ui@latest create  # 或 npx assistant-ui@latest init`

```text
assistant-ui/assistant-ui/
├── packages/
│   ├── react/src/
│   │   ├── primitives/
│   │   │   ├── thread/ThreadViewport.tsx                 # 对话流视口容器
│   │   │   ├── thread/useThreadViewportAutoScroll.ts     # 智能跟滚（用户上滑自动暂停）
│   │   │   ├── composer/ComposerInput.tsx                # 多行自适应输入框与快捷键提交
│   │   │   ├── composer/ComposerAttachmentDropzone.tsx   # 附件拖拽上传区
│   │   │   └── message/MessageAttachments.tsx            # 消息多媒体附件原语
│   │   └── legacy-runtime/AssistantRuntimeProvider.tsx   # 统一运行时状态注入上下文
│   └── react-ai-sdk/src/index.ts                         # Vercel AI SDK 无缝适配器
└── apps/docs/                                            # 官网与内置 Generative UI 沙盒
```

**已核验关键组件与动效源码文件**：
- [`packages/react/src/primitives/thread/ThreadViewport.tsx`](https://github.com/assistant-ui/assistant-ui/blob/main/packages/react/src/primitives/thread/ThreadViewport.tsx) — 消息流视口原语与底部锚定滚动容器
- [`packages/react/src/primitives/thread/useThreadViewportAutoScroll.ts`](https://github.com/assistant-ui/assistant-ui/blob/main/packages/react/src/primitives/thread/useThreadViewportAutoScroll.ts) — 流式输出智能自动滚动 Hook（检测用户手动回看即停止抢滚）
- [`packages/react/src/primitives/composer/ComposerInput.tsx`](https://github.com/assistant-ui/assistant-ui/blob/main/packages/react/src/primitives/composer/ComposerInput.tsx) — AI 对话输入框（自动增高、IME 兼容 Enter/Shift+Enter、运行时聚焦）
- [`packages/react/src/legacy-runtime/AssistantRuntimeProvider.tsx`](https://github.com/assistant-ui/assistant-ui/blob/main/packages/react/src/legacy-runtime/AssistantRuntimeProvider.tsx) — 解耦 UI 与后端模型的统一 Runtime Provider 架构
- [`packages/react-ai-sdk/src/index.ts`](https://github.com/assistant-ui/assistant-ui/blob/main/packages/react-ai-sdk/src/index.ts) — 对接 Vercel AI SDK 流式工具调用与多模态消息适配器
- [`packages/react/src/primitives/thread/useThreadViewportAutoScroll.ts`](https://github.com/assistant-ui/assistant-ui/blob/main/packages/react/src/primitives/thread/useThreadViewportAutoScroll.ts) — 流式吐字平滑跟滚与「回到底部」悬浮按钮显隐联动

### C. 最值得学习的 3 个可复刻功能

#### 6.1 流式对话智能跟滚（Auto-Scroll with User Override）（复刻难度：2/5）
- **效果描述**：AI 流式输出时自动平滑滚至底部；一旦用户向上滚动查看历史，立刻释放滚动控制权并浮现「回到底部」按钮。
- **真实 Demo 参考**：https://www.assistant-ui.com/
- **对应源码位置**：[`packages/react/src/primitives/thread/useThreadViewportAutoScroll.ts`](https://github.com/assistant-ui/assistant-ui/blob/main/packages/react/src/primitives/thread/useThreadViewportAutoScroll.ts)
- **实现原理**：通过 ResizeObserver 监听消息容器高度增长，结合 scrollTop/scrollHeight 阈值维护 isAtBottom ref；仅在用户处于底部时跟随滚动，避免与用户滚轮打架。
- **技术依赖**：React + ResizeObserver
- **可能遇到的问题**：直接监听 scroll 事件区分「代码触发滚动」与「用户手动滚动」极易误判，应结合 wheel/touchmove 或位置容差判定。

#### 6.2 Generative UI（AI 流式调用渲染交互式业务组件）（复刻难度：3/5）
- **效果描述**：大模型触发工具调用时，在聊天消息流内直接渲染可点击、可切换数据的真实销售图表与仪表盘，而非冰冷 JSON。
- **真实 Demo 参考**：https://www.assistant-ui.com/
- **对应源码位置**：[`packages/react-ai-sdk/src/index.ts`](https://github.com/assistant-ui/assistant-ui/blob/main/packages/react-ai-sdk/src/index.ts)
- **实现原理**：建立 toolName → React Component 注册表；当消息流解析到 tool-call / tool-result 分片时，分别渲染加载骨架态与带 props 的真实交互组件。
- **技术依赖**：Vercel AI SDK (ai + @ai-sdk/react) 或自定义 SSE JSON Chunk 解析器
- **可能遇到的问题**：流式半成品 JSON 参数未闭合时直接渲染图表会报错，必须用 Zod 安全校验或仅在参数就绪/容错解析后挂载组件。

#### 6.3 可组合 Headless 对话原语（Radix 风格 Composer + Thread）（复刻难度：3/5）
- **效果描述**：把消息流、输入框、附件区、重新生成/编辑分支拆分为零样式强约束的可组合原子组件，换肤零阻力。
- **真实 Demo 参考**：https://www.assistant-ui.com/
- **对应源码位置**：[`packages/react/src/primitives/composer/ComposerInput.tsx`](https://github.com/assistant-ui/assistant-ui/blob/main/packages/react/src/primitives/composer/ComposerInput.tsx)
- **实现原理**：通过 Context 向下分发运行时状态与指令（send/cancel/edit），每个子原语仅绑定无障碍属性、快捷键（注意中文输入法 isComposing 判断）与事件钩子。
- **技术依赖**：React Context + TypeScript
- **可能遇到的问题**：中文/日文输入法按下 Enter 确认候选词时也会触发 keydown Enter，必须检查 e.nativeEvent.isComposing === false 再提交！

### D. 可直接复制的 Antigravity 复刻 Prompt（默认：学习式复刻）

> 可直接在灵感库详情页切换 **「🎓 学习式复刻 / ⚖️ 基于许可证源码复用 / 🎨 重新设计并二次创作」** 三种模式与目标技术栈动态生成。

```markdown
# Antigravity 复刻任务：assistant-ui — 流式对话智能跟滚（Auto-Scroll with User Override）（学习式复刻）

## 1. 参考项目与原始链接
- 项目名称：assistant-ui（UI/UX 与交互设计）
- GitHub：https://github.com/assistant-ui/assistant-ui
- Live Demo：https://www.assistant-ui.com/
- 复刻模式：学习式复刻（请先吸收视觉与实现原理，独立编写原创代码，严禁直接复制原仓库全部代码；如需合规复用局部模块请切换为「基于许可证源码复用」模式并保留版权声明；如需商业差异化请采用「重新设计并二次创作」模式）。

## 2. 需要复刻的具体视觉和交互效果
- 核心目标：流式对话智能跟滚（Auto-Scroll with User Override） — AI 流式输出时自动平滑滚至底部；一旦用户向上滚动查看历史，立刻释放滚动控制权并浮现「回到底部」按钮。
- 实现原理参考：通过 ResizeObserver 监听消息容器高度增长，结合 scrollTop/scrollHeight 阈值维护 isAtBottom ref；仅在用户处于底部时跟随滚动，避免与用户滚轮打架。
- 真实源码参考路径：packages/react/src/primitives/thread/useThreadViewportAutoScroll.ts (https://github.com/assistant-ui/assistant-ui/blob/main/packages/react/src/primitives/thread/useThreadViewportAutoScroll.ts)

## 3. 目标技术栈
- 推荐栈：Next.js 15 / React + TypeScript + Tailwind CSS（核心依赖：React + ResizeObserver）

## 4. 视觉还原要求
- 布局：参考 ChatGPT / Claude / Linear 的克制居中单栏对话流（max-width ~768px），底部吸附胶囊式多模态输入栏，官网首页直接嵌入带真实交互图表生成的 Generative UI 沙盒。
- 色彩：高对比极简中性色（明/暗双主题无缝适配），工具调用卡片与 Generative UI 图表通过细边框卡片自然嵌入消息流。
- 动效：流式打字机平滑吐字、AI 工具执行中骨架态→真实交互式图表无缝过渡、用户向上翻看历史时智能暂停自动滚底。

## 5. 功能实现要求
- 保持高内聚组件边界，支持 prefers-reduced-motion 降级与性能保护。
- 重点规避已知坑点：直接监听 scroll 事件区分「代码触发滚动」与「用户手动滚动」极易误判，应结合 wheel/touchmove 或位置容差判定。

## 6. 响应式适配要求
- 移动端自动撑满屏宽、底部输入栏适配安全区域（safe-area-inset），附件预览缩略图横向紧凑排布。

## 7. 开发步骤
1. 建立 Design Tokens 与基础布局骨架；
2. 实现核心视觉样式与静态组件态；
3. 接入动效/着色器/交互状态机并调优参数；
4. 补齐移动端触控交互、加载/失败兜底态并完成桌面与移动端浏览器验收。

## 8. 验收标准
- 桌面端（1440×900）与移动端（390×844）零横向溢出、核心动效流畅、控制台 0 报错。

## 9. 开源许可证与使用限制
- 原项目许可证：MIT。本次为学习式复刻，请独立编写实现并避免直接使用原项目品牌商标或受版权保护素材。
```

---

## 7. React Flow / xyflow（总榜 #07 · ★39,091 · MIT）

- **GitHub 仓库**：https://github.com/xyflow/xyflow（已核验分支 `main`，提交 `29ab9e0`，共 1,020 文件）
- **官方 Live Demo**：https://reactflow.dev/
- **多维可体验状态**：`online_free` · `official_video` · `local_deploy`（验证日期：2026-11-20）
- **真实录屏状态**：✅ 已录制 `dashboard/previews/xyflow.mp4`（8.58s / 332.0 KB：React Flow 实时节点切换 3D 输出几何体与贝塞尔连线动态拖拽实录）

### A. 视觉与交互拆解
- **UI 布局结构**：精致微点阵/网格无限画布为核心，节点使用高质感圆角卡片配左右连接端口（Handles），角落轻量悬浮 Controls 缩放条与 MiniMap 缩略图。
- **色彩与视觉风格**：清爽极简明暗双模节点卡片 + 鲜明品牌粉/电光蓝连线高亮与流动脉冲虚线，节点状态一目了然。
- **字体与层级**：节点标题清晰紧凑，端口标签与属性控件采用 11–12px 高密度工程排版。
- **核心组件**：自定义业务 React 节点、磁吸 Handle 端口、贝塞尔/折线连线、MiniMap 小地图、Controls 视图控制条与点阵 Background。
- **交互动效**：节点拖动时连线实时弯曲跟随、虚线流动表示 AI 数据流向、fitView 一键平滑居中缩放。
- **响应式设计**：支持桌面鼠标拖拽+滚轮缩放与触控板捏合；移动端支持单指平移、双指缩放与点击连线。

### B. 真实源码分析（全部路径均经 Git `ls-tree` 核验）
- **技术栈**：React / TypeScript / Svelte / SVG / Canvas
- **动效与图形框架**：框架无关 @xyflow/system (d3-zoom / d3-drag 数学内核) + SVG 贝塞尔边 + CSS Transform 视口
- **实测主要依赖**：`@xyflow/system, @xyflow/react, d3-zoom, d3-drag, zustand`
- **本地运行命令**：`npm install @xyflow/react  # 仓库本地开发: git clone https://github.com/xyflow/xyflow.git && pnpm install`

```text
xyflow/xyflow/
├── packages/
│   ├── system/src/
│   │   ├── xypanzoom/XYPanZoom.ts                  # 无界画布缩放/平移/边界约束内核
│   │   └── xydrag/XYDrag.ts                        # 多节点拖拽、网格吸附与自动平移引擎
│   ├── react/src/
│   │   ├── container/FlowRenderer/index.tsx        # 主画布交互容器与框选调度
│   │   ├── container/EdgeRenderer/index.tsx        # SVG 连线层与箭头 Marker 渲染
│   │   ├── components/Edges/BezierEdge.tsx         # 贝塞尔曲线路径计算与动画边
│   │   └── additional-components/MiniMap/MiniMap.tsx # 右下角实时缩略导航小地图
│   └── vue/                                        # 共享同一 system 内核的 Vue Flow
└── examples/                                       # 官方示例集
```

**已核验关键组件与动效源码文件**：
- [`packages/system/src/xypanzoom/XYPanZoom.ts`](https://github.com/xyflow/xyflow/blob/main/packages/system/src/xypanzoom/XYPanZoom.ts) — 框架无关画布平移/滚轮缩放/双指捏合核心引擎
- [`packages/system/src/xydrag/XYDrag.ts`](https://github.com/xyflow/xyflow/blob/main/packages/system/src/xydrag/XYDrag.ts) — 节点拖拽、多选联动位移与边缘自动滚动画布核心
- [`packages/react/src/container/FlowRenderer/index.tsx`](https://github.com/xyflow/xyflow/blob/main/packages/react/src/container/FlowRenderer/index.tsx) — React 侧主画布事件代理与选区调度容器
- [`packages/react/src/additional-components/MiniMap/MiniMap.tsx`](https://github.com/xyflow/xyflow/blob/main/packages/react/src/additional-components/MiniMap/MiniMap.tsx) — 实时同步视口与节点分布的缩略小地图
- [`packages/react/src/components/Edges/BezierEdge.tsx`](https://github.com/xyflow/xyflow/blob/main/packages/react/src/components/Edges/BezierEdge.tsx) — 平滑三次贝塞尔连线路径与虚线流动动画基础组件
- [`packages/react/src/container/EdgeRenderer/index.tsx`](https://github.com/xyflow/xyflow/blob/main/packages/react/src/container/EdgeRenderer/index.tsx) — 海量连线 SVG 分层渲染与可视区剔除优化

### C. 最值得学习的 3 个可复刻功能

#### 7.1 框架无关的无限画布缩放平移引擎（PanZoom + 坐标换算）（复刻难度：3/5）
- **效果描述**：任意缩放平移画布时，屏幕像素坐标与画布逻辑坐标精准双向换算，且以鼠标光标为中心自然缩放。
- **真实 Demo 参考**：https://reactflow.dev/
- **对应源码位置**：[`packages/system/src/xypanzoom/XYPanZoom.ts`](https://github.com/xyflow/xyflow/blob/main/packages/system/src/xypanzoom/XYPanZoom.ts)
- **实现原理**：维护视口变换矩阵 [tx, ty, zoom]，以 CSS transform: translate(tx, ty) scale(zoom) 渲染节点容器，并用 (clientX - tx) / zoom 反算画布坐标。
- **技术依赖**：@xyflow/react 或 d3-zoom + TypeScript
- **可能遇到的问题**：节点内部存在可滚动文本框或滑块时，必须通过 nodrag / nowheel 类名阻止事件冒泡触发画布误缩放。

#### 7.2 SVG 动态贝塞尔流动连线（Animated Data-Flow Edges）（复刻难度：2/5）
- **效果描述**：拖拽节点端口自动拉出平滑三次贝塞尔曲线，连接成功后呈现流动虚线指示 AI Agent 执行路径。
- **真实 Demo 参考**：https://reactflow.dev/
- **对应源码位置**：[`packages/react/src/components/Edges/BezierEdge.tsx`](https://github.com/xyflow/xyflow/blob/main/packages/react/src/components/Edges/BezierEdge.tsx)
- **实现原理**：根据起止点坐标与端口朝向计算控制点生成 SVG Path (M... C...)，叠加 stroke-dasharray 与 CSS @keyframes stroke-dashoffset 形成无 JS 开销的流动动画。
- **技术依赖**：原生 SVG + CSS Keyframes
- **可能遇到的问题**：节点数超过 200 个时每帧重算全部 SVG 路径易掉帧，应开启 onlyRenderVisibleElements 并对节点做 React.memo。

#### 7.3 实时联动缩略导航小地图（MiniMap）（复刻难度：2/5）
- **效果描述**：在画布右下角实时映射所有节点矩形与当前可视视口遮罩，支持直接拖拽小地图快速定位复杂流程图。
- **真实 Demo 参考**：https://reactflow.dev/
- **对应源码位置**：[`packages/react/src/additional-components/MiniMap/MiniMap.tsx`](https://github.com/xyflow/xyflow/blob/main/packages/react/src/additional-components/MiniMap/MiniMap.tsx)
- **实现原理**：计算全部节点的联合包围盒（union bounds）映射到小尺寸 SVG viewBox，用半透明反向蒙版绘制当前 viewport 矩形。
- **技术依赖**：原生 SVG + Zustand 节点位置订阅
- **可能遇到的问题**：节点坐标为极大负数或空画布时需保护除零与 viewBox 最小范围，否则小地图会空白。

### D. 可直接复制的 Antigravity 复刻 Prompt（默认：学习式复刻）

> 可直接在灵感库详情页切换 **「🎓 学习式复刻 / ⚖️ 基于许可证源码复用 / 🎨 重新设计并二次创作」** 三种模式与目标技术栈动态生成。

```markdown
# Antigravity 复刻任务：React Flow / xyflow — 框架无关的无限画布缩放平移引擎（PanZoom + 坐标换算）（学习式复刻）

## 1. 参考项目与原始链接
- 项目名称：React Flow / xyflow（UI/UX 与交互设计）
- GitHub：https://github.com/xyflow/xyflow
- Live Demo：https://reactflow.dev/
- 复刻模式：学习式复刻（请先吸收视觉与实现原理，独立编写原创代码，严禁直接复制原仓库全部代码；如需合规复用局部模块请切换为「基于许可证源码复用」模式并保留版权声明；如需商业差异化请采用「重新设计并二次创作」模式）。

## 2. 需要复刻的具体视觉和交互效果
- 核心目标：框架无关的无限画布缩放平移引擎（PanZoom + 坐标换算） — 任意缩放平移画布时，屏幕像素坐标与画布逻辑坐标精准双向换算，且以鼠标光标为中心自然缩放。
- 实现原理参考：维护视口变换矩阵 [tx, ty, zoom]，以 CSS transform: translate(tx, ty) scale(zoom) 渲染节点容器，并用 (clientX - tx) / zoom 反算画布坐标。
- 真实源码参考路径：packages/system/src/xypanzoom/XYPanZoom.ts (https://github.com/xyflow/xyflow/blob/main/packages/system/src/xypanzoom/XYPanZoom.ts)

## 3. 目标技术栈
- 推荐栈：Next.js 15 / React + TypeScript + Tailwind CSS（核心依赖：@xyflow/react 或 d3-zoom + TypeScript）

## 4. 视觉还原要求
- 布局：精致微点阵/网格无限画布为核心，节点使用高质感圆角卡片配左右连接端口（Handles），角落轻量悬浮 Controls 缩放条与 MiniMap 缩略图。
- 色彩：清爽极简明暗双模节点卡片 + 鲜明品牌粉/电光蓝连线高亮与流动脉冲虚线，节点状态一目了然。
- 动效：节点拖动时连线实时弯曲跟随、虚线流动表示 AI 数据流向、fitView 一键平滑居中缩放。

## 5. 功能实现要求
- 保持高内聚组件边界，支持 prefers-reduced-motion 降级与性能保护。
- 重点规避已知坑点：节点内部存在可滚动文本框或滑块时，必须通过 nodrag / nowheel 类名阻止事件冒泡触发画布误缩放。

## 6. 响应式适配要求
- 支持桌面鼠标拖拽+滚轮缩放与触控板捏合；移动端支持单指平移、双指缩放与点击连线。

## 7. 开发步骤
1. 建立 Design Tokens 与基础布局骨架；
2. 实现核心视觉样式与静态组件态；
3. 接入动效/着色器/交互状态机并调优参数；
4. 补齐移动端触控交互、加载/失败兜底态并完成桌面与移动端浏览器验收。

## 8. 验收标准
- 桌面端（1440×900）与移动端（390×844）零横向溢出、核心动效流畅、控制台 0 报错。

## 9. 开源许可证与使用限制
- 原项目许可证：MIT。本次为学习式复刻，请独立编写实现并避免直接使用原项目品牌商标或受版权保护素材。
```

---

## 8. shadcn/ui（总榜 #05 · ★128,598 · MIT）

- **GitHub 仓库**：https://github.com/shadcn-ui/ui（已核验分支 `main`，提交 `f50887a`，共 6,411 文件）
- **官方 Live Demo**：https://ui.shadcn.com/
- **多维可体验状态**：`online_free` · `local_deploy`（验证日期：2026-11-20）
- **真实录屏状态**：✅ 已录制 `dashboard/previews/shadcn_ui.mp4`（7.82s / 525.0 KB：shadcn/ui 暗黑主题切换、三栏 Bento 组件网格滚动与表单控件实测实录）

### A. 视觉与交互拆解
- **UI 布局结构**：极度克制的 1px 细腻边框卡片体系，官网首页采用三栏不对称 Bento 真实产品画板（表单、折线图、账户卡片、AI 对话框共存）。
- **色彩与视觉风格**：OKLCH 感知均匀中性灰阶（极净纯白 / 黑曜石深灰），几乎不用廉价重阴影，全靠背景明度阶梯与微妙描边建立空间层级。
- **字体与层级**：Geist / Inter 紧凑字距标题 + 清晰的 muted-foreground 次级说明文字，数据指标使用等宽 tabular-nums。
- **核心组件**：Button、Card、Dialog、Command (⌘K)、Sidebar、Tabs、DataTable、Chart 与全部语义化 Form 控件。
- **交互动效**：高度克制的功能性微动效（150ms–200ms 弹窗微缩淡入、开关滑块阻尼、侧栏折叠），零多余视觉噪音。
- **响应式设计**：Sidebar 在桌面端为可折叠双态侧栏，移动端自动降级为原生手势 Sheet 抽屉；Bento 网格流畅折行。

### B. 真实源码分析（全部路径均经 Git `ls-tree` 核验）
- **技术栈**：Next.js / React / TypeScript / Tailwind CSS / Radix UI / Framer Motion / Motion / shadcn/ui
- **动效与图形框架**：Tailwind CSS v4 语义 Token + Radix UI / Base UI 无障碍状态原语 + tw-animate-css
- **实测主要依赖**：`@base-ui/react, @radix-ui/*, class-variance-authority, clsx, tailwind-merge, tailwindcss`
- **本地运行命令**：`npx shadcn@latest init  # 或 git clone https://github.com/shadcn-ui/ui.git && pnpm install && pnpm dev`

```text
shadcn-ui/ui/
├── apps/v4/
│   ├── app/globals.css                             # OKLCH 明暗双模语义 Design Tokens 源头
│   └── registry/new-york-v4/ui/
│       ├── button.tsx                              # CVA 变体按钮原语
│       ├── dialog.tsx                              # 无障碍焦点陷阱弹窗原语
│       └── sidebar.tsx                             # 响应式可折叠应用侧栏系统
└── packages/shadcn/src/
    ├── commands/add.ts                             # `npx shadcn add` 源码拉取与写入引擎
    ├── registry/index.ts                           # Registry JSON 协议解析与依赖图展开
    └── utils/transformers/source-file.ts           # AST 级 import 路径与前缀自动改写器
```

**已核验关键组件与动效源码文件**：
- [`apps/v4/app/globals.css`](https://github.com/shadcn-ui/ui/blob/main/apps/v4/app/globals.css) — Tailwind v4 + OKLCH 明暗语义变量（background/card/muted/ring/border）核心定义
- [`apps/v4/registry/new-york-v4/ui/button.tsx`](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/button.tsx) — CVA（class-variance-authority）+ Slot 组合式按钮典范实现
- [`apps/v4/registry/new-york-v4/ui/dialog.tsx`](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/dialog.tsx) — 遮罩模糊、键盘 Esc 关闭与进出场状态数据属性弹窗
- [`apps/v4/registry/new-york-v4/ui/sidebar.tsx`](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/sidebar.tsx) — 兼顾桌面折叠图标轨与移动端 Sheet 抽屉的完整 Sidebar 原语
- [`packages/shadcn/src/commands/add.ts`](https://github.com/shadcn-ui/ui/blob/main/packages/shadcn/src/commands/add.ts) — Registry CLI 安装、依赖解析与直接写入用户仓库的核心命令
- [`packages/shadcn/src/registry/index.ts`](https://github.com/shadcn-ui/ui/blob/main/packages/shadcn/src/registry/index.ts) — 开放组件 Registry JSON 规范（已被 Magic UI / React Bits 等全生态采纳）
- [`apps/v4/registry/new-york-v4/ui/dialog.tsx`](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/dialog.tsx) — 基于 data-[state=open/closed] 的声明式 CSS 缩放淡入淡出过渡
- [`apps/v4/registry/new-york-v4/ui/sidebar.tsx`](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/sidebar.tsx) — 宽幅平滑折叠与侧栏轨道 hover 过渡

### C. 最值得学习的 3 个可复刻功能

#### 8.1 OKLCH 明暗双模语义化 Design Token 体系（复刻难度：1/5）
- **效果描述**：用一套语义变量名（--background/--card/--border/--ring）驱动全站换肤，切换暗黑模式或品牌主题色只需改 CSS 变量。
- **真实 Demo 参考**：https://ui.shadcn.com/
- **对应源码位置**：[`apps/v4/app/globals.css`](https://github.com/shadcn-ui/ui/blob/main/apps/v4/app/globals.css)
- **实现原理**：在 :root 与 .dark 下分别定义 OKLCH 色彩变量并映射至 Tailwind @theme inline，组件内只引用语义类名（如 bg-card text-muted-foreground）而绝不硬编码十六进制色值。
- **技术依赖**：Tailwind CSS v4 (或纯 CSS Custom Properties)
- **可能遇到的问题**：明暗模式下描边对比度不可简单取反；暗色模式下通常需要极低透明度白边（rgba(255,255,255,0.08–0.12)）才显高级。

#### 8.2 CVA 变体声明 + cn() 样式安全合并模式（复刻难度：1/5）
- **效果描述**：让每个基础组件既拥有严谨的预设变体（variant / size），又允许外部无冲突覆盖任意 Tailwind 类名。
- **真实 Demo 参考**：https://ui.shadcn.com/
- **对应源码位置**：[`apps/v4/registry/new-york-v4/ui/button.tsx`](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/button.tsx)
- **实现原理**：用 class-variance-authority 声明结构化变体矩阵，再用 tailwind-merge + clsx 解决同类原子类名（如 p-4 与 px-2）的优先级冲突。
- **技术依赖**：class-variance-authority + clsx + tailwind-merge
- **可能遇到的问题**：忘记用 tailwind-merge 时，外部传入的 className 可能因 CSS 声明顺序被默认类覆盖导致样式不生效。

#### 8.3 跨桌面/移动端自适配 Sidebar 导航系统（复刻难度：2/5）
- **效果描述**：桌面端支持完整侧栏 ↔ 图标窄轨一键平滑折叠（并持久化 Cookie/localStorage），移动端自动变为抽屉面板。
- **真实 Demo 参考**：https://ui.shadcn.com/
- **对应源码位置**：[`apps/v4/registry/new-york-v4/ui/sidebar.tsx`](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/sidebar.tsx)
- **实现原理**：用 SidebarProvider 统一管理 open/openMobile 状态与 ⌘B 快捷键，配合 CSS 变量 --sidebar-width 驱动平滑宽度过渡与响应式条件渲染。
- **技术依赖**：React Context + CSS Variables + 无障碍 Dialog/Sheet
- **可能遇到的问题**：SSR 场景下直接读取 window.innerWidth 会引发 Hydration mismatch，需使用 useEffect + matchMedia 或 CSS 媒体查询兜底。

### D. 可直接复制的 Antigravity 复刻 Prompt（默认：学习式复刻）

> 可直接在灵感库详情页切换 **「🎓 学习式复刻 / ⚖️ 基于许可证源码复用 / 🎨 重新设计并二次创作」** 三种模式与目标技术栈动态生成。

```markdown
# Antigravity 复刻任务：shadcn/ui — OKLCH 明暗双模语义化 Design Token 体系（学习式复刻）

## 1. 参考项目与原始链接
- 项目名称：shadcn/ui（UI/UX 与交互设计）
- GitHub：https://github.com/shadcn-ui/ui
- Live Demo：https://ui.shadcn.com/
- 复刻模式：学习式复刻（请先吸收视觉与实现原理，独立编写原创代码，严禁直接复制原仓库全部代码；如需合规复用局部模块请切换为「基于许可证源码复用」模式并保留版权声明；如需商业差异化请采用「重新设计并二次创作」模式）。

## 2. 需要复刻的具体视觉和交互效果
- 核心目标：OKLCH 明暗双模语义化 Design Token 体系 — 用一套语义变量名（--background/--card/--border/--ring）驱动全站换肤，切换暗黑模式或品牌主题色只需改 CSS 变量。
- 实现原理参考：在 :root 与 .dark 下分别定义 OKLCH 色彩变量并映射至 Tailwind @theme inline，组件内只引用语义类名（如 bg-card text-muted-foreground）而绝不硬编码十六进制色值。
- 真实源码参考路径：apps/v4/app/globals.css (https://github.com/shadcn-ui/ui/blob/main/apps/v4/app/globals.css)

## 3. 目标技术栈
- 推荐栈：Next.js 15 / React + TypeScript + Tailwind CSS（核心依赖：Tailwind CSS v4 (或纯 CSS Custom Properties)）

## 4. 视觉还原要求
- 布局：极度克制的 1px 细腻边框卡片体系，官网首页采用三栏不对称 Bento 真实产品画板（表单、折线图、账户卡片、AI 对话框共存）。
- 色彩：OKLCH 感知均匀中性灰阶（极净纯白 / 黑曜石深灰），几乎不用廉价重阴影，全靠背景明度阶梯与微妙描边建立空间层级。
- 动效：高度克制的功能性微动效（150ms–200ms 弹窗微缩淡入、开关滑块阻尼、侧栏折叠），零多余视觉噪音。

## 5. 功能实现要求
- 保持高内聚组件边界，支持 prefers-reduced-motion 降级与性能保护。
- 重点规避已知坑点：明暗模式下描边对比度不可简单取反；暗色模式下通常需要极低透明度白边（rgba(255,255,255,0.08–0.12)）才显高级。

## 6. 响应式适配要求
- Sidebar 在桌面端为可折叠双态侧栏，移动端自动降级为原生手势 Sheet 抽屉；Bento 网格流畅折行。

## 7. 开发步骤
1. 建立 Design Tokens 与基础布局骨架；
2. 实现核心视觉样式与静态组件态；
3. 接入动效/着色器/交互状态机并调优参数；
4. 补齐移动端触控交互、加载/失败兜底态并完成桌面与移动端浏览器验收。

## 8. 验收标准
- 桌面端（1440×900）与移动端（390×844）零横向溢出、核心动效流畅、控制台 0 报错。

## 9. 开源许可证与使用限制
- 原项目许可证：MIT。本次为学习式复刻，请独立编写实现并避免直接使用原项目品牌商标或受版权保护素材。
```

---

## 9. Magic UI（总榜 #24 · ★23,380 · MIT）

- **GitHub 仓库**：https://github.com/magicuidesign/magicui（已核验分支 `main`，提交 `b0b2e49`，共 977 文件）
- **官方 Live Demo**：https://magicui.design/docs/components/animated-beam
- **多维可体验状态**：`online_free` · `local_deploy`（验证日期：2026-11-20）
- **真实录屏状态**：✅ 已录制 `dashboard/previews/magicui.mp4`（7.02s / 166.6 KB：Magic UI 深色模式 Animated Beam 多节点曲线光束重播动效实录）

### A. 视觉与交互拆解
- **UI 布局结构**：专为高转化 SaaS / AI 产品 Landing Page 打造：大标题聚焦 Hero + 居中带流光描边的产品预览框 + 不对称 Bento 功能展板 + 无缝口碑跑马灯。
- **色彩与视觉风格**：黑白高对比基底叠加极细腻的虹彩微光（紫/粉/青渐变光束），在暗黑模式下尤显精致高级。
- **字体与层级**：极简大号 Hero 标题配合渐变字效与细腻副标题对比，组件文档展示清晰。
- **核心组件**：Animated Beam、Border Beam、Bento Grid、Dock、Marquee、Shimmer Button、Magic Card 光标聚光灯与 3D Globe。
- **交互动效**：聚焦高辨识度「一秒吸睛」微交互：沿边框巡游的光束、节点间传输信号的彩色光脉冲、跟随光标放大的图标坞。
- **响应式设计**：基于 Tailwind 响应式栅格，Animated Beam 通过 ResizeObserver 在任意视口重算连线坐标确保不错位。

### B. 真实源码分析（全部路径均经 Git `ls-tree` 核验）
- **技术栈**：Next.js / React / TypeScript / Tailwind CSS / Framer Motion / Motion / shadcn/ui
- **动效与图形框架**：Motion (Framer Motion) + Tailwind CSS Keyframes + SVG 路径光束 + COBE WebGL
- **实测主要依赖**：`motion, @radix-ui/*, cobe, lucide-react, tailwindcss, next`
- **本地运行命令**：`npx shadcn@latest add @magicui/animated-beam  # 或克隆完整文档站 npm install && npm run dev`

```text
magicuidesign/magicui/
├── apps/www/
│   ├── registry/magicui/
│   │   ├── animated-beam.tsx     # 节点间动态光束连线（AI 工作流展示利器）
│   │   ├── bento-grid.tsx        # 高转化率 Landing Page Bento 网格卡片
│   │   ├── border-beam.tsx       # 卡片边缘环绕流光描边
│   │   ├── dock.tsx              # 光标距离感知弹性放大 Dock
│   │   ├── marquee.tsx           # 无限无缝双轨跑马灯
│   │   └── globe.tsx             # 轻量交互式 3D 点阵地球
│   └── package.json              # Next.js 官网与 shadcn Registry 构建脚本
└── package.json
```

**已核验关键组件与动效源码文件**：
- [`apps/www/registry/magicui/animated-beam.tsx`](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/animated-beam.tsx) — 动态计算两个 DOM Ref 相对坐标并绘制流动 SVG 渐变光束
- [`apps/www/registry/magicui/bento-grid.tsx`](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/bento-grid.tsx) — Landing Page 标志性悬停上浮揭示操作按钮的 Bento 卡片系统
- [`apps/www/registry/magicui/border-beam.tsx`](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/border-beam.tsx) — 基于 CSS offset-path 沿圆角边框匀速游走的高级微光
- [`apps/www/registry/magicui/dock.tsx`](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/dock.tsx) — 实时计算光标与每个图标中心距离并做弹簧放大映射的 Dock
- [`apps/www/registry/magicui/animated-beam.tsx`](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/animated-beam.tsx) — SVG linearGradient 关键帧沿贝塞尔路径循环脉冲动画
- [`apps/www/registry/magicui/marquee.tsx`](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/marquee.tsx) — 纯 CSS GPU translateX 无缝循环跑马灯（支持 hover 暂停与反向）
- [`apps/www/registry/magicui/globe.tsx`](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/globe.tsx) — 基于 5KB COBE WebGL 库的交互旋转点阵地球封装

### C. 最值得学习的 3 个可复刻功能

#### 9.1 Animated Beam 跨节点动态信号光束（复刻难度：2/5）
- **效果描述**：在任意两个普通 HTML 元素（如用户头像 → AI 大脑 → 多工具图标）之间自动绘制弯曲连线并循环发射发光脉冲。
- **真实 Demo 参考**：https://magicui.design/docs/components/animated-beam
- **对应源码位置**：[`apps/www/registry/magicui/animated-beam.tsx`](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/animated-beam.tsx)
- **实现原理**：用 ResizeObserver 监听容器与起止元素 Ref 的 getBoundingClientRect() 计算相对二次贝塞尔路径 d，再用 Motion 动画驱动 SVG <linearGradient> 的 x1/x2 坐标滑过路径。
- **技术依赖**：React + Motion + 原生 SVG + ResizeObserver
- **可能遇到的问题**：容器存在 CSS transform 缩放或滚动偏移时，getBoundingClientRect 差值需除以缩放因子否则连线端点会偏移。

#### 9.2 Border Beam 卡片边缘流光描边（复刻难度：1/5）
- **效果描述**：一道细腻彩色光点沿圆角卡片 1px 描边持续匀速游走，无需 Canvas 即可赋予卡片极强 AI 科技感。
- **真实 Demo 参考**：https://magicui.design/docs/components/border-beam
- **对应源码位置**：[`apps/www/registry/magicui/border-beam.tsx`](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/border-beam.tsx)
- **实现原理**：利用 CSS mask-composite: exclude 仅镂空出 1px 边框区域，再让内部渐变光斑沿 CSS offset-path: rect(0 auto auto 0 round radius) 做 0%→100% 动画。
- **技术依赖**：纯 CSS (offset-path + mask-composite) 或 Motion
- **可能遇到的问题**：旧版 Safari 对 offset-path: rect() 支持较晚，需提供静态渐变边框作为优雅降级。

#### 9.3 光标距离感知弹性 Dock（macOS 风格）（复刻难度：2/5）
- **效果描述**：鼠标滑过底部导航图标列时，离指针越近的图标按正态/线性曲线平滑弹簧放大，移出后自然回弹。
- **真实 Demo 参考**：https://magicui.design/docs/components/dock
- **对应源码位置**：[`apps/www/registry/magicui/dock.tsx`](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/dock.tsx)
- **实现原理**：将鼠标 clientX 存入 MotionValue，每个图标用 useTransform 计算与自身中心点距离并映射为目标宽度，再包一层 useSpring 赋予自然弹性阻尼。
- **技术依赖**：motion/react (useMotionValue + useTransform + useSpring)
- **可能遇到的问题**：切忌在 onMouseMove 中调用 setState 更新图标尺寸，必须通过 MotionValue 绕过 React 协调阶段以保持 120fps。

### D. 可直接复制的 Antigravity 复刻 Prompt（默认：学习式复刻）

> 可直接在灵感库详情页切换 **「🎓 学习式复刻 / ⚖️ 基于许可证源码复用 / 🎨 重新设计并二次创作」** 三种模式与目标技术栈动态生成。

```markdown
# Antigravity 复刻任务：Magic UI — Animated Beam 跨节点动态信号光束（学习式复刻）

## 1. 参考项目与原始链接
- 项目名称：Magic UI（UI/UX 与交互设计）
- GitHub：https://github.com/magicuidesign/magicui
- Live Demo：https://magicui.design/docs/components/animated-beam
- 复刻模式：学习式复刻（请先吸收视觉与实现原理，独立编写原创代码，严禁直接复制原仓库全部代码；如需合规复用局部模块请切换为「基于许可证源码复用」模式并保留版权声明；如需商业差异化请采用「重新设计并二次创作」模式）。

## 2. 需要复刻的具体视觉和交互效果
- 核心目标：Animated Beam 跨节点动态信号光束 — 在任意两个普通 HTML 元素（如用户头像 → AI 大脑 → 多工具图标）之间自动绘制弯曲连线并循环发射发光脉冲。
- 实现原理参考：用 ResizeObserver 监听容器与起止元素 Ref 的 getBoundingClientRect() 计算相对二次贝塞尔路径 d，再用 Motion 动画驱动 SVG <linearGradient> 的 x1/x2 坐标滑过路径。
- 真实源码参考路径：apps/www/registry/magicui/animated-beam.tsx (https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/animated-beam.tsx)

## 3. 目标技术栈
- 推荐栈：Next.js 15 / React + TypeScript + Tailwind CSS（核心依赖：React + Motion + 原生 SVG + ResizeObserver）

## 4. 视觉还原要求
- 布局：专为高转化 SaaS / AI 产品 Landing Page 打造：大标题聚焦 Hero + 居中带流光描边的产品预览框 + 不对称 Bento 功能展板 + 无缝口碑跑马灯。
- 色彩：黑白高对比基底叠加极细腻的虹彩微光（紫/粉/青渐变光束），在暗黑模式下尤显精致高级。
- 动效：聚焦高辨识度「一秒吸睛」微交互：沿边框巡游的光束、节点间传输信号的彩色光脉冲、跟随光标放大的图标坞。

## 5. 功能实现要求
- 保持高内聚组件边界，支持 prefers-reduced-motion 降级与性能保护。
- 重点规避已知坑点：容器存在 CSS transform 缩放或滚动偏移时，getBoundingClientRect 差值需除以缩放因子否则连线端点会偏移。

## 6. 响应式适配要求
- 基于 Tailwind 响应式栅格，Animated Beam 通过 ResizeObserver 在任意视口重算连线坐标确保不错位。

## 7. 开发步骤
1. 建立 Design Tokens 与基础布局骨架；
2. 实现核心视觉样式与静态组件态；
3. 接入动效/着色器/交互状态机并调优参数；
4. 补齐移动端触控交互、加载/失败兜底态并完成桌面与移动端浏览器验收。

## 8. 验收标准
- 桌面端（1440×900）与移动端（390×844）零横向溢出、核心动效流畅、控制台 0 报错。

## 9. 开源许可证与使用限制
- 原项目许可证：MIT。本次为学习式复刻，请独立编写实现并避免直接使用原项目品牌商标或受版权保护素材。
```

---

## 10. Onlook（总榜 #20 · ★27,443 · Apache-2.0）

- **GitHub 仓库**：https://github.com/onlook-dev/onlook（已核验分支 `main`，提交 `721de14`，共 2,830 文件）
- **官方 Live Demo**：https://www.onlook.com/
- **多维可体验状态**：`login_required` · `local_deploy`（验证日期：2026-11-20）
- **真实录屏状态**：🖼 使用真实浏览器截图

### A. 视觉与交互拆解
- **UI 布局结构**：典型专业级设计工具三栏架构：左侧图层树/项目栏 + 中央可缩放无限画布（内嵌实时运行网页帧）+ 右侧 Figma 风格属性/AI 协作检查器。
- **色彩与视觉风格**：深邃专业暗黑 IDE 底色（#0e0f12）搭配高辨识度选中蓝/紫边界线与红粉像素测量标尺，确保被编辑的任意明/暗网页都清晰突出。
- **字体与层级**：极紧凑专业工具面板字体（11–12px），数值输入框与 CSS 属性名采用等宽对齐。
- **核心组件**：多帧无限 Canvas、DOM 元素悬浮高亮 Overlay、8 向拖拽缩放手柄、间距测量红线、原地 InlineElementChat 浮窗与审批对话流。
- **交互动效**：选中元素时平滑绘制外框与尺寸气泡、缩放画布丝滑跟随、切换 Design/Preview 模式时覆盖层瞬时淡隐。
- **响应式设计**：桌面端专业 IDE 级工作台（主战场）；内置多设备断点画框（Desktop/Tablet/Mobile）并排实时预览响应式效果。

### B. 真实源码分析（全部路径均经 Git `ls-tree` 核验）
- **技术栈**：React / TypeScript / Next.js / Tailwind CSS / Electron
- **动效与图形框架**：Electron Studio + React 可视化画布叠加层 (Overlay) + Tailwind CSS + Agent SDK
- **实测主要依赖**：`@anthropic-ai/claude-agent-sdk, @modelcontextprotocol/sdk, node-pty, electron, react`
- **本地运行命令**：`git clone https://github.com/onlook-dev/onlook.git && cd onlook && bun install && bun dev`

```text
onlook-dev/onlook/
├── apps/studio/src/
│   ├── main/agent-host/
│   │   ├── app-return.ts                             # Agent 执行回传与工作区编排
│   │   └── appserver/approvals.ts                    # AI 改码审批流与安全闸门
│   └── renderer/src/
│       ├── canvas/
│       │   ├── Canvas.tsx                            # 设计师无限画布主视口（多预览帧并排）
│       │   ├── CanvasToolbar.tsx                     # 顶部/底部可视化编辑工具条
│       │   ├── InlineElementChat.tsx                 # 选中页面元素原地召唤 AI 改样式/改代码
│       │   ├── NodeMeasure.tsx                       # Alt 悬停像素间距测量标尺
│       │   ├── NodeResizeHandles.tsx                 # 可视化拖拽尺寸手柄
│       │   └── OffscreenSelectionMarks.tsx           # 离屏选中元素方向指示标记
│       └── overlay/Dialog.tsx                        # 画布叠加对话框层
└── packages/
    ├── chat-ui/                                      # 独立 AI 对话组件包
    └── git-ui/                                       # 内置 Git 版本回溯面板
```

**已核验关键组件与动效源码文件**：
- [`apps/studio/src/renderer/src/canvas/Canvas.tsx`](https://github.com/onlook-dev/onlook/blob/main/apps/studio/src/renderer/src/canvas/Canvas.tsx) — 实时 Web 应用预览嵌入无限设计画布的核心视口组件
- [`apps/studio/src/renderer/src/canvas/InlineElementChat.tsx`](https://github.com/onlook-dev/onlook/blob/main/apps/studio/src/renderer/src/canvas/InlineElementChat.tsx) — 在画布选中具体 DOM 元素旁原地弹出 AI 指令框修改局部代码
- [`apps/studio/src/renderer/src/canvas/NodeResizeHandles.tsx`](https://github.com/onlook-dev/onlook/blob/main/apps/studio/src/renderer/src/canvas/NodeResizeHandles.tsx) — 类 Figma 8 向拖拽控制柄，直接调整页面元素尺寸并映射回源码
- [`apps/studio/src/renderer/src/canvas/NodeMeasure.tsx`](https://github.com/onlook-dev/onlook/blob/main/apps/studio/src/renderer/src/canvas/NodeMeasure.tsx) — 实时测量选中元素与邻近元素的像素间距标尺（设计工具级体验）
- [`apps/studio/src/renderer/src/canvas/CanvasToolbar.tsx`](https://github.com/onlook-dev/onlook/blob/main/apps/studio/src/renderer/src/canvas/CanvasToolbar.tsx) — 选择 / 平移 / 插入 / 预览模式切换悬浮工具栏
- [`apps/studio/src/main/agent-host/appserver/approvals.ts`](https://github.com/onlook-dev/onlook/blob/main/apps/studio/src/main/agent-host/appserver/approvals.ts) — Agent 调用工具改写本地项目文件前的审批确认机制
- [`apps/studio/src/renderer/src/canvas/OffscreenSelectionMarks.tsx`](https://github.com/onlook-dev/onlook/blob/main/apps/studio/src/renderer/src/canvas/OffscreenSelectionMarks.tsx) — 选中节点移出视口边缘时的平滑方向指引浮标
- [`apps/studio/src/renderer/src/canvas/CanvasModeSwitch.tsx`](https://github.com/onlook-dev/onlook/blob/main/apps/studio/src/renderer/src/canvas/CanvasModeSwitch.tsx) — 设计编辑态与实时预览态平滑模式切换控件

### C. 最值得学习的 3 个可复刻功能

#### 10.1 类 Figma 网页 DOM 叠加高亮与 8 向拖拽缩放手柄（Overlay）（复刻难度：4/5）
- **效果描述**：鼠标滑过实时网页即可高亮任意真实 DOM 元素边框与标签名，点击选中后出现 8 个可拖拽缩放控制柄。
- **真实 Demo 参考**：https://www.onlook.com/
- **对应源码位置**：[`apps/studio/src/renderer/src/canvas/NodeResizeHandles.tsx`](https://github.com/onlook-dev/onlook/blob/main/apps/studio/src/renderer/src/canvas/NodeResizeHandles.tsx)
- **实现原理**：在被预览页面上方覆盖一层 pointer-events 隔离的透明 Overlay 层，根据目标元素 getBoundingClientRect() 经画布缩放矩阵换算后绘制高亮框与手柄，拖动时实时修改内联样式或派发 AST 修改。
- **技术依赖**：React + ResizeObserver / MutationObserver + 坐标投影变换
- **可能遇到的问题**：跨源 iframe 受同源策略限制无法直接读取 DOM 几何坐标，本地工具通常通过注入预加载脚本 + postMessage 通信桥接。

#### 10.2 选中元素原地召唤 AI 局改气泡（InlineElementChat）（复刻难度：3/5）
- **效果描述**：不用在长聊天窗口里描述「把右上角那个蓝色按钮改成渐变」，直接点中该元素，在其正下方弹出的微气泡里说一句即可精准定向修改。
- **真实 Demo 参考**：https://www.onlook.com/
- **对应源码位置**：[`apps/studio/src/renderer/src/canvas/InlineElementChat.tsx`](https://github.com/onlook-dev/onlook/blob/main/apps/studio/src/renderer/src/canvas/InlineElementChat.tsx)
- **实现原理**：点击元素捕获其源码映射标识（data-oid / 组件文件路径与行号）及当前计算样式，作为结构化 Context 随用户自然语言一起提交给 AI Coding Agent 做最小范围 diff 修改。
- **技术依赖**：Floating UI / 锚点定位 + 结构化 Prompt 上下文装配
- **可能遇到的问题**：锚点气泡靠近画布边缘时容易被裁切，必须实现自动翻转（flip/shift）并在画布缩放时重新定位。

#### 10.3 设计级像素间距标尺（NodeMeasure）（复刻难度：3/5）
- **效果描述**：选中元素后悬停其他元素或按住 Alt，自动在两者间绘制红线标尺并标注精确 px 距离，让 AI 改版后可肉眼核验视觉对齐。
- **真实 Demo 参考**：https://www.onlook.com/
- **对应源码位置**：[`apps/studio/src/renderer/src/canvas/NodeMeasure.tsx`](https://github.com/onlook-dev/onlook/blob/main/apps/studio/src/renderer/src/canvas/NodeMeasure.tsx)
- **实现原理**：比较选中 Rect A 与悬停 Rect B 的上下左右四边差值，分「嵌套包含」和「外部相邻」两种几何关系计算线段起止点并渲染 SVG 标尺与像素胶囊。
- **技术依赖**：几何矩形计算工具 + SVG Overlay
- **可能遇到的问题**：当两个元素斜向错位不重叠时，需额外绘制虚线延长参考线，否则间距线悬空难以理解。

### D. 可直接复制的 Antigravity 复刻 Prompt（默认：学习式复刻）

> 可直接在灵感库详情页切换 **「🎓 学习式复刻 / ⚖️ 基于许可证源码复用 / 🎨 重新设计并二次创作」** 三种模式与目标技术栈动态生成。

```markdown
# Antigravity 复刻任务：Onlook — 类 Figma 网页 DOM 叠加高亮与 8 向拖拽缩放手柄（Overlay）（学习式复刻）

## 1. 参考项目与原始链接
- 项目名称：Onlook（Vibe Coding / AI Coding）
- GitHub：https://github.com/onlook-dev/onlook
- Live Demo：https://www.onlook.com/
- 复刻模式：学习式复刻（请先吸收视觉与实现原理，独立编写原创代码，严禁直接复制原仓库全部代码；如需合规复用局部模块请切换为「基于许可证源码复用」模式并保留版权声明；如需商业差异化请采用「重新设计并二次创作」模式）。

## 2. 需要复刻的具体视觉和交互效果
- 核心目标：类 Figma 网页 DOM 叠加高亮与 8 向拖拽缩放手柄（Overlay） — 鼠标滑过实时网页即可高亮任意真实 DOM 元素边框与标签名，点击选中后出现 8 个可拖拽缩放控制柄。
- 实现原理参考：在被预览页面上方覆盖一层 pointer-events 隔离的透明 Overlay 层，根据目标元素 getBoundingClientRect() 经画布缩放矩阵换算后绘制高亮框与手柄，拖动时实时修改内联样式或派发 AST 修改。
- 真实源码参考路径：apps/studio/src/renderer/src/canvas/NodeResizeHandles.tsx (https://github.com/onlook-dev/onlook/blob/main/apps/studio/src/renderer/src/canvas/NodeResizeHandles.tsx)

## 3. 目标技术栈
- 推荐栈：Next.js 15 / React + TypeScript + Tailwind CSS（核心依赖：React + ResizeObserver / MutationObserver + 坐标投影变换）

## 4. 视觉还原要求
- 布局：典型专业级设计工具三栏架构：左侧图层树/项目栏 + 中央可缩放无限画布（内嵌实时运行网页帧）+ 右侧 Figma 风格属性/AI 协作检查器。
- 色彩：深邃专业暗黑 IDE 底色（#0e0f12）搭配高辨识度选中蓝/紫边界线与红粉像素测量标尺，确保被编辑的任意明/暗网页都清晰突出。
- 动效：选中元素时平滑绘制外框与尺寸气泡、缩放画布丝滑跟随、切换 Design/Preview 模式时覆盖层瞬时淡隐。

## 5. 功能实现要求
- 保持高内聚组件边界，支持 prefers-reduced-motion 降级与性能保护。
- 重点规避已知坑点：跨源 iframe 受同源策略限制无法直接读取 DOM 几何坐标，本地工具通常通过注入预加载脚本 + postMessage 通信桥接。

## 6. 响应式适配要求
- 桌面端专业 IDE 级工作台（主战场）；内置多设备断点画框（Desktop/Tablet/Mobile）并排实时预览响应式效果。

## 7. 开发步骤
1. 建立 Design Tokens 与基础布局骨架；
2. 实现核心视觉样式与静态组件态；
3. 接入动效/着色器/交互状态机并调优参数；
4. 补齐移动端触控交互、加载/失败兜底态并完成桌面与移动端浏览器验收。

## 8. 验收标准
- 桌面端（1440×900）与移动端（390×844）零横向溢出、核心动效流畅、控制台 0 报错。

## 9. 开源许可证与使用限制
- 原项目许可证：Apache-2.0。本次为学习式复刻，请独立编写实现并避免直接使用原项目品牌商标或受版权保护素材。
```

---
