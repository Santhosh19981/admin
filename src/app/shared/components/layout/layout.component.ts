import { Component, EventEmitter, Output } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { TopbarComponent } from '../topbar/topbar.component';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  badge?: number;
}

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, CommonModule, SidebarComponent, TopbarComponent],
  templateUrl: './layout.component.html',
})
export class LayoutComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
  sidebarOpen = true;
  currentPageTitle = 'Dashboard';

  constructor(public authService: AuthService) {}
}
