import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bookings.component.html',
})
export class BookingsComponent implements OnInit {
  bookings: any[] = [];
  loading = true;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.fetchBookings();
  }

  fetchBookings() {
    this.api.get<any>('/admin/bookings').subscribe({
      next: (res) => {
        if (res.success) this.bookings = res.bookings;
        this.loading = false;
      }
    });
  }
}
