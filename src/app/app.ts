import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CarsModule } from './cars/cars.module';
import { CarsComponent } from "./cars/cars.component";

@Component({
  selector: 'app-root',
  imports: [CarsModule,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Parcial-MISO');
}
