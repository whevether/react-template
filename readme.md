# React Template

> React 19.x 脚手架，支持 **Webpack 5.x** 与 **Vite 8.x** 双构建方案。

[![示例](./screen/1.gif)](https://react.zytravel.shop "示例")  
**[在线演示](https://react.zytravel.shop)**

---

## 环境要求

- **Node.js** `^22.22.0 || >=24.11.0`
- **npm** ≥ 10

---

## 快速开始

### 安装依赖

```bash
npm ci
```

Jest 的间接依赖 `babel-preset-current-node-syntax` 在 Babel 8 下会跳过仅供 Babel 7 使用的语法插件。项目为这一依赖链配置了 Babel peer 版本覆盖。

### 开发

| 命令 | 说明 |
|------|------|
| `npm run dev` | 使用 **Vite** 启动开发环境（推荐，带热更新并自动打开浏览器） |
| `npm run start` | 使用 **Webpack** 启动开发环境（会先执行 lint 与 test:watch） |

### 构建

| 命令 | 说明 |
|------|------|
| `npm run buildvite` | Vite 生产环境构建 |
| `npm run buildvite:test` | Vite 测试环境构建 |
| `npm run build` | Webpack 生产环境构建 |
| `npm run build:prod` | Webpack 生产环境构建并打开 dist 预览 |
| `npm run build:test` | Webpack 测试环境构建并打开 dist 预览 |

### 其他脚本

| 命令 | 说明 |
|------|------|
| `npm run lint` | ESLint 检查并自动修复 |
| `npm run test` | 运行单元测试 |
| `npm run test:watch` | 单元测试并监听文件变化 |
| `npm run remove-dist` | 删除 `dist` 目录 |
| `npm run clean-dist` | 清空并重建 `dist` 目录 |

---

## 脚本说明（与 package.json 对应）

安装或启动前会自动执行：

- **preinstall**：检查 Node 版本
- **prestart** / **predev**：启动前输出提示并执行 `remove-dist`
- **prebuild** / **prebuildvite**：构建前执行 `clean-dist` 与 `lint`

内部脚本（一般无需直接执行）：

- `open:src`：Webpack 开发服务器
- `open:dist`：启动 dist 静态预览服务
- `start-message`：启动时打印提示信息

---

## 路由与页面结构

项目使用 **React Router v8** 的 `createBrowserRouter` + `RouterProvider`，采用嵌套路由与布局。

### 路由一览

| 路径 | 布局 | 说明 |
|------|------|------|
| `/` | DefaultLayout | 首页（Home） |
| `/redbull` | DefaultLayout | RedBull 页 |
| `/snacks` | DefaultLayout | Snacks 父级（含子路由） |
| `/snacks/one` | DefaultLayout | Snacks / One |
| `/snacks/two` | DefaultLayout | Snacks / Two |
| `/keep` | DefaultLayout | Keep 页 |
| `/login` | LoginLayout | 登录页 |
| `/401` | 无布局 | 无权限页 |
| `*` | 无布局 | 404 未找到 |

### 布局说明

- **RootLayout**：根布局，仅提供 `<Outlet />`
- **DefaultLayout**：需登录 + 权限校验；包含顶部导航与页脚，未登录跳 `/login`，无权限跳 `/401`
- **LoginLayout**：登录相关页面布局

### 权限与路径映射（`src/utils/permission.js`）

路径与权限标识对应关系：

- `/` → `dash`
- `/redbull` → `redbull`
- `/snacks` → `snacks`
- `/snacks/one` → `snacks.one`
- `/snacks/two` → `snacks.two`
- `/keep` → `keep`

---

## 环境变量

根目录下按环境使用不同 `.env` 文件：

| 文件 | 使用场景 |
|------|----------|
| `.env.development` | `npm run dev` / Webpack 开发 |
| `.env.production` | Vite/Webpack 生产构建（默认） |
| `.env.test` | `buildvite:test` / `build:test` 测试构建 |

常用变量（Vite 需以 `VITE_` 开头才会注入前端）：

| 变量名 | 说明 |
|--------|------|
| `VITE_APP_ENV` | 环境标识：development / production / test |
| `VITE_APP_API_BASE_URL` | 默认 API 基础地址 |
| `VITE_APP_PROXY_TARGET` | 开发环境 API 代理目标 |

开发时 Vite 会按 `vite.config.js` 中的 `server.proxy` 将 `/api` 代理到 `VITE_APP_PROXY_TARGET` 配置的后端。

---

## 常见问题

### 1. 刷新或直接访问子路由出现 404

项目使用 **BrowserRouter**（HTML5 History），路由由前端维护，无真实对应服务器路径。  
部署时需在 **Nginx**（或其它 Web 服务器）中把所有请求回退到入口 HTML，例如：

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

这样任意路径都会由 `index.html` 加载，再由 React Router 接管。

### 2. 请求接口怎么写？

服务端数据用 **TanStack Query**（见 `src/store/hooks/`），通过 `utils/request` 导出的 `axiosInstance` 发请求；客户端全局状态用 **Zustand**（见 `src/store/useAppStore.js`）。

---

## 项目结构简述

- `src/router/`：路由配置与布局（`app.jsx`、`rootLayout`、`defaultLayout`、`loginLayout`）
- `src/components/`：页面与公共组件
- `src/store/`：Zustand 客户端状态、TanStack Query hooks 与 QueryClient
- `src/utils/`：工具与权限配置（如 `permission.js`）
- `src/style/`：全局样式
- `tools/`：构建与检查脚本（Node 版本、dist 服务等）

---

## 构建产物说明（Webpack）

Webpack 自动将带内容哈希的 runtime、vendor 和 app 脚本注入 `dist/index.html`。

---

## 更新记录

| 日期 | 内容 |
|------|------|
| 2026.08.07 | 移除 Redux，改用 Zustand + TanStack Query |
| 2026.02.10 | 升级依赖；环境变量编译；全局路由跳转与配置；文档与脚本调整 |
| 2025.07.17 | 升级依赖；统一 Webpack 与 Vite 行为；Vite 压缩配置；文档与脚本 |
| 2025.05.08 | 全量依赖升级；示例更新；统一 ESM，强制 `type: 'module'` |
| 2024.08.05 | ESLint 升级至 9.x |
| 2023.12.22 | 优化移除 Redux 过时 API 后的跳转与报错 |
| 2023.12.04 | Redux 依赖升级 |
| 2023.07.22 | 新增并完善 Vite 配置 |
| 2022.04.12 | 升级至 React 18 |
| 2021.12.24 | ESLint 8；Node 最低 14 |
| 2021.11.11 | React Router v6，history v5，路由改为 Hooks 写法 |
| 2021.08.12 | 使用 Webpack 5 自带资源加载 |
| 2020.11.20 | 移除过期依赖，升级 Webpack 5 |
| 2019.06.10 | 移除多余依赖，升级依赖，优化 Webpack 与嵌套路由 |

---

## License

MIT · Author: keep_wan
