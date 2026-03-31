import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-car-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './car-detail.component.html',
})
export class CarDetailComponent implements OnInit {
  carId: string | null = null;
  car: any;
  activeImage: string = '';
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private router: Router
  ) {}

  ngOnInit() {
    this.carId = this.route.snapshot.paramMap.get('id');
    if (this.carId) {
      this.fetchCarDetails(this.carId);
    }
  }

  fetchCarDetails(id: string) {
    this.api.get<any>(`/cars/${id}`).subscribe({
      next: (res) => {
        if (res.success) {
          this.car = res.car;
          if (this.car.images?.length) {
            this.activeImage = this.car.images.find((i: any) => i.is_primary)?.image_url || this.car.images[0].image_url;
          }
        }
        this.loading = false;
      }
    });
  }

  approveCar() {
    if (confirm('Approve this car? It will go live immediately.')) {
      this.api.put<any>(`/cars/${this.carId}/status`, { status: 'approved' }).subscribe({
        next: () => {
          alert('Car approved successfully');
          this.router.navigate(['/cars']);
        }
      });
    }
  }

  rejectCar() {
    const reason = prompt('Please enter rejection reason:');
    if (reason) {
      this.api.put<any>(`/cars/${this.carId}/status`, { status: 'rejected', rejection_reason: reason }).subscribe({
        next: () => {
          alert('Car submission rejected');
          this.router.navigate(['/cars']);
        }
      });
    }
  }
}
