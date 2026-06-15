# Angular 模板语法详解

## 目录
1. [属性绑定 `[]`](#1-属性绑定-)
2. [事件绑定 `()`](#2-事件绑定-)
3. [双向绑定 `[()]`](#3-双向绑定-)
4. [插值表达式 `{{}}`](#4-插值表达式-)
5. [模板引用变量 `#`](#5-模板引用变量-)
6. [控制流语法 `@`](#6-控制流语法--angular-17)
7. [结构型指令 `*`](#7-结构型指令-)
8. [属性型指令](#8-属性型指令)

---

## 1. 属性绑定 `[]`

**方向：组件 → 模板（单向，数据流向 DOM）**

属性绑定用于将组件中的数据传递给 DOM 元素的属性、HTML 属性、CSS 类或样式。

### 1.1 DOM 属性绑定

```html
<!-- 绑定到 DOM 属性 -->
<img [src]="imageUrl">
<button [disabled]="isDisabled">提交</button>
<input [value]="userName">

<!-- 项目实例 header.html -->
<a [routerLink]="item.link">{{item.name}}</a>
<nz-avatar [nzSize]="40" />
<a [nzDropdownMenu]="menu">下拉菜单</a>
```

**组件代码：**
```typescript
export class MyComponent {
  imageUrl = '/images/logo.png';
  isDisabled = false;
  userName = '张三';
}
```

**注意：DOM 属性 vs HTML 属性**
- DOM 属性是 JavaScript 对象的属性，可以动态变化
- HTML 属性是 HTML 标签上的属性，只是初始值

### 1.2 HTML Attribute 绑定 `[attr.xxx]`

浏览器解析 HTML 时，会把大部分 HTML attribute 映射成 DOM property，但是不是所有 attribute 都有对应的 property。
当 DOM 属性不存在时，Angular 没法赋值, 就需使用 `attr.` 前缀绑定并直接操作 HTML 属性：

```html
<!-- 绑定无对应 DOM 属性的 HTML 属性 -->
<td [attr.colspan]="columnSpan">合并单元格</td>
<button [attr.aria-label]="buttonLabel">无障碍按钮</button>
<div [attr.data-id]="itemId">自定义数据属性</div>

<!-- SVG 属性（SVG 没有对应的 DOM 属性）-->
<svg>
  <circle [attr.cx]="x" [attr.cy]="y" [attr.r]="radius" />
</svg>

<!-- 自定义data属性（没有 data-id 这个 DOM property）-->
<div [attr.data-id]="userId"></div>
```

如何快速判断：
可以在浏览器控制台测试, 如果 `'属性名' in 元素` 返回 `false`，就说明 DOM property 不存在，必须使用 `[attr.xxx]`。

```javascript
const btn = document.querySelector('button');
console.log('disabled' in btn);     // true → 有 DOM property，可用 [disabled]
console.log('aria-label' in btn);   // false → 无 DOM property，必须用 [attr.aria-label]
console.log('data-id' in btn);      // false → 必须用 [attr.data-id]
```

### 1.3 CSS 类绑定 `[class.xxx]`

```html
<!-- 单个类的条件绑定 -->
<div [class.active]="isActive">激活状态时添加 active 类</div>
<div [class.error]="hasError">有错误时添加 error 类</div>
<li [class.selected]="item === selectedItem">选中项</li>

<!-- 多个类同时绑定 -->
<div [class]="classExpression">
  <!-- classExpression 可以是：
       - 字符串: 'class1 class2'
       - 数组: ['class1', 'class2']
       - 对象: { class1: true, class2: false }
  -->
</div>

<!-- 项目实例 -->
<a [routerLink]="item.link" routerLinkActive="router-link-active">
  <!-- 当路由激活时，自动添加 router-link-active 类 -->
</a>
```

**组件代码：**
```typescript
export class MyComponent {
  isActive = true;
  hasError = false;
  
  // 对象方式
  classExpression = {
    'active': this.isActive,
    'disabled': !this.isActive,
    'highlight': true
  };
}
```

### 1.4 样式绑定 `[style.xxx]`

```html
<!-- 单个样式绑定 -->
<div [style.color]="textColor">彩色文字</div>
<div [style.font-size.px]="fontSize">指定单位</div>
<div [style.font-size.em]="fontSizeEm">使用 em 单位</div>
<div [style.background-color]="bgColor">背景色</div>

<!-- 多个样式同时绑定 -->
<div [style]="styleExpression">
  <!-- styleExpression 可以是：
       - 字符串: 'color: red; font-size: 14px'
       - 对象: { color: 'red', fontSize: '14px' }
  -->
</div>

<!-- 条件样式 -->
<div [style.display]="isVisible ? 'block' : 'none'">条件显示</div>
```

**组件代码：**
```typescript
export class MyComponent {
  textColor = '#7702ff';
  fontSize = 16;
  fontSizeEm = 1.2;
  bgColor = 'rgba(255, 255, 255, 0.9)';
  isVisible = true;
  
  styleExpression = {
    'color': this.textColor,
    'font-size': '16px',
    'font-weight': 'bold'
  };
}
```

### 1.5 属性绑定的不同写法

```html
<!-- 标准写法 -->
<img [src]="imageUrl">

<!-- 等价的 bind- 前缀写法（不常用）-->
<img bind-src="imageUrl">

<!-- 静态值不需要绑定 -->
<img src="/images/logo.png">

<!-- 字符串插值也可以用于属性（但不推荐用于非字符串属性）-->
<img src="{{imageUrl}}">
```

---

## 2. 事件绑定 `()`

**方向：模板 → 组件（单向，用户操作触发组件方法）**

事件绑定用于监听用户操作（点击、输入、鼠标移动等）并调用组件方法。

### 2.1 基础事件绑定

```html
<!-- 点击事件 -->
<button (click)="onClick()">点击我</button>
<button (click)="handleClick()">处理点击</button>

<!-- 项目实例 header.html -->
<li nz-menu-item (click)="changeTheme('default')">default theme</li>
<li nz-menu-item (click)="changeTheme('dark')">dark theme</li>

<!-- 项目实例 greeting.component.ts -->
<button (click)="toggleMessage()">切换消息</button>
<button (click)="sayHello()">发送问候</button>
```

### 2.2 传递事件对象 `$event`

```html
<!-- 传递原生 DOM 事件对象 -->
<input (input)="onInput($event)">
<input (keyup)="onKeyUp($event)">
<button (click)="onClick($event)">点击</button>

<!-- 获取输入值 -->
<input (input)="onInput($event)" placeholder="输入内容">
```

**组件代码：**
```typescript
export class MyComponent {
  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    console.log('输入值:', input.value);
  }
  
  onKeyUp(event: KeyboardEvent): void {
    console.log('按下的键:', event.key);
    if (event.key === 'Enter') {
      this.submit();
    }
  }
  
  onClick(event: MouseEvent): void {
    console.log('点击位置:', event.clientX, event.clientY);
    event.preventDefault(); // 阻止默认行为
    event.stopPropagation(); // 阻止事件冒泡
  }
}
```

### 2.3 常用 DOM 事件

```html
<!-- 鼠标事件 -->
<div (click)="onClick()">点击</div>
<div (dblclick)="onDoubleClick()">双击</div>
<div (mouseenter)="onMouseEnter()">鼠标进入</div>
<div (mouseleave)="onMouseLeave()">鼠标离开</div>
<div (mousemove)="onMouseMove($event)">鼠标移动</div>
<div (mousedown)="onMouseDown()">鼠标按下</div>
<div (mouseup)="onMouseUp()">鼠标松开</div>
<div (contextmenu)="onRightClick($event)">右键菜单</div>

<!-- 键盘事件 -->
<input (keydown)="onKeyDown($event)">
<input (keyup)="onKeyUp($event)">
<input (keypress)="onKeyPress($event)">

<!-- 特定按键事件 -->
<input (keyup.enter)="onEnter()">
<input (keyup.escape)="onEscape()">
<input (keyup.space)="onSpace()">
<input (keydown.control.s)="onSave($event)">
<input (keydown.shift.tab)="onShiftTab()">

<!-- 表单事件 -->
<input (focus)="onFocus()">
<input (blur)="onBlur()">
<input (input)="onInput($event)">
<input (change)="onChange($event)">
<form (submit)="onSubmit($event)">
<form (reset)="onReset()">

<!-- 其他事件 -->
<div (scroll)="onScroll($event)">滚动</div>
<img (load)="onImageLoad()">
<img (error)="onImageError()">
<div (dragstart)="onDragStart($event)">拖拽开始</div>
<div (drop)="onDrop($event)">放置</div>
```

### 2.4 自定义事件（父子组件通信）

**子组件定义输出事件：**
```typescript
// greeting.component.ts
import { Output, EventEmitter } from '@angular/core';

export class GreetingComponent {
  @Output() greetingSent = new EventEmitter<string>();
  @Output() itemSelected = new EventEmitter<{id: number, name: string}>();
  
  sayHello(): void {
    this.greetingSent.emit('Hello World!');
  }
  
  selectItem(item: {id: number, name: string}): void {
    this.itemSelected.emit(item);
  }
}
```

**父组件监听事件：**
```html
<!-- 父组件模板 -->
<app-greeting 
  (greetingSent)="onGreeting($event)"
  (itemSelected)="onItemSelected($event)">
</app-greeting>
```

```typescript
// 父组件
export class ParentComponent {
  onGreeting(message: string): void {
    console.log('收到问候:', message);
  }
  
  onItemSelected(item: {id: number, name: string}): void {
    console.log('选中项:', item);
  }
}
```

### 2.5 事件绑定的其他写法

```html
<!-- 标准写法 -->
<button (click)="onClick()">点击</button>

<!-- on- 前缀写法（不常用）-->
<button on-click="onClick()">点击</button>
```

---

## 3. 双向绑定 `[()]`

**方向：组件 ⇄ 模板（双向同步）**

双向绑定是属性绑定 `[]` 和事件绑定 `()` 的组合，也被称为 **"香蕉盒子"** 语法（banana in a box）。

### 3.1 ngModel 双向绑定（获取表单数据）

最常见的用途就是**获取表单数据**——把输入框的值实时绑定到组件变量上。

**步骤 1：引入 `FormsModule`**

```typescript
import { FormsModule } from '@angular/forms';

@Component({
  // ...
  imports: [FormsModule],
})
```

**步骤 2：在表单元素上加 `[(ngModel)]`，把值绑定到变量**

```html
<input id="framework" type="text" [(ngModel)]="favoriteFramework" />
<p>你输入的是：{{ favoriteFramework }}</p>
```

组件中只需声明 `favoriteFramework = ''`，输入框的内容就会**双向同步**到这个变量。

> 💡 这是非响应式表单（Template-Driven Form）的最简用法。如果有复杂校验需求，请用 `ReactiveFormsModule`，详见本仓库 [`零碎语法.md` - reactiveForm](./零碎语法.md)。

### 3.1.1 更多表单元素示例

```html
<!-- 需要导入 FormsModule -->
<input [(ngModel)]="password" type="password">
<textarea [(ngModel)]="description"></textarea>
<select [(ngModel)]="selectedOption">
  <option value="a">选项 A</option>
  <option value="b">选项 B</option>
</select>
<input type="checkbox" [(ngModel)]="isChecked">
```

**组件代码：**
```typescript
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule], // 必须导入
  // ...
})
export class MyComponent {
  username = '';
  password = '';
  description = '';
  selectedOption = 'a';
  isChecked = false;
}
```

### 3.2 双向绑定的展开形式

`[(ngModel)]` 实际上是语法糖，等价于：

```html
<!-- 双向绑定 -->
<input [(ngModel)]="username">

<!-- 等价于以下展开形式 -->
<input [ngModel]="username" (ngModelChange)="username = $event">

<!-- 更详细的等价形式 -->
<input [value]="username" (input)="username = $event.target.value">
```

### 3.3 自定义双向绑定

创建自定义组件的双向绑定需要遵循命名约定：`xxx` + `xxxChange`

**子组件：**
```typescript
import { Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <button (click)="decrement()">-</button>
    <span>{{ count }}</span>
    <button (click)="increment()">+</button>
  `
})
export class CounterComponent {
  @Input() count = 0;
  @Output() countChange = new EventEmitter<number>();
  
  increment(): void {
    this.count++;
    this.countChange.emit(this.count);
  }
  
  decrement(): void {
    this.count--;
    this.countChange.emit(this.count);
  }
}
```

**父组件使用：**
```html
<!-- 使用双向绑定 -->
<app-counter [(count)]="myCount"></app-counter>
<p>当前计数: {{ myCount }}</p>

<!-- 等价的展开形式 -->
<app-counter [count]="myCount" (countChange)="myCount = $event"></app-counter>
```

### 3.4 使用 Signals 的双向绑定 (Angular 17+)

```typescript
import { signal, model } from '@angular/core';

@Component({
  selector: 'app-modern-counter',
  template: `
    <button (click)="decrement()">-</button>
    <span>{{ count() }}</span>
    <button (click)="increment()">+</button>
  `
})
export class ModernCounterComponent {
  // model() 创建可双向绑定的 signal
  count = model(0);
  
  increment(): void {
    this.count.update(v => v + 1);
  }
  
  decrement(): void {
    this.count.update(v => v - 1);
  }
}
```

---

## 4. 插值表达式 `{{}}`

**方向：组件 → 模板（将数据显示为文本）**

### 4.1 基础插值

```html
<!-- 显示组件属性 -->
<h1>{{ title }}</h1>
<p>欢迎，{{ userName }}！</p>

<!-- 项目实例 -->
<li nz-menu-item>{{ subItem.name }}</li>
<a>{{ item.name }}</a>
```

### 4.2 表达式计算

```html
<!-- 数学运算 -->
<p>总价: {{ price * quantity }}</p>
<p>折扣价: {{ price * 0.8 }}</p>

<!-- 字符串操作 -->
<p>全名: {{ firstName + ' ' + lastName }}</p>
<p>消息: {{ 'Hello, ' + userName + '!' }}</p>

<!-- 三元运算符 -->
<p>状态: {{ isActive ? '激活' : '未激活' }}</p>
<button>{{ showMessage() ? '隐藏' : '显示' }}消息</button>

<!-- 调用方法 -->
<p>消息长度: {{ messageLength() }} 个字符</p>
<p>格式化日期: {{ formatDate(today) }}</p>

<!-- 访问数组/对象 -->
<p>第一项: {{ items[0] }}</p>
<p>用户名: {{ user.name }}</p>
<p>嵌套属性: {{ user?.address?.city }}</p>

<!-- 使用管道 -->
<p>大写: {{ name | uppercase }}</p>
<p>日期: {{ today | date:'yyyy-MM-dd' }}</p>
<p>货币: {{ price | currency:'CNY' }}</p>
```

### 4.3 安全导航操作符 `?.`

```html
<!-- 防止 null/undefined 错误 -->
<p>城市: {{ user?.address?.city }}</p>
<p>名字: {{ user?.profile?.name ?? '未知' }}</p>

<!-- 数组安全访问 -->
<p>第一项: {{ items?.[0]?.name }}</p>
```

### 4.4 插值的限制

```html
<!-- ❌ 不能使用的表达式 -->
{{ x = 1 }}           <!-- 赋值 -->
{{ i++ }}             <!-- 自增 -->
{{ new Date() }}      <!-- new 操作符 -->
{{ JSON.stringify() }} <!-- 全局对象 -->
{{ if(x) {} }}        <!-- 控制语句 -->

<!-- ✅ 应该这样做 -->
{{ getValue() }}      <!-- 调用方法返回值 -->
{{ formatData(x) }}   <!-- 在方法中处理逻辑 -->
```

---

## 5. 模板引用变量 `#`

模板引用变量用于在模板中获取对 DOM 元素、组件或指令的引用。

### 5.1 引用 DOM 元素

```html
<!-- 引用 input 元素 -->
<input #nameInput type="text" placeholder="输入名字">
<button (click)="greet(nameInput.value)">问候</button>
<button (click)="nameInput.focus()">聚焦输入框</button>

<!-- 引用任意元素 -->
<div #myDiv>这是一个 div</div>
<p>div 的内容: {{ myDiv.textContent }}</p>

<!-- 引用多个元素 -->
<input #firstName placeholder="名">
<input #lastName placeholder="姓">
<p>全名: {{ firstName.value }} {{ lastName.value }}</p>
```

### 5.2 引用组件

```html
<!-- 引用子组件实例 -->
<app-counter #counter></app-counter>
<button (click)="counter.increment()">外部增加</button>
<button (click)="counter.reset()">重置</button>
<p>当前值: {{ counter.count }}</p>
```

### 5.3 引用指令

```html
<!-- 项目实例 header.html -->
<nz-dropdown-menu #menu="nzDropdownMenu">
  <ul nz-menu nzSelectable>
    <li nz-menu-item>菜单项</li>
  </ul>
</nz-dropdown-menu>
<a nz-dropdown [nzDropdownMenu]="menu">下拉菜单</a>

<nz-dropdown-menu #theme="nzDropdownMenu">
  <ul nz-menu nzSelectable>
    <li nz-menu-item (click)="changeTheme('default')">默认主题</li>
    <li nz-menu-item (click)="changeTheme('dark')">暗色主题</li>
  </ul>
</nz-dropdown-menu>
```

### 5.4 引用 ngForm

```html
<!-- 引用表单指令 -->
<form #myForm="ngForm" (ngSubmit)="onSubmit(myForm)">
  <input name="email" ngModel required email>
  <input name="password" ngModel required minlength="6">
  
  <p *ngIf="myForm.invalid">表单无效</p>
  <button [disabled]="myForm.invalid">提交</button>
</form>

<!-- 引用单个表单控件 -->
<input name="email" ngModel required email #emailInput="ngModel">
<p *ngIf="emailInput.invalid && emailInput.touched">
  请输入有效的邮箱
</p>
```

### 5.5 在组件类中访问模板引用

```typescript
import { ViewChild, ElementRef, AfterViewInit } from '@angular/core';

@Component({...})
export class MyComponent implements AfterViewInit {
  @ViewChild('nameInput') nameInput!: ElementRef<HTMLInputElement>;
  @ViewChild('counter') counterComponent!: CounterComponent;
  
  ngAfterViewInit(): void {
    // 在视图初始化后访问
    console.log(this.nameInput.nativeElement.value);
    this.counterComponent.reset();
  }
  
  focusInput(): void {
    this.nameInput.nativeElement.focus();
  }
}
```

---

## 6. 控制流语法 `@` (Angular 17+)

Angular 17 引入了新的内置控制流语法，更简洁、类型安全，且性能更好。

### 6.1 `@if` - 条件渲染

```html
<!-- 基础用法 -->
@if (isLoggedIn) {
  <p>欢迎回来！</p>
}

<!-- if-else -->
@if (user) {
  <p>你好，{{ user.name }}！</p>
} @else {
  <p>请登录</p>
}

<!-- if-else if-else -->
@if (status === 'loading') {
  <p>加载中...</p>
} @else if (status === 'error') {
  <p>加载失败</p>
} @else if (status === 'empty') {
  <p>暂无数据</p>
} @else {
  <p>数据加载成功</p>
}

<!-- 项目实例 header.html -->
@if (item.list) {
  <a nz-dropdown [nzDropdownMenu]="menu" class="menu-title">
    {{ item.name }}
  </a>
} @else {
  <a class="menu-title">{{ item.name }}</a>
}

<!-- 项目实例 greeting.component.ts -->
@if (showMessage()) {
  <p class="greeting-message">
    你好，<strong>{{ displayName() }}</strong>！
  </p>
}

@if (greetings().length > 0) {
  <ul class="greetings-list">
    <!-- 内容 -->
  </ul>
}
```

### 6.2 `@for` - 循环渲染

```html
<!-- 基础用法（必须有 track）-->
@for (item of items; track item.id) {
  <li>{{ item.name }}</li>
}

<!-- 项目实例 header.html -->
@for (item of menuList; track item.name) {
  <a [routerLink]="item.link">{{ item.name }}</a>
}

@for (subItem of item.list; track subItem.name) {
  <li nz-menu-item>{{ subItem.name }}</li>
}

<!-- 项目实例 greeting.component.ts -->
@for (greeting of greetings(); track greeting.id) {
  <li>{{ greeting.text }} - {{ greeting.time }}</li>
}

<!-- 使用索引 -->
@for (item of items; track item.id; let i = $index) {
  <li>{{ i + 1 }}. {{ item.name }}</li>
}

<!-- 所有可用的上下文变量 -->
@for (item of items; track item.id; 
      let i = $index; 
      let first = $first; 
      let last = $last;
      let even = $even;
      let odd = $odd;
      let count = $count) {
  <li [class.first]="first" 
      [class.last]="last"
      [class.even]="even"
      [class.odd]="odd">
    {{ i + 1 }}/{{ count }}: {{ item.name }}
  </li>
}

<!-- @empty 处理空数组 -->
@for (item of items; track item.id) {
  <li>{{ item.name }}</li>
} @empty {
  <li>列表为空</li>
}
```

### 6.3 `@switch` - 多条件分支

```html
@switch (status) {
  @case ('loading') {
    <div class="spinner">加载中...</div>
  }
  @case ('error') {
    <div class="error">加载失败</div>
  }
  @case ('success') {
    <div class="content">{{ data }}</div>
  }
  @default {
    <div>未知状态</div>
  }
}

<!-- 实际示例：用户角色 -->
@switch (user.role) {
  @case ('admin') {
    <admin-dashboard />
  }
  @case ('editor') {
    <editor-panel />
  }
  @case ('viewer') {
    <viewer-page />
  }
  @default {
    <guest-page />
  }
}
```

### 6.4 `@defer` - 延迟加载 (Angular 17+)

```html
<!-- 基础延迟加载 -->
@defer {
  <heavy-component />
}

<!-- 带占位符 -->
@defer {
  <heavy-component />
} @placeholder {
  <p>即将加载...</p>
} @loading {
  <p>加载中...</p>
} @error {
  <p>加载失败</p>
}

<!-- 触发条件 -->
@defer (on viewport) {
  <!-- 进入视口时加载 -->
  <lazy-component />
}

@defer (on interaction) {
  <!-- 用户交互时加载 -->
  <interactive-component />
}

@defer (on hover) {
  <!-- 鼠标悬停时加载 -->
  <hover-component />
}

@defer (on idle) {
  <!-- 浏览器空闲时加载 -->
  <idle-component />
}

@defer (on timer(2000)) {
  <!-- 2秒后加载 -->
  <delayed-component />
}

@defer (when condition) {
  <!-- 条件为真时加载 -->
  <conditional-component />
}

<!-- 组合条件 -->
@defer (on viewport; prefetch on idle) {
  <smart-component />
} @placeholder (minimum 500ms) {
  <skeleton-loader />
} @loading (after 100ms; minimum 1s) {
  <spinner />
}
```

---

## 7. 结构型指令 `*`

结构型指令通过添加或删除 DOM 元素来改变 DOM 结构。

### 7.1 `*ngIf` - 条件渲染（旧语法）

```html
<!-- 基础用法 -->
<p *ngIf="isVisible">这段文字可见</p>

<!-- if-else -->
<div *ngIf="isLoggedIn; else loginBlock">
  欢迎回来！
</div>
<ng-template #loginBlock>
  <p>请登录</p>
</ng-template>

<!-- if-then-else -->
<div *ngIf="condition; then thenBlock else elseBlock"></div>
<ng-template #thenBlock>条件为真时显示</ng-template>
<ng-template #elseBlock>条件为假时显示</ng-template>

<!-- 保存结果到变量 -->
<div *ngIf="user$ | async as user">
  {{ user.name }}
</div>

<!-- 项目实例（注释中的旧写法）-->
<a *ngIf="item.list else onlyShowItemName">
  {{ item.name }}
</a>
<ng-template #onlyShowItemName>
  <a>{{ item.name }}</a>
</ng-template>
```

### 7.2 `*ngFor` - 循环渲染（旧语法）

```html
<!-- 基础用法 -->
<li *ngFor="let item of items">{{ item.name }}</li>

<!-- 项目实例（注释中的旧写法）-->
<ng-container *ngFor="let item of menuList">
  <a>{{ item.name }}</a>
</ng-container>

<li nz-menu-item *ngFor="let subItem of item.list">
  {{ subItem.name }}
</li>

<!-- 使用索引 -->
<li *ngFor="let item of items; let i = index">
  {{ i + 1 }}. {{ item.name }}
</li>

<!-- 所有上下文变量 -->
<li *ngFor="let item of items; 
            let i = index; 
            let first = first; 
            let last = last;
            let even = even;
            let odd = odd;
            trackBy: trackByFn">
  {{ item.name }}
</li>

<!-- trackBy 函数（组件中定义）-->
```

```typescript
trackByFn(index: number, item: any): number {
  return item.id;
}
```

### 7.3 `*ngSwitch` - 多条件分支（旧语法）

```html
<div [ngSwitch]="status">
  <p *ngSwitchCase="'loading'">加载中...</p>
  <p *ngSwitchCase="'error'">加载失败</p>
  <p *ngSwitchCase="'success'">{{ data }}</p>
  <p *ngSwitchDefault>未知状态</p>
</div>
```

### 7.4 `ng-container` 和 `ng-template`

```html
<!-- ng-container: 不渲染到 DOM 的容器 -->
<ng-container *ngIf="condition">
  <p>段落1</p>
  <p>段落2</p>
</ng-container>

<!-- ng-template: 定义可复用的模板片段 -->
<ng-template #myTemplate let-name="name" let-age="age">
  <p>姓名: {{ name }}, 年龄: {{ age }}</p>
</ng-template>

<!-- 使用 ngTemplateOutlet 渲染模板 -->
<ng-container *ngTemplateOutlet="myTemplate; context: {name: '张三', age: 25}">
</ng-container>
```

---

## 8. 属性型指令

属性型指令改变元素的外观或行为，不改变 DOM 结构。

### 8.1 `ngClass` - 动态类

```html
<!-- 字符串 -->
<div [ngClass]="'class1 class2'">...</div>

<!-- 数组 -->
<div [ngClass]="['class1', 'class2']">...</div>

<!-- 对象（推荐）-->
<div [ngClass]="{
  'active': isActive,
  'disabled': isDisabled,
  'highlight': isHighlighted
}">...</div>

<!-- 混合使用 -->
<div [ngClass]="['base-class', {'active': isActive}]">...</div>
```

### 8.2 `ngStyle` - 动态样式

```html
<!-- 对象方式 -->
<div [ngStyle]="{
  'color': textColor,
  'font-size.px': fontSize,
  'background-color': isActive ? 'green' : 'red'
}">...</div>

<!-- 使用方法返回样式对象 -->
<div [ngStyle]="getStyles()">...</div>
```

### 8.3 `ngModel` - 表单绑定

```html
<!-- 需要导入 FormsModule -->
<input [(ngModel)]="username">

<!-- 配合表单验证 -->
<input [(ngModel)]="email" 
       name="email" 
       required 
       email 
       #emailModel="ngModel">
<p *ngIf="emailModel.invalid && emailModel.touched">
  请输入有效邮箱
</p>
```

---

## 总结对照表

| 语法 | 名称 | 数据流向 | 常见用途 |
|------|------|---------|---------|
| `[property]="value"` | 属性绑定 | 组件 → DOM | 传递数据给 DOM/组件 |
| `(event)="handler()"` | 事件绑定 | DOM → 组件 | 响应用户操作 |
| `[(ngModel)]="value"` | 双向绑定 | 组件 ⇄ DOM | 表单输入同步 |
| `{{ expression }}` | 插值 | 组件 → DOM | 显示文本 |
| `#variable` | 模板引用 | - | 引用元素/组件/指令 |
| `@if`, `@for`, `@switch` | 控制流 (v17+) | - | 条件/循环渲染 |
| `*ngIf`, `*ngFor` | 结构指令 | - | 条件/循环渲染（旧） |
| `[ngClass]`, `[ngStyle]` | 属性指令 | 组件 → DOM | 动态类/样式 |

## 记忆口诀

```
方括号入，圆括号出
双向香蕉盒子装
花括号显示文本
井号引用存变量
@符控制新语法
星号结构老写法
