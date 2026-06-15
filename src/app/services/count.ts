import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Count {
  count:number = 0;

  addCount() {
    this.count++;
    console.log(this.count);
  }

  getCount(count:number){
    return this.count;
  }
}
