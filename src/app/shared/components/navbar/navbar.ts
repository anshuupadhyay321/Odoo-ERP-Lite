import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ErpNavLink } from '../erp-nav-link/erp-nav-link';
import { NavItem } from '../../models/nav-item.model';


@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterModule, ErpNavLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  authService = inject(AuthService);
  private router = inject(Router);

  // Expose signals explicitly to clean up template structural interpolation expressions
  isLoggedIn = this.authService.isLoggedIn;
  currentUser = this.authService.getCurrentUser;

  // The central configuration data source for all ERP modules navigation paths
  navItems = signal<NavItem[]>([
    { path: '/employees', label: 'Employees', iconClass: 'bi-people-fill' },
    { path: '/timeoff', label: 'Time Off', iconClass: 'bi-calendar-check-fill' },
    { path: '/inventory', label: 'Inventory', iconClass: 'bi-box-seam-fill' },
    { path: '/purchase', label: 'Purchase', iconClass: 'bi-cart-check-fill' },
    { path: '/sales', label: 'Sales', iconClass: 'bi-cash-coin-fill' }
  ]);

  onLogout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
