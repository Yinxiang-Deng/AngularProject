import { Component } from '@angular/core';
import { NzCarouselModule } from 'ng-zorro-antd/carousel';

@Component({
  selector: 'app-home',
  imports: [NzCarouselModule],
  templateUrl: './home.html',
  styleUrl: './home.less',
})
export class Home {
  list = [
    { src: 'images/carousel/IMG_1.PNG' },
    { src: 'images/carousel/IMG_2.JPG' },
    { src: 'images/carousel/IMG_3.JPG' },
    { src: 'images/carousel/IMG_4.JPG' },
    { src: 'images/carousel/IMG_5.jpg' },
    { src: 'images/carousel/IMG_6.JPG' },
  ]
}
