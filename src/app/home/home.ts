import { Component } from '@angular/core';
import { NzCarouselModule } from 'ng-zorro-antd/carousel';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzSegmentedModule } from 'ng-zorro-antd/segmented';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [NzCarouselModule, NzButtonModule, NzSegmentedModule, NzGridModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.less',
})
export class Home {
  list = [
    { src: 'images/carousel/IMG_1.PNG' },
    { src: 'images/carousel/IMG_2.JPG' },
    { src: 'images/carousel/IMG_3.JPG' },
    { src: 'images/carousel/IMG_4.JPG' },
    { src: 'images/carousel/IMG_5.jpg' },
    { src: 'images/carousel/IMG_6.JPG' },
  ]

  courseList = [
    { type: '全部课程', link: '/classroom/5/introduction' },
    { type: 'Unity', link: '/classroom/5/introduction' },
    { type: '虚幻', link: '/classroom/11/introduction' },
    { type: 'Cocos', link: '/classroom/20/introduction' },
    { type: 'Godot', link: '/course/explore/godot' },
    { type: 'Java', link: '/classroom/13/introduction' },
    { type: 'Python AI', link: '/classroom/14/introduction' },
    { type: '单卖课', link: '/course/explore/dmk' },
  ]

  selectIndex:number = 0

  options = ['推荐', '最新', '最热']
  index:number = 0
}
