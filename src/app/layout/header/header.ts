// copied from https://github.com/yangjunhan/nz-themes, for tutorial please refer to https://ng.ant.design/docs/customize-theme/zh#%E5%8A%A8%E6%80%81%E5%88%87%E6%8D%A2%E4%B8%BB%E9%A2%98
import { ThemeService } from './../../services/theme';
import { Component, OnInit } from '@angular/core';
import { NzDropdownModule } from 'ng-zorro-antd/dropdown';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { Router, RouterModule } from '@angular/router';


interface menuInfo {
  name:string,
  link:string,
  list?:menuInfo[]
}
@Component({
  selector: 'app-header',
  imports: [NzDropdownModule, NzIconModule, NzAvatarModule, RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.less',
})
export class Header implements OnInit {
  menuList: menuInfo[] = [
    { name: '首页', link: '' },
    {
      name: '全部课程',
      link: '/course/explore',
    },
    {
      name: 'Unity',
      link: '/classroom/5/introduction',
    },
    {
      name: '虚幻',
      link: '/classroom/11/introduction',
    },
    {
      name: 'Cocos',
      link: '/classroom/20/introduction',
    },
    {
      name: 'Godot',
      link: '/course/explore/godot',
    },
    {
      name: 'Java',
      link: '/classroom/13/introduction',
    },
    {
      name: 'Python AI',
      link: '/classroom/14/introduction',
    },
    {
      name: '单卖课',
      link: '/course/explore/dmk',
    },
    {
      name: '其他',
      link: '/for-else',
      list: [
        { name: '微信Aplan', link: '/wx-aplan' },
        { name: 'class', link: '/class' },
        { name: '微信Aplan plan1', link: '/plan/1/introduction' },
        { name: '微信Aplan plan2', link: '/plan/2/introduction' },
        { name: '独立游戏', link: '/course/explore/indie' },
        { name: '游戏美术', link: '/course/explore/art' },
        { name: '前端', link: '/course/explore/frontend' },
        { name: 'Linux运维', link: '/course/explore/linux' },
        { name: '大数据', link: '/course/explore/bigdata' },
      ],
    },
  ];

  // 要使用 `ngOnInit` 生命周期钩子，组件需要实现 `OnInit` 接口
  // 会在组建初始化时候执行里面的代码，该代码也可以写在constructor里main会再出实话class时执行
  ngOnInit() {
   document.cookie="username=yinxiang"
   sessionStorage.setItem("theme", "dark  ")
  }

  constructor(private themeService: ThemeService, private router:Router){}

  changeTheme(theme:string) {
    localStorage.setItem("theme", theme);
    this.themeService.changeTolocalThem();
  }

  navigateToLink(link: string) {
    this.router.navigate([link], { queryParams: { password: 'pw4all' } });
  }
}
