import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { News } from './components/news/news';
import { Menu } from './components/menu/menu';
import { Footer } from './components/footer/footer';
import { Gallery } from './components/gallery/gallery';
 
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, News, Menu, Footer, Gallery],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
 
 nome='thu';
}