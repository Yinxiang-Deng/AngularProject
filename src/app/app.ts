import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GreetingComponent } from './examples/greeting/greeting.component';
import { Layout } from './layout/layout';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GreetingComponent, Layout],
  templateUrl: './app.html',
  styleUrl: './app.less'
})
export class App {
  protected readonly title = signal('AngularProject');

  // 处理来自子组件的事件
  onGreetingSent(message: string): void {
    console.log('收到问候:', message);
  }
}
