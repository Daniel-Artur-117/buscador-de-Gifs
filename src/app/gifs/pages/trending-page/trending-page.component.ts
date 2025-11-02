import { GifListComponent } from '../../components/gif-list/gif-list.component';
import { GifService } from './../../services/gifs.services';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-trending-page',
  imports: [GifListComponent],
  templateUrl: './trending-page.component.html',
  //styleUrl: './trending-page.component.css'
})
export default class TrendingPageComponent {

  GifService= inject(GifService);
}
