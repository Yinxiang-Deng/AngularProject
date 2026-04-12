import { ActivatedRoute, Router } from '@angular/router';
import { Component } from '@angular/core';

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
  constructor(public router: ActivatedRoute) {
    this.router.params.subscribe((params:classInfo) => {
      console.log(params);
    })
  }
}
