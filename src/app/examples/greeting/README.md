# Angular @Component 装饰器详解

## 📖 什么是 @Component?

`@Component` 是 Angular 中最重要的装饰器之一。它将一个普通的 TypeScript 类标记为 Angular 组件，并提供配置元数据来告诉 Angular 如何处理该组件。

## 🎯 核心概念

### 基本结构

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-my-component',    // 组件选择器
  standalone: true,                // 独立组件
  imports: [],                     // 依赖导入
  template: `<h1>Hello</h1>`,      // 模板
  styles: [`h1 { color: red; }`]   // 样式
})
export class MyComponent {
  // 组件类的属性和方法
}
```

## 📋 @Component 配置选项详解

### 1. selector (选择器) ⭐必需

定义组件在 HTML 模板中的使用方式。

```typescript
// 元素选择器（最常用）
selector: 'app-greeting'
// 使用: <app-greeting></app-greeting>

// 属性选择器
selector: '[app-greeting]'
// 使用: <div app-greeting></div>

// 类选择器
selector: '.app-greeting'
// 使用: <div class="app-greeting"></div>
```

**最佳实践**: 使用带有前缀的元素选择器（如 `app-`）以避免与 HTML 原生元素或第三方库冲突。

### 2. standalone (独立组件)

Angular 14+ 引入的特性，是现代 Angular 开发的推荐方式。

```typescript
standalone: true   // 独立组件，可以直接导入其他组件
standalone: false  // 传统方式，需要在 NgModule 中声明
```

### 3. imports (导入)

当 `standalone: true` 时使用，列出模板中需要使用的其他组件、指令或管道。

```typescript
imports: [
  CommonModule,        // 提供 *ngIf, *ngFor 等指令
  FormsModule,         // 提供双向绑定 [(ngModel)]
  OtherComponent,      // 其他自定义组件
  SomePipe             // 管道
]
```

### 4. template vs templateUrl (模板)

定义组件的 HTML 视图，二选一：

```typescript
// 内联模板 - 适合简单的 HTML
template: `
  <div>
    <h1>{{ title }}</h1>
    <p>内容</p>
  </div>
`

// 外部模板文件 - 适合复杂的 HTML
templateUrl: './my-component.html'
```

### 5. styles vs styleUrl vs styleUrls (样式)

定义组件的 CSS 样式：

```typescript
// 内联样式数组
styles: [`
  h1 { color: red; }
  .container { padding: 10px; }
`]

// 单个外部样式文件（Angular 17+）
styleUrl: './my-component.css'

// 多个外部样式文件数组
styleUrls: ['./my-component.css', './shared.css']
```

**注意**: 组件样式默认是封装的，只影响当前组件。

### 6. encapsulation (样式封装)

控制组件样式的作用范围：

```typescript
import { ViewEncapsulation } from '@angular/core';

@Component({
  encapsulation: ViewEncapsulation.Emulated  // 默认，模拟 Shadow DOM
  // ViewEncapsulation.ShadowDom  // 使用原生 Shadow DOM
  // ViewEncapsulation.None       // 无封装，样式全局生效
})
```

### 7. changeDetection (变更检测策略)

优化组件的变更检测性能：

```typescript
import { ChangeDetectionStrategy } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.Default  // 默认策略
  // ChangeDetectionStrategy.OnPush  // 仅在输入变化或事件触发时检测
})
```

### 8. providers (依赖注入提供者)

组件级别的依赖注入：

```typescript
@Component({
  providers: [MyService]  // 为该组件及其子组件提供服务实例
})
```

### 9. host (宿主元素绑定)

绑定宿主元素的属性、类、样式等：

```typescript
@Component({
  host: {
    'class': 'my-component',           // 添加 CSS 类
    '[class.active]': 'isActive',      // 条件类绑定
    '(click)': 'onClick($event)',      // 事件绑定
    '[attr.role]': '"button"'          // 属性绑定
  }
})
```

### 10. animations (动画)

定义组件动画：

```typescript
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  animations: [
    trigger('fadeInOut', [
      state('in', style({ opacity: 1 })),
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms ease-in')
      ])
    ])
  ]
})
```

## 🔗 组件通信

### @Input() - 父到子

```typescript
// 子组件
@Input() userName: string = '';

// 父组件模板
<app-greeting [userName]="'张三'"></app-greeting>
```

### @Output() - 子到父

```typescript
// 子组件
@Output() greetingSent = new EventEmitter<string>();

sendGreeting() {
  this.greetingSent.emit('Hello!');
}

// 父组件模板
<app-greeting (greetingSent)="onGreeting($event)"></app-greeting>
```

## 🚀 运行示例

1. 启动开发服务器：
```bash
ng serve
```

2. 打开浏览器访问 `http://localhost:4200`

3. 滚动到页面底部查看 `@Component` 装饰器示例

## 📁 文件结构

```
src/app/examples/greeting/
├── greeting.component.ts    # 组件代码（包含详细注释）
└── README.md               # 本文档
```

## 🎓 学习更多

- [Angular 官方文档 - 组件](https://angular.dev/guide/components)
- [Angular 官方教程](https://angular.dev/tutorials)
- [Angular Signals](https://angular.dev/guide/signals)