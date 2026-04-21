import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import Chart from 'chart.js/auto';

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
  monthlyRevenue: any[] = [];
  loading = true;
  chart: any;
  
  @ViewChild('revenueChart') revenueChartRef!: ElementRef;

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
          this.monthlyRevenue = res.monthlyRevenue;
          
          setTimeout(() => this.renderChart(), 100);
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

  renderChart() {
    if (this.chart) this.chart.destroy();
    if (!this.revenueChartRef) return;

    const ctx = this.revenueChartRef.nativeElement.getContext('2d');
    
    // Create a beautiful premium gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(99, 102, 241, 0.5)'); // Indigo-500
    gradient.addColorStop(1, 'rgba(99, 102, 241, 0.0)'); 

    let labels = this.monthlyRevenue.map(d => {
      const date = new Date(d.month + '-01');
      return date.toLocaleString('default', { month: 'short', year: 'numeric' });
    });
    let data = this.monthlyRevenue.map(d => parseFloat(d.revenue));

    // For a premium look, if there's only 1 month of data, artificially pad with trailing 0s or empty labels to draw a nice line
    if (labels.length === 1) {
      const parts = this.monthlyRevenue[0].month.split('-');
      for (let i = 1; i <= 5; i++) {
        let d = new Date(parts[0], parseInt(parts[1]) - 1 - i, 1);
        labels.unshift(d.toLocaleString('default', { month: 'short', year: 'numeric' }));
        data.unshift(0);
      }
    } else if (labels.length === 0) {
      labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
      data = [0, 0, 0, 0, 0, 0];
    }

    this.chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Platform Revenue ($)',
          data: data,
          borderColor: '#6366F1', // Indigo 500
          backgroundColor: gradient,
          borderWidth: 3,
          pointBackgroundColor: '#ffffff',
          pointBorderColor: '#6366F1',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6,
          fill: true,
          tension: 0.4 // Smooth bezier curve
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(17, 24, 39, 0.9)',
            titleFont: { size: 13, family: 'Inter' },
            bodyFont: { size: 14, family: 'Inter', weight: 'bold' },
            padding: 12,
            cornerRadius: 8,
            displayColors: false,
            callbacks: {
              label: function(context: any) {
                return 'A$' + (context.parsed.y || 0).toLocaleString(undefined, { minimumFractionDigits: 2 });
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            border: { display: false },
            grid: { color: 'rgba(226, 232, 240, 0.6)', drawTicks: false },
            ticks: {
              color: '#64748b',
              font: { family: 'Inter', size: 11 },
              padding: 10,
              callback: function(value) { return 'A$' + value; }
            }
          },
          x: {
            border: { display: false },
            grid: { display: false },
            ticks: { color: '#64748b', font: { family: 'Inter', size: 11 }, padding: 10 }
          }
        },
        interaction: { mode: 'index', intersect: false }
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
