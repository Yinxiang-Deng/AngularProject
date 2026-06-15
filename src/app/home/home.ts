import { Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { NzCarouselModule } from 'ng-zorro-antd/carousel';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzSegmentedModule } from 'ng-zorro-antd/segmented';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { FormsModule } from '@angular/forms';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzFlexModule } from 'ng-zorro-antd/flex';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { Card } from '../component/card/card';
import { Count } from '../services/count';
import { CommonModule } from '@angular/common';
import { CountPipe } from '../component/pipe/count-pipe';


@Component({
  selector: 'app-home',
  imports: [NzCarouselModule, NzButtonModule, NzSegmentedModule, NzGridModule, FormsModule, NzCardModule, NzFlexModule, NzIconModule, Card, CommonModule, CountPipe],
  templateUrl: './home.html',
  styleUrl: './home.less',
})
export class Home {
  // 配置访问子组件
  // @ViewChild(Card) child!: Card;
  // @ViewChildren('child') child!: QueryList<ElementRef>;

  list = [
    { src: 'images/carousel/IMG_1.PNG' },
    { src: 'images/carousel/IMG_2.JPG' },
    { src: 'images/carousel/IMG_3.JPG' },
    { src: 'images/carousel/IMG_4.JPG' },
    { src: 'images/carousel/IMG_5.jpg' },
    { src: 'images/carousel/IMG_6.JPG' },
  ]

  courseList = [
    {
      type: '全部课程',
      link: '/course/explore?filter%5Btype%5D=all&filter%5Bprice%5D=all&filter%5BcurrentLevelId%5D=all&orderBy=studentNum',
      children: [
        {
          name: 'Unity最全最完整的零基础入门教程-Luna\'s Fantasy（露娜的大冒险）',
          url: 'https://www.sikiedu.com/files/course/2023/08-02/142256046fe1999314.jpg',
          count: 17882,
          comments: 88,
          isFree: true
        },
        {
          name: 'Unity版植物大战僵尸：游戏制作完全指南',
          url: 'https://www.sikiedu.com/files/course/2023/12-22/1038113a58c4010564.png',
          count: 12841,
          comments: 20,
          isFree: true
        },
        {
          name: '制作一个简单的RPG游戏-基于Unity2023',
          url: 'https://www.sikiedu.com/files/course/2023/12-15/150333596175964200.png',
          count: 10653,
          comments: 9,
          isFree: true
        },
        {
          name: '零基础精通Unity数字孪生-智慧城市系统-第一季',
          url: 'https://www.sikiedu.com/files/course/2024/08-26/153453d4bd2c886091.png',
          count: 4306,
          comments: 12,
          isFree: true
        }
      ]
    },
    {
      type: 'Unity',
      link: '/classroom/5/introduction',
      children: [
        {
          name: 'Unity最全最完整的零基础入门教程-Luna\'s Fantasy（露娜的大冒险）',
          url: 'https://www.sikiedu.com/files/course/2023/08-02/142256046fe1999314.jpg',
          count: 17882,
          comments: 88,
          isFree: true
        },
        {
          name: 'Unity版植物大战僵尸：游戏制作完全指南',
          url: 'https://www.sikiedu.com/files/course/2023/12-22/1038113a58c4010564.png',
          count: 12841,
          comments: 20,
          isFree: true
        },
        {
          name: '从零开始的 AI编程 与 Unity/团结引擎 3D动作ACT游戏开发',
          url: 'https://www.sikiedu.com/files/course/2026/04-14/15490404ca54367972.png',
          count: 31,
          comments: 0,
          isFree: true
        },
        {
          name: '零基础用Unity6.4做出一款2D像素RPG？俯视角游戏开发速成',
          url: 'https://www.sikiedu.com/files/course/2026/04-07/15101241670b823944.png',
          count: 54,
          comments: 1,
          isFree: true
        },
        {
          name: '零基础 RPG 角色扮演游戏开发 - 手机电脑双端 - Unity6/团结(进阶篇)',
          url: 'https://www.sikiedu.com/files/course/2026/03-13/194604c0b216350317.png',
          count: 0,
          comments: 0,
          isFree: false,
          price: 300
        }
      ]
    },
    {
      type: '虚幻',
      link: '/classroom/11/introduction',
      children: [
        {
          name: '虚幻5.3零基础入门视频教程（蓝图版）-宇宙最简单系列',
          url: 'https://www.sikiedu.com/files/course/2024/03-18/09120773f40f783731.png',
          count: 5505,
          comments: 11,
          isFree: true
        },
        {
          name: 'UE5.3 如何使用虚幻5.3开发多人建造生存游戏-第三季',
          url: 'https://www.sikiedu.com/files/course/2026/02-25/0957360a27df392561.png',
          count: 602,
          comments: 0,
          isFree: false,
          price: 300
        },
        {
          name: '虚幻5.7 零基础纯新手入门教程',
          url: 'https://www.sikiedu.com/files/course/2026/01-15/115525d20e9d549675.png',
          count: 541,
          comments: 1,
          isFree: true
        },
        {
          name: 'UE5.3 虚幻C++《战神》动作RPG游戏开发教程第一季',
          url: 'https://www.sikiedu.com/files/course/2025/08-21/212356c8211b912869.png',
          count: 315,
          comments: 0,
          isFree: true
        }
      ]
    },
    {
      type: 'Cocos',
      link: '/classroom/20/introduction',
      children: [
        {
          name: 'Cocos Creator3.8零基础小白入门教程',
          url: 'https://www.sikiedu.com/files/course/2024/05-21/1202146e635a677592.png',
          count: 3403,
          comments: 5,
          isFree: true
        },
        {
          name: 'Cocos Creator「拧螺丝」小游戏零基础实战-第二季',
          url: 'https://www.sikiedu.com/files/course/2025/12-26/03175868486f390425.jpg',
          count: 0,
          comments: 0,
          isFree: false,
          price: 200
        },
        {
          name: 'Cocos Creator「拧螺丝」小游戏零基础实战-第一季',
          url: 'https://www.sikiedu.com/files/course/2025/12-03/150515b6e979257072.png',
          count: 0,
          comments: 0,
          isFree: true
        },
        {
          name: '打造你的《背包英雄》：CocosCreator游戏开发全流程教程（基础篇）',
          url: 'https://www.sikiedu.com/files/course/2025/07-02/15434846b5b1068948.jpg',
          count: 0,
          comments: 0,
          isFree: true
        }
      ]
    }
  ]

  constructor(private count:Count) {
    this.courseInfo = this.courseList[0].children
    console.log('homepage constructor executed')
  }

  selectIndex:number = 0

  options = ['推荐', '最新', '最热']
  index:number = 0
  courseInfo:any[]|undefined = []

  handleSelect(idx: number, array?: any[]) {
    this.selectIndex = idx
    this.courseInfo = array
  }

  getOutput(e:string) {
    console.log(e)
  }

  add() {
    // 访问子组建方法
    // this.child.addCount();
    // console.log(this.child);

    this.count.addCount();
  }

  ngOnInit() {
    console.log("home page loaded")
  }

  ngOnChange() {
    console.log("homeage changed")
  }

  ngOnDestroy() {
    console.log('homepage destroyed')
  }
}
