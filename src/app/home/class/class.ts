import { ActivatedRoute, Router } from '@angular/router';
import { Component } from '@angular/core';
import { Count } from '../../services/count';

interface classInfo {
  name?:string,
  type?:string,
}

@Component({
  selector: 'app-class',
  imports: [],
  templateUrl: './class.html',
  styleUrl: './class.less',
})
export class Class {

  constructor(public router: ActivatedRoute, private count:Count) {
    this.router.params.subscribe((params:classInfo) => {
      console.log(params);
    })
  }

addOne() {
  this.count.addCount();
}
}
