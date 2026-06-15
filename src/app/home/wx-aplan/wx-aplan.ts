import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-wx-aplan',
  imports: [],
  templateUrl: './wx-aplan.html',
  styleUrl: './wx-aplan.less',
})
export class WxAplan {
  constructor(public router: ActivatedRoute ) {
    this.router.queryParams.subscribe((params:any) => {
      console.log(params); // 输出路由参数
    });
  }
}
