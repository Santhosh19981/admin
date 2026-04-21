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

  viewBooking(booking: any) {
    alert(`Booking Details:\n\nID: #${booking.id}\nCar: ${booking.brand} ${booking.model}\nCustomer: ${booking.customer_name}\nDates: ${booking.start_date.split('T')[0]} to ${booking.end_date.split('T')[0]}\nTotal Amount: $${booking.total_amount}\nStatus: ${booking.status.toUpperCase()}`);
  }
}
