import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FirstComponent } from './first-component/first-component';

@Component({
  imports: [RouterOutlet, FirstComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular_first_project');
}
