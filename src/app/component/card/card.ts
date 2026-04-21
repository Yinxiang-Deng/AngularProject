import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzFlexModule } from 'ng-zorro-antd/flex';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-card',
  imports: [ NzCardModule, NzFlexModule, NzIconModule],
  templateUrl: './card.html',
  styleUrl: './card.less',
})
export class Card {
  @Input() couseObject:any = {}
  @Output() clickCard = new EventEmitter<any>()
  count:number = 0

  onClickCard(){
    this.clickCard.emit("this is a message from card component")
  }

  addCount() {
    this.count++;
    console.log(this.count);
  }

}
