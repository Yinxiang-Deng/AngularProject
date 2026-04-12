import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-plan',
  imports: [],
  templateUrl: './plan.html',
  styleUrl: './plan.less',
})
export class Plan {
  constructor(public router: ActivatedRoute) {
    this.router.params.subscribe((params) => {
      console.log(params);
    })
  }
}
