# AngularProject

> 🎓 **项目来源**：本项目跟随 SiKi 学院的 [《Angular 零基础入门教程-2024 最新版》](https://www.bilibili.com/video/BV1QDcye6Ep1/) 视频教程进行实战练习与扩展。
>
> 📚 **配套知识点总结**：[`knowledge/docs/ANGULAR_TUTORIAL.md`](./knowledge/docs/ANGULAR_TUTORIAL.md) — 基于本项目代码整理的完整 Angular 学习手册。

本项目使用 [Angular CLI](https://github.com/angular/angular-cli) v21.2.6 创建，基于 **Angular 17+** 的 standalone components + 新控制流语法（`@if` / `@for`）。

---

## 项目特点

- ✅ **Standalone Components**：弃用 NgModule，使用 `bootstrapApplication()` 启动
- ✅ **NG-ZORRO（Ant Design）UI 组件库**：参考 [ng.ant.design](https://ng.ant.design)
- ✅ **多主题切换**：default / dark 双主题，运行时动态切换
- ✅ **路由系统**：含静态路由、动态路由（`plan/:id`）、路由嵌套（`children`）
- ✅ **完整的样式架构**：Less + 模块化主题变量（color / spacing / text）
- ✅ **依赖注入实战**：跨组件共享 Service（`Count` / `ThemeService`）
- ✅ **父子组件通信**：`@Input` / `@Output` + `@ViewChild`
- ✅ **自定义 Pipe**：`CountPipe` 演示数据格式化

---

## 知识点文档

所有学习笔记都在 [`knowledge/docs/`](./knowledge/docs/)：

| 文档 | 内容 |
|------|------|
| 📘 [ANGULAR_TUTORIAL.md](./knowledge/docs/ANGULAR_TUTORIAL.md) | **主文档**：组件、路由、Service、生命周期、管道、主题切换、`angular.json` 详解、目录结构…… |
| 📘 [ANGULAR_TEMPLATE_SYNTAX.md](./knowledge/docs/ANGULAR_TEMPLATE_SYNTAX.md) | 模板语法详解：属性绑定 `[]`、事件绑定 `()`、双向绑定 `[()]`、控制流 `@if/@for`、模板引用 `#`…… |
| 📘 [浏览器行为.md](./knowledge/docs/浏览器行为.md) | 浏览器渲染流程、URL 输入后发生了什么（经典面试题） |

---

## 快速开始

### 克隆并安装依赖
```bash
git clone <仓库URL>
cd AngularProject
npm install
```

### 启动开发服务器
```bash
npm run start
# 或
ng serve --open
```
默认运行在 `http://localhost:4200/`，修改源码后会自动热重载。

> 💡 自定义端口 / 主机：在 `package.json` 的 `scripts.start` 中加 `--port 3000 --host 0.0.0.0`。

---

## 常用命令

### 生成代码
```bash
ng generate component component-name      # 生成组件（简写：ng g c xxx）
ng generate service services/xxx          # 生成服务（简写：ng g s xxx）
ng generate pipe component/pipe/xxx       # 生成管道（简写：ng g p xxx）
ng generate --help                        # 查看所有可用 schematics
```

> 🔧 本项目通过 `angular.json` 中的 `schematics` 配置，已将组件默认样式设为 **less**。

### 构建打包
```bash
ng build                            # 默认走 production 配置
ng build --configuration=development
```
产物输出到 `dist/`。

### 运行测试
```bash
ng test       # 单元测试（Vitest）
ng e2e        # 端到端测试（需自行选择框架，CLI 不再内置）
```

---

## 项目目录结构（节选）

```
AngularProject/
├── public/                # 静态资源（原样复制到 dist）
├── src/
│   ├── app/
│   │   ├── app.ts / app.html / app.config.ts / app.routes.ts   # 根组件 + 路由
│   │   ├── component/card/    # 公共组件示例
│   │   ├── component/pipe/    # 自定义管道
│   │   ├── home/              # 首页 + 子页面（class / plan / wx-aplan）
│   │   ├── layout/            # 布局（header / footer）
│   │   ├── services/          # Service（count / theme）
│   │   └── not-found/         # 404 页面
│   ├── styles/                # 全局样式 + 多主题
│   │   ├── themes/            # 模块化主题变量（color / spacing / text）
│   │   ├── default.less       # 默认主题
│   │   └── dark.less          # 暗色主题
│   ├── index.html             # 入口 HTML
│   └── main.ts                # bootstrapApplication 入口
├── angular.json               # Angular CLI 配置
└── package.json
```

详见 [ANGULAR_TUTORIAL.md - 项目目录结构解析](./knowledge/docs/ANGULAR_TUTORIAL.md)。

---

## 学习资源

- 🎥 **教程视频**：[SiKi 学院 - Angular 零基础入门教程-2024 最新版](https://www.bilibili.com/video/BV1QDcye6Ep1/)
- 🌐 **Angular 官方中文文档**：https://angular.cn/docs
- 🌐 **Angular 官方最新文档**：https://angular.dev/overview
- 🌐 **NG-ZORRO 组件库**：https://ng.ant.design/docs/introduce/zh
- 🛠️ **Angular CLI 命令参考**：https://angular.dev/tools/cli

---

## License

仅供学习交流使用。
