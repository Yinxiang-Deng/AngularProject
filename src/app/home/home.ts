import { Component } from '@angular/core';
import { NzCarouselModule } from 'ng-zorro-antd/carousel';

@Component({
  selector: 'app-home',
  imports: [NzCarouselModule],
  templateUrl: './home.html',
  styleUrl: './home.less',
})
export class Home {
  array = [1, 2, 3, 4];
  list = [
    { src: 'images/carousel/IMG_1.PNG' },
    { src: 'images/carousel/IMG_2.PNG' },
    { src: 'images/carousel/IMG_3.JPG' },
    { src: 'images/carousel/IMG_4.JPG' },
    { src: 'images/carousel/IMG_5.jpg' },
    { src: 'images/carousel/IMG_6.jpg' },
  ]
}
