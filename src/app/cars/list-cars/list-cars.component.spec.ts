/* tslint:disable:no-unused-variable */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { ListCarsComponent } from './list-cars.component';
import { CartsServiceService } from '../carts-service.service';
import { CarModel } from '../car.model';

describe('ListCarsComponent', () => {
  let component: ListCarsComponent;
  let fixture: ComponentFixture<ListCarsComponent>;
  let service: CartsServiceService;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, ListCarsComponent],
      providers: [CartsServiceService]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListCarsComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(CartsServiceService);
    compiled = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should create a table with 3 cars plus header row', () => {
    // Arrange: Create a list of 3 vehicles
    const mockCars: CarModel[] = [
      new CarModel(1, 'Renault', 'Kangoo', 'VU Express', 2017, 93272, 'Blanco', 'https://example.com/car1.jpg'),
      new CarModel(2, 'Chevrolet', 'Spark', 'Life', 2018, 55926, 'Plata', 'https://example.com/car2.jpg'),
      new CarModel(3, 'Renault', 'Clio', 'Style', 2015, 94321, 'Rojo', 'https://example.com/car3.jpg')
    ];

    // Spy on the service and return the mock data
    spyOn(service, 'getCars').and.returnValue(of(mockCars));

    // Act: Call ngOnInit to trigger data loading
    component.ngOnInit();
    fixture.detectChanges();

    // Assert: Verify the table structure
    const table = compiled.querySelector('table');
    expect(table).toBeTruthy();

    // Verify thead exists
    const thead = table?.querySelector('thead');
    expect(thead).toBeTruthy();

    // Verify header row
    const headerRow = thead?.querySelector('tr');
    expect(headerRow).toBeTruthy();
    const headerCells = headerRow?.querySelectorAll('th');
    expect(headerCells?.length).toBe(4); // #, Marca, Linea, Modelo

    // Verify tbody exists
    const tbody = table?.querySelector('tbody');
    expect(tbody).toBeTruthy();

    // Verify 3 data rows
    const dataRows = tbody?.querySelectorAll('tr');
    expect(dataRows?.length).toBe(3);

    // Verify first row data
    const firstRowCells = dataRows?.[0].querySelectorAll('td');
    expect(firstRowCells?.[0].textContent).toBe('Renault');
    expect(firstRowCells?.[1].textContent).toBe('Kangoo');
    expect(firstRowCells?.[2].textContent).toBe('2017');

    // Verify second row data
    const secondRowCells = dataRows?.[1].querySelectorAll('td');
    expect(secondRowCells?.[0].textContent).toBe('Chevrolet');
    expect(secondRowCells?.[1].textContent).toBe('Spark');
    expect(secondRowCells?.[2].textContent).toBe('2018');

    // Verify third row data
    const thirdRowCells = dataRows?.[2].querySelectorAll('td');
    expect(thirdRowCells?.[0].textContent).toBe('Renault');
    expect(thirdRowCells?.[1].textContent).toBe('Clio');
    expect(thirdRowCells?.[2].textContent).toBe('2015');

    // Verify total rows (header + 3 data rows)
    const allRows = table?.querySelectorAll('tr');
    expect(allRows?.length).toBe(4); // 1 header + 3 data rows
  });
});
