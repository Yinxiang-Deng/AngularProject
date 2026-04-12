import { Routes } from '@angular/router';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';
import { WxAplan } from './home/wx-aplan/wx-aplan';
import { Class } from './home/class/class';
import { Plan } from './home/plan/plan';

export const routes: Routes = [
  // 按顺序匹配，先匹配到的先采用
  {path:'',component:Home},
  {path:'wx-aplan',component:WxAplan},
  {path:'class',component:Class},
  {path:'plan/:id',component:Plan},
  {path:'**',component:NotFound},
];
