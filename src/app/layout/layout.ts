import { Footer } from './footer/footer';
import { Component } from '@angular/core';
import { Header } from './header/header';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzDropdownModule } from 'ng-zorro-antd/dropdown';
import { NgTemplateOutlet } from '@angular/common';


@Component({
  selector: 'app-layout',
  imports: [Header, Footer,NzLayoutModule, NzDropdownModule, NgTemplateOutlet],
  templateUrl: './layout.html',
  styleUrl: './layout.less',
})
export class Layout {
  classobj:object = {
    name:"微信小程序课程",
    teacher:"yinxiang",
    link:"https://angular.dev/tutorials/learn-angular/2-updating-the-component-class"
  };

  date=new Date();
}
