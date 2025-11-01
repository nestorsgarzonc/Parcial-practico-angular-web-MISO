import { Component, OnInit } from '@angular/core';
import { CarModel } from './car.model';
import { CartsServiceService } from './carts-service.service';
import { ListCarsComponent } from "./list-cars/list-cars.component";

@Component({
  selector: 'app-cars',
  templateUrl: './cars.component.html',
  styleUrls: ['./cars.component.css'],
  imports: [ListCarsComponent]
})
export class CarsComponent implements OnInit {

  ngOnInit(): void { }
}
