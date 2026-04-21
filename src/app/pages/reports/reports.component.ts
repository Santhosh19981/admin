import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports.component.html'
})
export class ReportsComponent implements OnInit {
  reportsData: any;
  loading = true;
  revChart: any;
  userChart: any;

  @ViewChild('revenueVolumeChart') revenueVolumeChartRef!: ElementRef;
  @ViewChild('userGrowthChart') userGrowthChartRef!: ElementRef;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.get<any>('/admin/reports').subscribe(res => {
      if (res.success) {
        this.reportsData = res;
        setTimeout(() => this.renderCharts(), 100);
      }
      this.loading = false;
    });
  }

  renderCharts() {
    if (this.revChart) this.revChart.destroy();
    if (this.userChart) this.userChart.destroy();

    const revCtx = this.revenueVolumeChartRef.nativeElement.getContext('2d');
    const userCtx = this.userGrowthChartRef.nativeElement.getContext('2d');

    // Create premium gradients
    const revGradient = revCtx.createLinearGradient(0, 0, 0, 300);
    revGradient.addColorStop(0, 'rgba(16, 185, 129, 0.4)'); // Emerald
    revGradient.addColorStop(1, 'rgba(16, 185, 129, 0.0)'); 
    
    const volGradient = revCtx.createLinearGradient(0, 0, 0, 300);
    volGradient.addColorStop(0, 'rgba(59, 130, 246, 0.2)'); // Blue
    volGradient.addColorStop(1, 'rgba(59, 130, 246, 0.0)'); 

    let labels = this.reportsData.monthlyRevenue.map((d: any) => {
      const date = new Date(d.month + '-01');
      return date.toLocaleString('default', { month: 'short', year: 'numeric' });
    });

    let revData = this.reportsData.monthlyRevenue.map((d: any) => parseFloat(d.platform_revenue));
    let volData = this.reportsData.monthlyRevenue.map((d: any) => parseFloat(d.gross_volume));
    let cusData = this.reportsData.userGrowth.map((d: any) => parseInt(d.customers));
    let ownData = this.reportsData.userGrowth.map((d: any) => parseInt(d.owners));

    // Pad single data point for visual animation effect
    if (labels.length === 1) {
      const parts = this.reportsData.monthlyRevenue[0].month.split('-');
      for (let i = 1; i <= 5; i++) {
        let d = new Date(parts[0], parseInt(parts[1]) - 1 - i, 1);
        labels.unshift(d.toLocaleString('default', { month: 'short', year: 'numeric' }));
        revData.unshift(0); volData.unshift(0); cusData.unshift(0); ownData.unshift(0);
      }
    } else if (labels.length === 0) {
      labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
      revData = [0,0,0,0,0,0]; volData = [0,0,0,0,0,0]; cusData = [0,0,0,0,0,0]; ownData = [0,0,0,0,0,0];
    }

    const premiumTooltip: any = {
      backgroundColor: 'rgba(17, 24, 39, 0.9)', titleFont: { size: 13, family: 'Inter' },
      bodyFont: { size: 14, family: 'Inter', weight: 'bold' }, padding: 12, cornerRadius: 8, displayColors: true,
      callbacks: {
        label: function(context: any) {
          return ' ' + context.dataset.label + ': ' + (context.dataset.yAxisID === 'y' ? 'A$' : '') + (context.parsed.y || 0).toLocaleString(undefined, { minimumFractionDigits: context.dataset.yAxisID === 'y' ? 2 : 0 });
        }
      }
    };

    // Revenue Area Chart
    this.revChart = new Chart(revCtx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Platform Revenue',
          data: revData,
          borderColor: '#10B981',
          backgroundColor: revGradient,
          borderWidth: 3, pointBackgroundColor: '#fff', pointBorderColor: '#10B981', pointRadius: 4, fill: true, tension: 0.4,
          yAxisID: 'y'
        }, {
          label: 'Gross Volume',
          data: volData,
          borderColor: '#3B82F6',
          backgroundColor: volGradient,
          borderWidth: 3, borderDash: [5, 5], pointBackgroundColor: '#fff', pointBorderColor: '#3B82F6', pointRadius: 4, fill: true, tension: 0.4,
          yAxisID: 'y'
        }]
      },
      options: { 
        responsive: true, maintainAspectRatio: false,
        plugins: { tooltip: premiumTooltip },
        interaction: { mode: 'index', intersect: false },
        scales: {
          x: { grid: { display: false }, border: { display: false }, ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } } },
          y: { grid: { color: 'rgba(226, 232, 240, 0.6)', drawTicks: false }, border: { display: false }, ticks: { color: '#64748b', font: { family: 'Inter', size: 11 }, callback: function(value: any) { return 'A$' + value; } } }
        }
      }
    });

    // User Growth Bar Chart
    this.userChart = new Chart(userCtx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'New Customers',
          data: cusData,
          backgroundColor: '#8B5CF6',
          borderRadius: 4,
          barPercentage: 0.5
        }, {
          label: 'New Owners',
          data: ownData,
          backgroundColor: '#F59E0B',
          borderRadius: 4,
          barPercentage: 0.5
        }]
      },
      options: { 
        responsive: true, maintainAspectRatio: false,
        plugins: { tooltip: { ...premiumTooltip, displayColors: false } },
        interaction: { mode: 'index', intersect: false },
        scales: { 
          x: { stacked: true, grid: { display: false }, border: { display: false }, ticks: { color: '#64748b', font: { family: 'Inter', size: 11 } } }, 
          y: { stacked: true, grid: { color: 'rgba(226, 232, 240, 0.6)', drawTicks: false }, border: { display: false }, ticks: { color: '#64748b', padding: 10, font: { family: 'Inter', size: 11 } } } 
        } 
      }
    });
  }
}
