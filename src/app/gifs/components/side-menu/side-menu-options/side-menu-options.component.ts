import { GifService } from './../../../services/gifs.services';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuOption{
  icon: string;
  label: string;
  route: string;
  subLabel: string;
}

@Component({
  selector: 'app-side-menu-options',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './side-menu-options.component.html',
})
export class SideMenuOptionsComponent {
  gifService = inject(GifService)

  menuOptions: MenuOption[] = [
    {
      icon: 'fa-solid fa chart-line',
      label: 'Trending',
      route: 'Gifs Populares',
      subLabel: '/dashboard/trending',
    },
    {
      icon:'fa-solid fa-magnifying-glass',
      label: 'Buscador',
      subLabel: 'Buscador gifs',
      route: '/dashboard/search'
    },
  ]

}
