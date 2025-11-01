import { Component, OnInit } from '@angular/core';
import { CarModel, GroupedCars } from '../car.model';
import { CartsServiceService } from '../carts-service.service';

@Component({
  selector: 'app-list-cars',
  templateUrl: './list-cars.component.html',
  styleUrls: ['./list-cars.component.css']
})
export class ListCarsComponent implements OnInit {
  constructor(private service: CartsServiceService) { }
  isLoading = false;
  error = null;
  cars: CarModel[] | null = null;
  groupedCars: GroupedCars[] | null = null;

  ngOnInit() {
    this.getCars();
  }

  getCars() {
    this.isLoading = true;
    this.service.getCars().subscribe({
      next: (data) => {
        this.cars = data;
        this.isLoading = false;
        this.groupedCars = this.getGroupedCars(data);
      },
      error: (err) => {
        this.error = err.message;
        this.isLoading = false;
      }
    });
  }


  getGroupedCars(cars: CarModel[]): GroupedCars[] {
    const grouped: { [key: string]: number } = {};
    cars.forEach(car => {
      if (grouped[car.marca]) {
        grouped[car.marca]++;
      } else {
        grouped[car.marca] = 1;
      }
    });
    return Object.keys(grouped).map(marca => new GroupedCars(marca, grouped[marca]));

  }
}
