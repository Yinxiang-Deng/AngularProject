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
  @Output() messsageEvent = new EventEmitter<string>()

  onClickCard(){
    this.messsageEvent.emit("this is a message from card component")
  }
}
