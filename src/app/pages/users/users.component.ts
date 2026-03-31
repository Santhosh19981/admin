import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.component.html',
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  stats: any = null;
  loading = true;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.fetchUsers();
    this.fetchStats();
  }

  fetchUsers() {
    this.api.get<any>('/admin/users').subscribe({
      next: (res) => {
        if (res.success) this.users = (res as any).users;
        this.loading = false;
      }
    });
  }

  fetchStats() {
    this.api.get<any>('/admin/dashboard').subscribe({
      next: (res) => {
        if (res.success) this.stats = res.stats;
      }
    });
  }
}
