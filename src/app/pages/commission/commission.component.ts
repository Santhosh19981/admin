import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-commission',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './commission.component.html',
})
export class CommissionComponent implements OnInit {
  currentCommission: any;
  history: any[] = [];
  newPercentage: number = 15;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.fetchCommission();
  }

  fetchCommission() {
    this.api.get<any>('/admin/commission').subscribe({
      next: (res) => {
        if (res.success) {
          this.currentCommission = res.current;
          this.history = res.history;
          if (this.currentCommission) {
            this.newPercentage = this.currentCommission.percentage;
          }
        }
      }
    });
  }

  updateCommission() {
    if (this.newPercentage < 0 || this.newPercentage > 50) {
      alert('Invalid percentage');
      return;
    }
    this.api.put<any>('/admin/commission', { percentage: this.newPercentage }).subscribe({
      next: (res) => {
        if (res.success) {
          alert('Commission updated');
          this.fetchCommission();
        }
      }
    });
  }
}
