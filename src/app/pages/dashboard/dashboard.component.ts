import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, StatCardComponent],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  stats: any;
  recentBookings: any[] = [];
  pendingCars: any[] = [];
  loading = true;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.fetchDashboardData();
  }

  fetchDashboardData() {
    this.api.get<any>('/admin/dashboard').subscribe({
      next: (res) => {
        if (res.success) {
          this.stats = res.stats;
          this.recentBookings = res.recentBookings;
        }
      }
    });

    this.api.get<any>('/admin/cars/pending').subscribe({
      next: (res) => {
        if (res.success) {
          this.pendingCars = res.cars;
        }
        this.loading = false;
      }
    });
  }

  approveCar(id: number) {
    if (confirm('Are you sure you want to approve this car?')) {
      this.api.put<any>(`/cars/${id}/status`, { status: 'approved' }).subscribe(() => {
        this.fetchDashboardData();
      });
    }
  }

  rejectCar(id: number) {
    const reason = prompt('Please enter rejection reason:');
    if (reason) {
      this.api.put<any>(`/cars/${id}/status`, { status: 'rejected', rejection_reason: reason }).subscribe(() => {
        this.fetchDashboardData();
      });
    }
  }
}
