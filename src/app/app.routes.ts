import { Routes } from '@angular/router';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';
import { WxAplan } from './home/wx-aplan/wx-aplan';

export const routes: Routes = [
  // 按顺序匹配，先匹配到的先采用
  {path:'',component:Home},
  {path:'wx-aplan',component:WxAplan},
  {path:'**',component:NotFound},
];
