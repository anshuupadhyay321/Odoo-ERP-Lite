import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavItem } from '../../models/nav-item.model';

@Component({
  selector: 'app-erp-nav-link',
  imports: [CommonModule, RouterModule],
  templateUrl: './erp-nav-link.html',
  styleUrl: './erp-nav-link.css',
})
export class ErpNavLink {
  // Required structural input passing the model configuration
  item = input.required<NavItem>();
}
