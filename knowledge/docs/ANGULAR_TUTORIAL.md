# Angular 零基础入门教程（基于本项目实战版）

> 本文档基于「Angular零基础入门教程-2024最新版.docx」整理，并结合本项目（AngularProject）的实际代码进行讲解。
> 适用 Angular 版本：**Angular 17+**（standalone components、新控制流语法）

---

## 推荐资源

### UI 组件库
- [NG-ZORRO (Ant Design)](https://ng.ant.design/docs/introduce/zh) ← 本项目使用
- [Angular Material](https://material.angular.cn/)

### 官方文档
- https://angular.cn/docs（中文）
- https://angular.dev/overview（英文最新）

---

## 前置条件与环境搭建

### 必备技能
- HTML / CSS / JavaScript / TypeScript 基础

### 必装工具

| 工具 | 用途 | 下载地址 |
|------|------|---------|
| VSCode | 代码编辑器 | https://code.visualstudio.com/Download |
| Node.js | JS 运行时（含 npm） | https://nodejs.cn/en/download |
| Git | 版本控制 | https://git-scm.com/downloads |

### 检查环境
```bash
node -v       # 查看 node 版本
npm -v        # 查看 npm 版本
git --version # 查看 git 版本
```

### 升级 / 修复 Node
重新下载安装包安装即可，遇到 npm 缓存问题：
```bash
npm cache clean -f
```

---

## 创建 / 启动 / 克隆项目

### 全局安装 Angular CLI
```bash
npm install -g @angular/cli
```

### 创建新项目
```bash
ng new project-name
cd project-name
ng serve --open
```

### 克隆已有项目（本仓库）
```bash
git clone <仓库URL>
cd AngularProject
npm i           # 安装依赖
npm run start   # 启动
```

### 自定义启动端口与主机

修改 `package.json` 的 `scripts.start`：
```json
{
  "scripts": {
    "start": "ng serve --port 3000 --host 0.0.0.0 --open"
  }
}
```
- `--port 3000`：自定义端口
- `--host 0.0.0.0`：允许局域网内通过本机 IP 访问
- `--open`：自动打开浏览器

> ⚠️ 修改 `angular.json` 后**必须重启** `ng serve` 才会生效。

### 安装 UI 组件库（NG-ZORRO）

```bash
ng add ng-zorro-antd
```
参考：[ng.ant.design 入门](https://ng.ant.design/docs/getting-started/zh)

---

## angular.json 配置详解(补充)

> ⚠️ **重要：** angular.json 改了之后需要**重新启动** `ng serve` 才会生效（HMR 不会重新读取此配置）。

`angular.json` 是 Angular CLI 的**核心配置文件**，由它驱动所有 `ng xxx` 命令：

| 命令 | 读取的配置块 |
|------|-------------|
| `ng serve` | `architect.serve` |
| `ng build` | `architect.build` |
| `ng test`  | `architect.test` |
| `ng generate component` | 顶层 `schematics` + 项目 `schematics` |

> 💡 IDE 里写 `angular.json` 时会有智能提示，这是因为顶层的 `$schema` 字段指向了 JSON Schema 描述文件。

### 顶层结构（本项目实际配置）

```json
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",  // JSON Schema，IDE 智能提示
  "version": 1,                          // 配置文件格式版本（目前固定为 1）
  "cli": {
    "packageManager": "npm",             // 包管理器：npm | yarn | pnpm | cnpm
    "analytics": "3035b76a-..."          // 匿名遥测 ID（关闭：ng analytics off）
  },
  "newProjectRoot": "projects",          // 多项目模式下，新子项目的存放目录
  "projects": {
    "AngularProject": { ... }            // 一个项目；同一仓库可包含多个 application / library
  }
}
```

> 🔧 **多项目（Monorepo）支持**：`projects` 下可以同时配置多个应用和共享库（library），通过 `ng build <项目名>` 选择构建对象。

### 项目级字段

```json
"AngularProject": {
  "projectType": "application",          // application（可运行应用） 或 library（被 npm 发布的库）
  "schematics": {
    "@schematics/angular:component": {
      "style": "less"                    // ✅ 本项目设置：ng g c xxx 生成的组件默认用 .less
    }
  },
  "root": "",                            // 项目根（多项目时形如 "projects/sub-app"）
  "sourceRoot": "src",                   // 源码根目录
  "prefix": "app",                       // 组件 selector 前缀，决定 ng g c home 后是 <app-home>
  "architect": { ... }                   // 重头戏：所有命令的具体配置
}
```


### architect —— 命令配置中心

`architect` 下面每个 key 对应一个 CLI 命令（target），常见的有 `build` / `serve` / `test`。每个 target 的格式都是：

```json
"<target>": {
  "builder": "...",                 // 用什么工具来执行
  "options":  { ... },              // 默认参数
  "configurations": { ... },        // 不同环境的覆盖参数
  "defaultConfiguration": "..."     // 不指定时用哪个 configuration
}
```

#### architect.build —— 构建配置

```json
"build": {
  "builder": "@angular/build:application",   // Angular 17+ 新构建器（基于 esbuild），更快
  "options": {
    "browser": "src/main.ts",                // 浏览器端入口（替代旧版 main 字段）
    "tsConfig": "tsconfig.app.json",         // 应用使用的 TS 配置
    // "outputPath": "dist/AngularProject",  // 构建产物输出路径，默认 dist/<项目名>
    // "index": "src/index.html",            // 入口 HTML（可省略，默认就是这个值）

    // 1️⃣ 静态资源：原样复制到 dist
    "assets": [
      {
        "glob": "**/*",            // 通配符（** 匹配所有子目录）
        "input": "public"          // 源目录
        // "output": "/",          // 在 dist 中的相对路径，默认根目录
        // "ignore": ["*.md"]      // 排除某些文件
      }
    ],

    // 2️⃣ 全局样式：会被打包并按需注入
    "styles": [
      "src/styles/default.less",            // 简写：自动 inject 到 <head>
      {
        "input": "src/styles/default.less",
        "bundleName": "default",            // 输出为 default.css
        "inject": false                     // ❗不自动注入，留给 JS 动态加载
      },
      {
        "input": "src/styles/dark.less",
        "bundleName": "dark",
        "inject": false                     // 支持运行时切换主题
      }
    ],

    // 3️⃣ 样式预处理器：让 Less / Sass 找得到模块
    "stylePreprocessorOptions": {
      "includePaths": ["src/styles/themes"] // 配置后可直接 @import 'color.less';
    }

    // 4️⃣ 全局 JS（按需）
    // "scripts": ["node_modules/jquery/dist/jquery.min.js"]

    // 5️⃣ 文件替换（按环境换不同实现，例如生产环境换 environment.prod.ts）
    // "fileReplacements": [
    //   { "replace": "src/environments/environment.ts",
    //     "with":    "src/environments/environment.prod.ts" }
    // ]
  },

  // 不同环境的配置（与 options 合并，命令行 --configuration=production 切换）
  "configurations": {
    "production": {
      "budgets": [
        { "type": "initial",                // 主入口包总体积
          "maximumWarning": "500kB",
          "maximumError":   "1MB"   },
        { "type": "anyComponentStyle",      // ✅ 本项目实际有：单个组件样式上限
          "maximumWarning": "4kB",
          "maximumError":   "8kB"   }
      ],
      "outputHashing": "all"                // 文件名 hash 策略，详见下方
    },
    "development": {
      "optimization":     false,            // 不做 tree-shaking / minify，构建更快
      "extractLicenses":  false,            // 不提取依赖 license 文件
      "sourceMap":        true              // 生成 source map，便于调试
    }
  },
  "defaultConfiguration": "production"      // ng build 默认走 production
}
```

**`outputHashing` 取值：**

| 值 | 含义 |
|----|------|
| `none` | 不加 hash |
| `media` | 仅图片字体等静态资源加 hash |
| `bundles` | 仅 JS / CSS 包加 hash |
| `all` ✅ | 全部加 hash（推荐生产环境，配合 CDN 长缓存） |

**`budgets` 类型：**

| `type` | 衡量对象 |
|--------|----------|
| `initial` | 主入口包（首屏 JS 总和） |
| `anyComponentStyle` | 单个组件的 `.less` / `.css` |
| `anyScript` | 任一 JS 文件 |
| `bundle` | 指定的某一个 bundle（配合 `name` 字段） |

#### architect.serve —— 开发服务器配置

```json
"serve": {
  "builder": "@angular/build:dev-server",
  "configurations": {
    "production": {
      "buildTarget": "AngularProject:build:production"   // 复用 build 的 production 配置
    },
    "development": {
      "buildTarget": "AngularProject:build:development"
    }
  },
  "defaultConfiguration": "development"                  // ng serve 默认走 development
}
```

> 🔗 **关键概念：buildTarget**：`serve` 不会重写一份构建参数，而是**指向 `build` 的某个 configuration**，避免配置漂移。

#### architect.test —— 单元测试配置

```json
"test": {
  "builder": "@angular/build:unit-test"   // Angular 19+ 新测试运行器
}
```


### 常见自定义配置

####  修改开发服务器端口和主机

> 🚩 注意：通常**不在 angular.json 改**，而是在 `package.json` 的 `scripts` 中改命令行参数：

```json
{
  "scripts": {
    "start": "ng serve --port 3000 --host 0.0.0.0 --open"
  }
}
```

如果一定要写在 `angular.json`，放在 `serve.options` 下：
```json
"serve": {
  "options": {
    "port": 3000,
    "host": "0.0.0.0",
    "open": true
  }
}
```

#### 添加全局脚本

```json
"build": {
  "options": {
    "scripts": [
      "node_modules/jquery/dist/jquery.min.js"  // 添加全局 JS
    ]
  }
}
```

#### 配置代理（解决 CORS 问题）

创建 `proxy.conf.json`：
```json
{
  "/api": {
    "target": "http://localhost:8080",
    "secure": false,
    "changeOrigin": true,
    "pathRewrite": { "^/api": "" }   // 可选：剥掉 /api 前缀
  }
}
```

在 `angular.json` 中引用：
```json
"serve": {
  "options": {
    "proxyConfig": "proxy.conf.json"
  }
}
```

#### 多环境配置（dev / staging / prod）

```json
"build": {
  "configurations": {
    "staging": {
      "fileReplacements": [{
        "replace": "src/environments/environment.ts",
        "with":    "src/environments/environment.staging.ts"
      }]
    }
  }
}
```
然后用 `ng build --configuration=staging` 触发。

#### 修改默认生成器选项（常用）

```json
"projects": {
  "AngularProject": {
    "schematics": {
      "@schematics/angular:component": {
        "style": "less",
        "skipTests": true,        // 不生成 .spec.ts
        "changeDetection": "OnPush"
      }
    }
  }
}
```

### 调试 / 查看技巧

| 命令 | 用途 |
|------|------|
| `ng config` | 输出整份配置（已合并默认值） |
| `ng config projects.AngularProject.architect.build.options.styles` | 读取某一项 |
| `ng config <path> <value>` | 写入某一项（慎用） |
| `ng build --verbose` | 查看实际用到的 builder / 选项 |

### 关键概念速查

| 概念 | 一句话说明 |
|------|------|
| `builder` | 决定**用哪个工具**执行命令（如 `@angular/build:application`） |
| `options` vs `configurations` | `options` 是基础参数；`configurations` 是按环境覆盖的差异参数 |
| `defaultConfiguration` | 不带 `--configuration` 时的默认值 |
| `inject: false` | 样式构建出来但**不自动注入页面**，适合动态主题切换 |
| `includePaths` | 让 Less / Sass 直接 `@import 'spacing.less'` 而不用写完整路径 |
| `budgets` | 控制打包体积上限，超过会警告 / 报错 |
| `outputHashing` | 输出文件名加 hash，配合 CDN 长缓存 |
| `fileReplacements` | 按环境替换源文件（典型场景：`environment.ts` → `environment.prod.ts`） |
| `buildTarget` | 一个 target 引用另一个 target 的某个 configuration，避免重复配置 |

---

## 项目目录结构解析

```
AngularProject/
├── .angular/              # Angular CLI 缓存目录（自动生成，不要手动修改）
├── .vscode/               # VS Code 编辑器配置
├── dist/                  # 构建输出目录（ng build 后生成）
├── node_modules/          # npm 依赖包
├── public/                # 静态资源目录（会被原样复制到构建输出）
│   ├── favicon.ico        # 网站图标
│   └── images/            # 图片资源
├── src/                   # 源代码目录
│   ├── app/               # 应用主目录
│   │   ├── app.ts         # 根组件（App Component）
│   │   ├── app.html       # 根组件模板
│   │   ├── app.less       # 根组件样式
│   │   ├── app.spec.ts    # 根组件单元测试
│   │   ├── app.config.ts  # 应用配置（providers、路由等）
│   │   ├── app.routes.ts  # 路由配置
│   │   ├── component/     # 公共组件目录
│   │   ├── services/      # 服务目录（存放可注入的服务类）
│   │   ├── home/          # 页面组件：首页
│   │   ├── layout/        # 布局组件
│   │   └── not-found/     # 404 页面组件
│   ├── assets/            # 应用资源（可在代码中引用）
│   ├── styles/            # 全局样式目录
│   │   ├── themes/        # 主题变量（spacing.less 等）
│   │   ├── default.less   # 默认主题
│   │   └── dark.less      # 暗色主题
│   ├── styles.less        # 全局样式入口
│   ├── index.html         # 应用入口 HTML（包含 <app-root>）
│   └── main.ts            # 应用启动入口（bootstrapApplication）
├── angular.json           # Angular CLI 配置（构建、serve 等）
├── package.json           # 项目依赖和 npm scripts
├── tsconfig.json          # TypeScript 配置
├── tsconfig.app.json      # 应用 TypeScript 配置
└── tsconfig.spec.json     # 测试 TypeScript 配置
```

### 启动流程

`index.html` → `main.ts` → `app.config.ts` → `app.ts`

1. **index.html**：应用入口页面，包含 `<app-root></app-root>` 占位符
2. **main.ts**：调用 `bootstrapApplication(App, appConfig)` 启动应用
3. **app.config.ts**：配置 providers（如路由、HTTP 客户端等）
4. **app.ts**：根组件，selector 为 `app-root`，替换 index.html 中的占位符
5. **app.routes.ts**：定义路由表，配置 URL 与组件的映射关系

---

## VSCode 推荐插件

- **Angular Extension Pack** ✅（一键安装多个 Angular 必备插件，安装后右键直接 New Component / Service / Pipe）
- **Prettier** - 代码格式化
- **Angular Language Service** - 模板智能提示与错误检查

---

## 组件 Component

### 创建组件

**方式一：CLI 指令（推荐）**
```bash
ng generate component component-name
# 简写
ng g c component-name
```

**方式二：右键创建**
安装 Angular Extension Pack 后，文件夹右键 → New Component。

### 项目实例：`Card` 组件

`src/app/component/card/card.ts`：
```typescript
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzFlexModule } from 'ng-zorro-antd/flex';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-card',                                // 标签名
  imports: [NzCardModule, NzFlexModule, NzIconModule], // standalone 直接 import
  templateUrl: './card.html',
  styleUrl: './card.less',
})
export class Card {
  @Input() couseObject: any = {};
  @Output() messsageEvent = new EventEmitter<string>();

  onClickCard() {
    this.messsageEvent.emit('this is a message from card component');
  }
}
```

### 在父组件中使用

`src/app/home/home.html`：
```html
<app-card [couseObject]="course" (messsageEvent)="getOutput($event)" #child> </app-card>
```

---

## 模块 Module 与 Standalone 模式

### Angular 18+ 移除了 NgModule 的概念

旧版（Angular 14 及之前）需要在 `NgModule` 中声明 `declarations`、`imports`、`exports`、`providers`。

**新版（Standalone Components）：**
- 直接在组件 `@Component` 装饰器中 `imports` 依赖
- 不再需要 `app.module.ts`
- 项目入口改为 `bootstrapApplication()`

### 项目实例

`src/main.ts`：
```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(App, appConfig);
```

`src/app/app.config.ts`（providers 集中配置）：
```typescript
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
  ],
};
```

### 关键配置项含义（保留参考）

| 配置项 | 用途 |
|--------|------|
| `imports` | 引入其他模块 / 组件 / 指令 / 管道 |
| `exports` | 声明对外暴露的内容 |
| `declarations` | 旧版用于声明组件、指令、管道（Standalone 已废弃） |
| `providers` | 注册依赖注入的服务 |

---

## TypeScript 高级类型 - Interface

接口（Interface）用于定义对象的结构，做类型约束。

### 项目实例

`src/app/layout/header/header.ts`：
```typescript
interface menuInfo {
  name: string;
  link: string;
  list?: menuInfo[];   // ? 表示可选；递归引用自身实现树形结构
}

export class Header {
  menuList: menuInfo[] = [
    { name: '首页', link: '' },
    {
      name: '其他',
      link: '/for-else',
      list: [
        { name: '微信Aplan', link: '/wx-aplan' },
        { name: 'class', link: '/class' },
      ],
    },
  ];
}
```

`src/app/home/class/class.ts` 中订阅路由参数也用了接口：
```typescript
interface classInfo {
  name?: string;
  type?: string;
}
```

### Interface vs Type
```typescript
// Interface：可继承、可合并声明，更适合对象结构
interface User {
  name: string;
  age: number;
}

// Type：可表达联合类型、元组等更复杂类型
type Status = 'loading' | 'success' | 'error';
type Point = [number, number];
```

---

##  *ngFor / *ngIf 与新控制流（已过时）

### 旧语法（Angular 16 及之前）

```html
<!-- *ngFor -->
<li *ngFor="let item of list; let i = index">
  {{ i + 1 }}. {{ item.name }}
</li>

<!-- *ngIf -->
<p *ngIf="isShow">显示内容</p>
<p *ngIf="user; else loginBlock">{{ user.name }}</p>
<ng-template #loginBlock>请登录</ng-template>
```

### 新控制流语法（Angular 17+，推荐）

```html
@for (item of list; track item.id; let i = $index) {
  <li>{{ i + 1 }}. {{ item.name }}</li>
} @empty {
  <li>暂无数据</li>
}

@if (user) {
  <p>{{ user.name }}</p>
} @else {
  <p>请登录</p>
}
```

### 项目实例

`src/app/layout/header/header.html`：
```html
@for (item of menuList; track item.name) {
  @if (item.list) {
    <a nz-dropdown [nzDropdownMenu]="menu">{{ item.name }}</a>
    <nz-dropdown-menu #menu="nzDropdownMenu">
      <ul nz-menu>
        @for (subItem of item.list; track subItem.name) {
          <li nz-menu-item>
            <a [routerLink]="subItem.link">{{ subItem.name }}</a>
          </li>
        }
      </ul>
    </nz-dropdown-menu>
  } @else {
    <a [routerLink]="item.link">{{ item.name }}</a>
  }
}
```

> 📘 详见 [ANGULAR_TEMPLATE_SYNTAX.md](./ANGULAR_TEMPLATE_SYNTAX.md)

---

## ng-container / ng-template / ng-content

### `ng-container`：不渲染到 DOM 的逻辑容器

用于"包裹一组元素但不产生额外标签"。

```html
<ng-container *ngIf="isShow">
  <p>段落 1</p>
  <p>段落 2</p>
  <p>段落 3</p>
</ng-container>
```
渲染结果中**不会**出现 `<ng-container>` 标签，只会有 3 个 `<p>`。

### `ng-template`：定义模板片段（默认不渲染）

```html
<ng-template #emptyTip>
  <p>列表为空</p>
</ng-template>

<!-- 通过 *ngIf else 调用 -->
<div *ngIf="list.length > 0; else emptyTip">
  ...
</div>

<!-- 或通过 ngTemplateOutlet -->
<ng-container *ngTemplateOutlet="emptyTip"></ng-container>
```

参考：https://angular.dev/guide/templates/ng-template

### `ng-content`：内容投射（Content Projection）

允许父组件将内容"塞"进子组件指定位置，类似 Vue 的 `slot`。

**子组件 `card.html`：**
```html
<div class="card">
  <ng-content></ng-content>                      <!-- 默认插槽 -->
  <ng-content select="[footer]"></ng-content>    <!-- 具名插槽 -->
</div>
```

**父组件使用：**
```html
<app-card>
  <h3>这是卡片标题</h3>
  <p>这是卡片正文</p>
  <div footer>这是底部</div>
</app-card>
```

---

## 动态切换主题

本项目实现了 default / dark 双主题切换，整体思路：

### 多套样式文件 + 动态加载（不自动注入）

`angular.json`：
```json
"styles": [
  "src/styles/default.less",
  {
    "input": "src/styles/default.less",
    "bundleName": "default",
    "inject": false
  },
  {
    "input": "src/styles/dark.less",
    "bundleName": "dark",
    "inject": false
  }
]
```
- `inject: false` 表示构建出来不会自动注入到页面，留给 JS 按需加载。

### 用 Less 变量管理颜色

`src/styles/themes/color.less`：
```less
@primary-color: #1890ff;
@bg-color: #ffffff;
@text-color: #333333;
```
不同主题文件 `default.less` / `dark.less` 各自重写这些变量。

### JS 动态切换 `<link>` 标签

`src/app/services/theme.ts`（伪代码）：
```typescript
@Injectable({ providedIn: 'root' })
export class ThemeService {
  changeTolocalThem() {
    const theme = localStorage.getItem('theme') || 'default';
    const link = document.getElementById('theme-link') as HTMLLinkElement;
    link.href = `${theme}.css`;  // 切换 CSS 文件
  }
}
```

### 用户操作触发切换

`src/app/layout/header/header.ts`：
```typescript
changeTheme(theme: string) {
  localStorage.setItem('theme', theme);
  this.themeService.changeTolocalThem();
}
```

`header.html`：
```html
<li nz-menu-item (click)="changeTheme('default')">默认主题</li>
<li nz-menu-item (click)="changeTheme('dark')">暗色主题</li>
```

### 关键概念

- **样式预处理器（Less / Sass）**：通过变量统一管理颜色、间距等
- **样式穿透**：使用 `::ng-deep` 修改第三方组件库的样式
- **持久化**：通过 `localStorage` / `sessionStorage` / `cookie` 记住用户的选择
- **APP_INITIALIZER**：在应用启动前应用主题，避免闪烁
  - 参考：https://angular.dev/api/core/APP_INITIALIZER

---

## 单向数据流与双向数据绑定

Angular 采用 **MVVM 设计模式**（Model-View-ViewModel）。

### 单向数据流（默认）

```html
<!-- 组件 → DOM -->
<input [value]="username">

<!-- DOM → 组件 -->
<input (input)="onInput($event)">
```

### 双向绑定 `[(ngModel)]`

需要先导入 `FormsModule`：
```typescript
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  // ...
})
```

使用：
```html
<input [(ngModel)]="favoriteFramework">
<p>你喜欢的框架是: {{ favoriteFramework }}</p>
```

### `[(x)]` 是语法糖

```html
<input [(ngModel)]="username">
<!-- 等价于 -->
<input [ngModel]="username" (ngModelChange)="username = $event">
```

### 响应式表单（ReactiveForms）

适合复杂表单（带验证、动态字段等）：
```typescript
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

profileForm = new FormGroup({
  name: new FormControl('', Validators.required),
  email: new FormControl('', [Validators.required, Validators.email]),
});

handleSubmit() {
  alert(this.profileForm.value.name);
}
```

```html
<form [formGroup]="profileForm" (ngSubmit)="handleSubmit()">
  <input type="text" formControlName="name">
  <input type="email" formControlName="email">
  <button [disabled]="!profileForm.valid">Submit</button>
</form>
```

参考：https://angular.cn/tutorials/learn-angular/17-reactive-forms

---

## 生命周期钩子

> 官方文档：https://angular.cn/guide/lifecycle-hooks

### 常用钩子

| 钩子 | 触发时机 | 常见用途 |
|------|---------|---------|
| `ngOnInit` | 组件初始化时（构造完成后） | 拉取数据、初始化逻辑 |
| `ngOnChanges` | `@Input` 输入属性变化时 | 响应父组件参数变化 |
| `ngAfterViewInit` | 视图（含子组件）初始化完成 | 操作 DOM、访问 ViewChild |
| `ngOnDestroy` | 组件销毁前 | 取消订阅、清除定时器 |

### 项目实例

`src/app/home/home.ts`：
```typescript
export class Home {
  constructor(private count: Count) {
    console.log('homepage constructor executed');
  }

  ngOnInit() {
    console.log('home page loaded');
  }

  ngOnChange() {
    console.log('homepage changed');
  }

  ngOnDestroy() {
    console.log('homepage destroyed');
  }
}
```

`src/app/layout/header/header.ts`：
```typescript
export class Header implements OnInit {
  ngOnInit() {
    document.cookie = 'username=yinxiang';
    sessionStorage.setItem('theme', 'dark');
  }
}
```

> 💡 实现 `OnInit` 接口可以让 TypeScript 帮你检查方法签名是否正确，**强烈推荐 implements**。

### constructor vs ngOnInit

| 对比项 | `constructor` | `ngOnInit` |
|--------|--------------|-----------|
| 时机 | new 类实例时 | Angular 完成属性绑定后 |
| `@Input` 已就绪？ | ❌ 不一定 | ✅ 一定就绪 |
| 推荐做的事 | 依赖注入 | 业务初始化、数据请求 |

---

## 管道 Pipe

管道用于在模板中**格式化数据**，语法：`{{ value | pipeName:arg1:arg2 }}`。

### 内置管道

| 管道 | 作用 | 示例 |
|------|------|------|
| `DatePipe` | 日期格式化 | `{{ today \| date:'yyyy-MM-dd' }}` |
| `UpperCasePipe` | 转大写 | `{{ 'hello' \| uppercase }}` |
| `LowerCasePipe` | 转小写 | `{{ 'HELLO' \| lowercase }}` |
| `PercentPipe` | 百分比 | `{{ 0.85 \| percent }}` |
| `DecimalPipe` | 数字格式化 | `{{ 3.14159 \| number:'1.2-2' }}` |
| `CurrencyPipe` | 货币 | `{{ 100 \| currency:'CNY' }}` |
| `JsonPipe` | 调试用 JSON | `{{ obj \| json }}` |
| `AsyncPipe` | 自动订阅 Observable | `{{ user$ \| async }}` |

### 自定义管道（项目实例）

`src/app/component/pipe/count-pipe.ts`：
```typescript
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'count',  // 模板中使用的名字
})
export class CountPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    console.log(value);
    console.log(args);
    return value + '元' + ' ' + args;
  }
}
```

**使用**（在 `home.html` 中）：
```html
<p>{{ 240 | count:["收费", "不会太高"] }}</p>
<!-- 输出：240元 收费,不会太高 -->
```

### 在组件中导入

```typescript
import { CountPipe } from '../component/pipe/count-pipe';

@Component({
  imports: [CountPipe],   // ✅ Standalone 必须 imports
  // ...
})
```

### 创建管道指令
```bash
ng g pipe component/pipe/count-pipe
```
或右键 New Pipe（Angular Extension Pack）。

---

## 父子组件通信

Angular 父子通信遵循"**父到子用属性，子到父用事件**"。

### 父 → 子：`@Input()`

**子组件（`card.ts`）：**
```typescript
export class Card {
  @Input() couseObject: any = {};
}
```

**父组件（`home.html`）：**
```html
<app-card [couseObject]="course"></app-card>
```

### 子 → 父：`@Output()` + `EventEmitter`

**子组件：**
```typescript
@Output() messsageEvent = new EventEmitter<string>();

onClickCard() {
  this.messsageEvent.emit('this is a message from card component');
}
```

**父组件：**
```html
<app-card (messsageEvent)="getOutput($event)"></app-card>
```
```typescript
getOutput(e: string) {
  console.log(e);
}
```

### 完整项目实例

`src/app/home/home.html`：
```html
<!-- 父子组件通信， 父到子通过属性绑定 子到父通过事件 -->
<app-card
  [couseObject]="course"
  (messsageEvent)="getOutput($event)"
  #child>
</app-card>
```

### 其他通信方式

| 场景 | 推荐方式 |
|------|---------|
| 任意层级嵌套 | Service（依赖注入） |
| 跨路由 | Service / RxJS Subject |
| 全局状态 | NgRx / Akita / Signal-based store |

---

## 访问子组件 ViewChild / ViewChildren

通过 `@ViewChild` / `@ViewChildren` 可以在父组件中**直接访问子组件实例的属性和方法**。

### 模板引用变量 + ViewChild

**模板（`home.html`）：**
```html
<app-card
  [couseObject]="course"
  (messsageEvent)="getOutput($event)"
  #child>
</app-card>
```

**组件（`home.ts`）：**
```typescript
import { ViewChild, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { Card } from '../component/card/card';

export class Home {
  // 方式一：通过类型获取（适合只有一个子组件实例）
  @ViewChild(Card) child!: Card;

  // 方式二：通过模板引用变量获取多个
  @ViewChildren('child') children!: QueryList<ElementRef>;

  add() {
    // 直接调用子组件方法
    this.child.addCount();
    console.log(this.child);
  }
}
```

### ViewChild vs ViewChildren

| 装饰器 | 返回值 | 适用场景 |
|--------|--------|---------|
| `@ViewChild` | 单个组件 / 元素 | 唯一引用 |
| `@ViewChildren` | `QueryList<T>` | 多个引用（如 `*ngFor` / `@for` 渲染的列表） |

### 注意事项

- `@ViewChild` 在 `ngAfterViewInit` 之后才可用
- 如果元素由 `*ngIf` / `@if` 控制，访问前要先判断是否存在
- 推荐使用 `static: true` 选项让其在 `ngOnInit` 就可用：
  ```typescript
  @ViewChild(Card, { static: true }) child!: Card;
  ```

---

## 公共样式与样式架构

### 在 `angular.json` 引入入口样式文件

```json
"styles": ["src/styles/default.less"]
```

### 模块化拆分公共样式

`src/styles/themes/text.less`：
```less
@center: center;
@left: left;
@right: right;

.text {
  &-center { text-align: @center; }
  &-left   { text-align: @left;   }
  &-right  { text-align: @right;  }
}
```

`src/styles/themes/spacing.less`：
```less
.mt-10 { margin-top: 10px; }
.mb-10 { margin-bottom: 10px; }
.p-20  { padding: 20px; }
```

### 在主样式文件中统一引入

`src/styles/default.less`：
```less
@import url('./themes/color.less');
@import url('./themes/spacing.less');
@import url('./themes/text.less');
```

### 配置 Less 全局搜索路径

`angular.json`：
```json
"stylePreprocessorOptions": {
  "includePaths": ["src/styles/themes"]
}
```
配置后，组件的 less 文件可以直接 `@import 'spacing.less'`，无需写完整路径。

### 项目目录结构

```
src/styles/
├── themes/
│   ├── base.less       # 基础变量
│   ├── color.less      # 颜色变量
│   ├── spacing.less    # 间距类
│   └── text.less       # 文字对齐类
├── default.less        # 默认主题（聚合入口）
└── dark.less           # 暗色主题
```

---

## 依赖注入与 Service

### 什么是 Service？

Service 用来**跨组件共享数据 / 逻辑**，常用于：
- 管理全局状态（如计数、用户信息）
- 封装 HTTP 请求
- 工具方法集合

### 创建 Service

```bash
ng generate service services/count
# 简写
ng g s services/count
```

### 项目实例：Count Service

`src/app/services/count.ts`：
```typescript
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',   // 全局单例
})
export class Count {
  count: number = 0;

  addCount() {
    this.count++;
    console.log(this.count);
  }

  getCount(count: number) {
    return this.count;
  }
}
```

### 在组件中注入使用

`src/app/home/home.ts`：
```typescript
import { Count } from '../services/count';

export class Home {
  constructor(private count: Count) {}   // 通过构造函数参数注入

  add() {
    this.count.addCount();
  }
}
```

`src/app/home/class/class.ts`（另一个组件使用同一个服务，**共享数据**）：
```typescript
export class Class {
  constructor(public router: ActivatedRoute, private count: Count) {}

  addOne() {
    this.count.addCount();
  }
}
```

### `providedIn` 的几种作用域

| 值 | 作用域 |
|----|--------|
| `'root'` | 全局单例（推荐） |
| `'platform'` | 跨多个 Angular 应用共享 |
| `'any'` | 每个模块创建一个实例 |
| 在组件 `providers` 中 | 该组件及其子树独立实例 |

### Angular 17+ 新写法 `inject()`

```typescript
import { inject } from '@angular/core';

export class Home {
  private count = inject(Count);  // 不再需要 constructor

  add() {
    this.count.addCount();
  }
}
```

---

## 路由系统

> Angular 17+ 路由通过 `provideRouter()` 在 `app.config.ts` 中配置。

### 路由配置（项目实例）

`src/app/app.routes.ts`：
```typescript
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';
import { WxAplan } from './home/wx-aplan/wx-aplan';
import { Class } from './home/class/class';
import { Plan } from './home/plan/plan';
import { Introduction } from './home/class/introduction/introduction';

export const routes: Routes = [
  // 按顺序匹配，先匹配到的先采用
  { path: '', component: Home },                  // 首页
  { path: 'wx-aplan', component: WxAplan },        // 静态路由
  { path: 'class', component: Class },
  {
    path: 'plan/:id',                              // 动态路由（带参数）
    component: Plan,
    children: [                                    // 路由嵌套
      { path: 'introduction', component: Introduction }
    ]
  },
  { path: '**', component: NotFound },             // 通配符兜底（404）
];
```

### 路由出口 `<router-outlet>`

`src/app/app.html`：
```html
<router-outlet></router-outlet>
```
被匹配的组件就会渲染在这里。

### 路由跳转的 4 种方式

#### 模板中：`routerLink`

```html
<a [routerLink]="'/wx-aplan'">微信 Aplan</a>
<a [routerLink]="['/plan', 1, 'introduction']">Plan 1</a>

<!-- 项目实例 header.html -->
<a [routerLink]="item.link">{{ item.name }}</a>
```

#### 模板中：`routerLinkActive`（激活时加 class）

```html
<a [routerLink]="item.link"
   routerLinkActive="router-link-active">
  {{ item.name }}
</a>
```
当前路由匹配时，自动给 `<a>` 添加 `router-link-active` 类。

> 这是一个**指令实现的"类绑定"**，详见 [ANGULAR_TEMPLATE_SYNTAX.md](./ANGULAR_TEMPLATE_SYNTAX.md)。

#### 编程式：`Router.navigate()`

```typescript
import { Router } from '@angular/router';

constructor(private router: Router) {}

navigateToLink(link: string) {
  this.router.navigate([link], {
    queryParams: { password: 'pw4all' }   // 携带 query 参数
  });
}
```

#### 编程式：`Router.navigateByUrl()`

```typescript
this.router.navigateByUrl('/plan/1/introduction?password=pw4all');
```

| 方法 | 参数 | 适用场景 |
|------|------|---------|
| `navigate(['path', id])` | 数组 | 推荐，参数解耦 |
| `navigateByUrl('/path/1')` | 字符串 | URL 已经拼好 |

### 路由传参

#### 方式一：Query 参数（`?key=value`）

**发送：**
```typescript
this.router.navigate(['/wx-aplan'], { queryParams: { id: 1, name: 'tom' } });
```
或：
```html
<a [routerLink]="['/wx-aplan']" [queryParams]="{ id: 1, name: 'tom' }">链接</a>
```
URL：`/wx-aplan?id=1&name=tom`

**接收：**
```typescript
import { ActivatedRoute } from '@angular/router';

constructor(private route: ActivatedRoute) {
  this.route.queryParams.subscribe(params => {
    console.log(params['id'], params['name']);
  });
}
```

#### 方式二：动态路由参数（`/path/:id`）

**配置：**
```typescript
{ path: 'plan/:id', component: Plan }
```

**跳转：**
```typescript
this.router.navigate(['/plan', 1]);
// URL: /plan/1
```

**接收（项目实例 `class.ts`）：**
```typescript
import { ActivatedRoute } from '@angular/router';

interface classInfo {
  name?: string;
  type?: string;
}

export class Class {
  constructor(public router: ActivatedRoute) {
    this.router.params.subscribe((params: classInfo) => {
      console.log(params);   // { id: '1' }
    });
  }
}
```

### 动态路由

**定义：** 路径中带 `:参数名` 的路由，参数值是 URL 的一部分。

**项目实例：**
```typescript
{ path: 'plan/:id', component: Plan }
```
访问 `/plan/1`、`/plan/2` 都会渲染同一个 `Plan` 组件，仅参数不同。

**多个动态参数：**
```typescript
{ path: 'user/:userId/post/:postId', component: PostDetail }
// 访问：/user/100/post/55
```

**两种获取方式：**
```typescript
// 1. 订阅式（参数变化时会触发，推荐）
this.route.params.subscribe(params => {
  const id = params['id'];
});

// 2. 快照式（只读取一次，参数变化不会触发）
const id = this.route.snapshot.params['id'];
```

> ⚠️ 当从 `/plan/1` 跳到 `/plan/2`（同一组件，仅参数变化）时，组件**不会重新创建**，只有 `params` Observable 会发出新值。所以**优先用订阅式**。

### 路由嵌套

通过 `children` 配置子路由，子路由的内容渲染在**父组件的 `<router-outlet>`** 中。

**项目实例：**
```typescript
{
  path: 'plan/:id',
  component: Plan,
  children: [
    { path: 'introduction', component: Introduction }
  ]
}
```

**父组件 `plan.html` 必须放 `<router-outlet>`：**
```html
<h1>Plan {{ id }}</h1>
<nav>
  <a [routerLink]="['introduction']">介绍</a>   <!-- 相对路径 -->
</nav>

<!-- 子路由内容渲染在这里 -->
<router-outlet></router-outlet>
```

**访问效果：**

| URL | 渲染内容 |
|------|---------|
| `/plan/1` | 仅 `Plan` 组件 |
| `/plan/1/introduction` | `Plan` 组件 + 内嵌 `Introduction` 组件 |

### 路由进阶（拓展）

| 特性 | 用法 |
|------|------|
| 重定向 | `{ path: '', redirectTo: '/home', pathMatch: 'full' }` |
| 守卫 (Guard) | `canActivate: [authGuard]` 控制是否能进入路由 |
| 懒加载 | `loadComponent: () => import('./xxx').then(m => m.Xxx)` |
| 数据预解析 | `resolve: { user: userResolver }` 进入路由前预先获取数据 |

---

## 样式穿透 ::ng-deep / :host

### 问题背景：组件样式隔离

Angular 默认开启 **View Encapsulation（视图封装）**，每个组件的 CSS **只对自己生效**，不会影响子组件或第三方库的内部 DOM。

### 解决方案：`::ng-deep`

```less
// 在父组件的 less 文件中
::ng-deep .ant-btn {
  background-color: red;   // 这会影响所有 .ant-btn，包括其他组件的
}
```

⚠️ **慎用！** `::ng-deep` 会**穿透到全局**，污染其他组件。

### 推荐写法：`:host` + `::ng-deep`

```less
:host ::ng-deep .ant-btn {
  background-color: red;   // 只影响当前组件**及其子组件**内的 .ant-btn
}
```
- `:host`：选中当前组件的宿主元素（外壳）
- 加上 `:host` 后，`::ng-deep` 的影响范围被限制在当前组件子树内

### 何时用？

最常见的场景：**修改第三方 UI 库（如 NG-ZORRO、Angular Material）的内部样式**，因为这些库的样式都在它们自己的组件里，组件样式隔离会让普通选择器失效。

```less
// 项目示例：修改 nz-card 内部 padding
:host ::ng-deep .ant-card-body {
  padding: 12px !important;
}
```

### 替代方案

| 方案 | 优点 | 缺点 |
|------|------|------|
| `:host ::ng-deep` | 简单直接 | `::ng-deep` 已标记为 Deprecated（仍能用） |
| 关闭封装 `encapsulation: ViewEncapsulation.None` | 全开放 | 样式可能污染其他组件 |
| 全局样式（`styles.less`） | 一劳永逸 | 不适合局部定制 |
| CSS 变量（自定义属性） | 现代、推荐 | 需要库本身支持 |

```typescript
import { ViewEncapsulation } from '@angular/core';

@Component({
  encapsulation: ViewEncapsulation.None,  // 关闭封装
})
```

---

## 浏览器地址栏输入网页地址后发生了什么（面试题）

> 经典前端面试题，详见 [浏览器行为.md](./浏览器行为.md)。

### 简版回答（10 步）

1. **URL 解析**：识别协议、域名、端口、路径、查询参数
2. **DNS 解析**：浏览器缓存 → 系统缓存 → hosts 文件 → DNS 服务器递归查询，得到 IP
3. **建立 TCP 连接**：三次握手
4. **TLS / SSL 握手**（HTTPS）：协商加密套件、验证证书、生成对称密钥
5. **发送 HTTP 请求**：请求行 + 请求头 + 请求体
6. **服务器处理请求**：经过反向代理、应用服务器、数据库
7. **返回 HTTP 响应**：状态行 + 响应头 + 响应体
8. **浏览器解析渲染**：
   - 解析 HTML → DOM 树
   - 解析 CSS → CSSOM 树
   - 执行 JS（可能修改 DOM/CSSOM）
   - 合并为渲染树
   - 布局（Layout / Reflow）
   - 绘制（Paint）
   - 合成图层（Composite）
9. **加载子资源**：CSS / JS / 图片并行下载（JS 可能阻塞解析）
10. **触发事件**：`DOMContentLoaded` → `load`，连接根据 Keep-Alive 决定是否复用 / 关闭（四次挥手）

### 重点延伸

- **DNS 优化**：DNS 预解析、CDN
- **TCP 优化**：HTTP/2 多路复用，HTTP/3 (QUIC) 基于 UDP
- **TLS 优化**：会话恢复、TLS 1.3
- **渲染优化**：避免重排（Reflow）、合理使用 GPU 加速

---

## 总结：本项目用到的核心知识点速查

| 知识点 | 项目位置 | 核心 API / 语法 |
|--------|---------|----------------|
| Standalone 组件 | 所有组件 | `@Component({ imports: [...] })` |
| 路由配置 | `app.routes.ts` | `Routes`, `provideRouter` |
| 动态路由 | `plan/:id` | `:id` + `ActivatedRoute.params` |
| 路由嵌套 | `plan/:id` 下的 introduction | `children: [...]` |
| 父子通信 | Home ↔ Card | `@Input` / `@Output` |
| 模板引用变量 | `#child` | `#name`, `@ViewChild('name')` |
| 控制流语法 | `header.html` | `@for`, `@if` |
| 双向绑定 | 所有表单 | `[(ngModel)]` |
| 自定义管道 | `CountPipe` | `@Pipe`, `transform()` |
| 服务（共享数据） | `Count`, `ThemeService` | `@Injectable({providedIn: 'root'})` |
| 生命周期 | `Home`, `Header` | `ngOnInit`, `ngOnDestroy` |
| 主题切换 | `ThemeService` | `localStorage` + 动态切换 `<link>` |
| 样式架构 | `src/styles/themes/` | Less 变量 + `@import` + `includePaths` |

---

## 配套文档

- 📘 [ANGULAR_TEMPLATE_SYNTAX.md](./ANGULAR_TEMPLATE_SYNTAX.md) - 模板语法详解（属性绑定、事件绑定、控制流等）
- 📘 [浏览器行为.md](./浏览器行为.md) - 浏览器渲染流程、URL 输入后发生了什么
- 📘 [零碎语法.md](./零碎语法.md) - FormsModule、ReactiveForm、angular.json 详解、目录结构
