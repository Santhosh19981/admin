import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <h1 class="text-2xl font-bold">Financial Reports</h1>
      <div class="card p-20 text-center text-gray-400">
        <p>Reports and Analytics module coming soon.</p>
      </div>
    </div>
  `
})
export class ReportsComponent {}
