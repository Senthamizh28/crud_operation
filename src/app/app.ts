import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Post } from './post';
import { Http } from './http/http';
import { Nameeditor } from './nameeditor/nameeditor';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Http,Nameeditor],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('crud');
}
