import { Component, Input, Output, EventEmitter, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * @Component 装饰器详解示例
 * 
 * @Component 是 Angular 中最重要的装饰器之一，它将一个普通的 TypeScript 类
 * 标记为 Angular 组件，并提供配置元数据来告诉 Angular 如何处理该组件。
 */
@Component({
  /**
   * selector (选择器)
   * -----------------
   * 定义组件在 HTML 模板中的使用方式。
   * 可以是:
   *   - 元素选择器: 'app-greeting' -> <app-greeting></app-greeting>
   *   - 属性选择器: '[app-greeting]' -> <div app-greeting></div>
   *   - 类选择器: '.app-greeting' -> <div class="app-greeting"></div>
   * 
   * 最佳实践: 使用带有前缀的元素选择器（如 'app-'）以避免与 HTML 原生元素或第三方库冲突
   */
  selector: 'app-greeting',

  /**
   * standalone (独立组件)
   * --------------------
   * Angular 14+ 引入的特性。
   * - true: 组件是独立的，可以直接导入其他组件/模块
   * - false: 组件必须在 NgModule 中声明（传统方式）
   * 
   * 独立组件是 Angular 推荐的现代开发方式
   */
  standalone: true,

  /**
   * imports (导入)
   * --------------
   * 当 standalone: true 时使用。
   * 列出该组件模板中需要使用的其他组件、指令或管道。
   * 
   * 示例: 如果模板中使用了 *ngIf, *ngFor 等指令，需要导入 CommonModule
   */
  imports: [CommonModule],

  /**
   * template vs templateUrl (模板)
   * ------------------------------
   * 定义组件的 HTML 视图。二选一：
   * 
   * 1. template: 内联模板，适合简单的 HTML
   *    template: '<h1>Hello</h1>'
   * 
   * 2. templateUrl: 外部模板文件路径，适合复杂的 HTML
   *    templateUrl: './greeting.component.html'
   * 
   * 这里使用内联模板作为示例
   */
  template: `
    <div class="greeting-card">
      <h2 class="greeting-title">{{ displayTitle() }}</h2>
      
      <!-- 使用 @if 控制流（Angular 17+） -->
      @if (showMessage()) {
        <p class="greeting-message">
          你好，<strong>{{ displayName() }}</strong>！欢迎来到 Angular 世界！
        </p>
      }
      
      <!-- 使用计算信号 -->
      <p class="greeting-info">
        消息长度: {{ messageLength() }} 个字符
      </p>
      
      <!-- 事件绑定示例 -->
      <div class="button-group">
        <button (click)="toggleMessage()">
          {{ showMessage() ? '隐藏' : '显示' }}消息
        </button>
        <button (click)="sayHello()">发送问候</button>
      </div>
      
      <!-- @for 循环示例（Angular 17+） -->
      @if (greetings().length > 0) {
        <ul class="greetings-list">
          @for (greeting of greetings(); track greeting.id) {
            <li>{{ greeting.text }} - {{ greeting.time }}</li>
          }
        </ul>
      }
    </div>
  `,

  /**
   * styles vs styleUrl vs styleUrls (样式)
   * -------------------------------------
   * 定义组件的 CSS 样式。可选项：
   * 
   * 1. styles: 内联样式数组
   *    styles: ['h1 { color: red; }']
   * 
   * 2. styleUrl: 单个外部样式文件（Angular 17+）
   *    styleUrl: './greeting.component.css'
   * 
   * 3. styleUrls: 多个外部样式文件数组
   *    styleUrls: ['./greeting.component.css', './shared.css']
   * 
   * 组件样式默认是封装的（只影响当前组件）
   */
  styles: [`
    .greeting-card {
      border: 2px solid #7702ff;
      border-radius: 12px;
      padding: 20px;
      margin: 16px;
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    
    .greeting-title {
      color: #7702ff;
      margin-bottom: 16px;
      font-size: 1.5rem;
    }
    
    .greeting-message {
      color: #333;
      font-size: 1.1rem;
      padding: 10px;
      background-color: rgba(255, 255, 255, 0.7);
      border-radius: 8px;
    }
    
    .greeting-info {
      color: #666;
      font-size: 0.9rem;
      margin-top: 10px;
    }
    
    .button-group {
      display: flex;
      gap: 10px;
      margin-top: 16px;
    }
    
    button {
      padding: 10px 20px;
      border: none;
      border-radius: 6px;
      background-color: #7702ff;
      color: white;
      cursor: pointer;
      font-size: 1rem;
      transition: background-color 0.3s ease;
    }
    
    button:hover {
      background-color: #5c01cc;
    }
    
    .greetings-list {
      margin-top: 16px;
      padding: 10px;
      background-color: rgba(255, 255, 255, 0.9);
      border-radius: 8px;
      list-style-type: none;
    }
    
    .greetings-list li {
      padding: 8px;
      border-bottom: 1px solid #eee;
    }
    
    .greetings-list li:last-child {
      border-bottom: none;
    }
  `]

  /**
   * 其他常用的 @Component 配置选项：
   * 
   * encapsulation: ViewEncapsulation.Emulated (默认)
   *   - Emulated: 模拟 Shadow DOM（默认，推荐）
   *   - ShadowDom: 使用原生 Shadow DOM
   *   - None: 无封装，样式全局生效
   * 
   * changeDetection: ChangeDetectionStrategy.Default
   *   - Default: 默认检测策略
   *   - OnPush: 仅在输入变化或事件触发时检测（性能优化）
   * 
   * providers: []
   *   - 组件级别的依赖注入提供者
   * 
   * host: {}
   *   - 绑定宿主元素的属性、类、样式等
   * 
   * animations: []
   *   - 组件动画定义
   */
})
export class GreetingComponent {
  /**
   * @Input() - 输入属性
   * -------------------
   * 允许父组件向子组件传递数据
   * 
   * 使用方式:
   * <app-greeting [userName]="'张三'" [cardTitle]="'欢迎页面'"></app-greeting>
   * 
   * Angular 17+ 推荐使用 signal 作为输入
   */
  @Input() set userName(value: string) {
    this._userName.set(value);
  }
  
  @Input() set cardTitle(value: string) {
    this._cardTitle.set(value);
  }

  /**
   * @Output() - 输出属性
   * --------------------
   * 允许子组件向父组件发送事件
   * 
   * 使用方式:
   * <app-greeting (greetingSent)="onGreeting($event)"></app-greeting>
   */
  @Output() greetingSent = new EventEmitter<string>();

  // 内部状态使用 signals（Angular 16+ 响应式原语）
  private _userName = signal('访客');
  private _cardTitle = signal('问候组件示例');
  
  // 公开的只读 signals 供模板使用
  protected readonly displayName = this._userName.asReadonly();
  protected readonly displayTitle = this._cardTitle.asReadonly();
  
  // 组件内部状态
  protected readonly showMessage = signal(true);
  protected readonly greetings = signal<{ id: number; text: string; time: string }[]>([]);
  
  private greetingId = 0;

  /**
   * computed() - 计算信号
   * ---------------------
   * 基于其他信号自动计算的派生值
   * 当依赖的信号变化时自动更新
   */
  protected readonly messageLength = computed(() => {
    const message = `你好，${this.displayName()}！欢迎来到 Angular 世界！`;
    return message.length;
  });

  /**
   * 组件方法
   * --------
   * 处理用户交互和业务逻辑
   */
  toggleMessage(): void {
    this.showMessage.update(value => !value);
  }

  sayHello(): void {
    const greeting = {
      id: ++this.greetingId,
      text: `向 ${this.displayName()} 问好`,
      time: new Date().toLocaleTimeString()
    };
    
    // 更新问候列表
    this.greetings.update(list => [...list, greeting]);
    
    // 向父组件发送事件
    this.greetingSent.emit(greeting.text);
  }
}