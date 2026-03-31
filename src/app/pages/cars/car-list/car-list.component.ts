import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-car-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './car-list.component.html',
})
export class CarListComponent implements OnInit {
  cars: any[] = [];
  loading = true;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.fetchCars();
  }

  fetchCars() {
    this.api.get<any>('/admin/cars/pending').subscribe({
      next: (res) => {
        if (res.success) this.cars = res.cars;
        this.loading = false;
      }
    });
  }
}
