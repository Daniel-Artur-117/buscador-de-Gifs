import { Component, inject, signal } from '@angular/core';
import { GifService } from '../../services/gifs.services';
import { Gif } from '../../interfaces/gif.interface';
import { GifListComponent } from "../../components/gif-list/gif-list.component";

@Component({
  selector: 'app-search-page',
  imports: [GifListComponent],
  templateUrl: './search-page.component.html',
  styleUrl: './search-page.component.css'
})
export default class SearchPageComponent {
  gifService= inject(GifService);
  gifs=signal<Gif[]>([]);

  onSearch(query:string){
    this.gifService.searchGifs(query).subscribe((resp)=>{
      this.gifs.set(resp);
    });
  }

}
