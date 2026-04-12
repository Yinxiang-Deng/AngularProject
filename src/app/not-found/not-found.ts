import { Component } from '@angular/core';
import { NzResultModule } from 'ng-zorro-antd/result';

@Component({
  selector: 'app-not-found',
  imports: [NzResultModule],
  templateUrl: './not-found.html',
  styleUrl: './not-found.less',
})
export class NotFound {}
