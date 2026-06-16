import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ErpCard } from '../../../../shared/components/erp-card/erp-card';
import { ErpTransactionService } from '../../../../core/services/erp-transaction.service';
import { Product } from '../../models/inventory.model';

@Component({
  selector: 'app-inventory-dashboard',
  imports: [CommonModule, ReactiveFormsModule, ErpCard],
  templateUrl: './inventory-dashboard.html',
  styleUrl: './inventory-dashboard.css',
})
export class InventoryDashboard {
  private fb = inject(FormBuilder);
  transactionEngine = inject(ErpTransactionService);

  activeTab = signal<'view' | 'create'>('view');
  productForm!: FormGroup;

  // Read direct computed transactional metrics stream
  inventoryItems = this.transactionEngine.liveInventoryBalances;

  constructor() {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      sku: ['', [Validators.required]],
      category: ['Raw Materials', [Validators.required]],
      costPrice: [0, [Validators.required, Validators.min(1)]],
      salePrice: [0, [Validators.required, Validators.min(1)]],
      initialStock: [0, [Validators.required, Validators.min(0)]]
    });
  }

  onSubmit() {
    if (this.productForm.invalid) return;

    const newProduct: Product = {
      id: 'prod-' + crypto.randomUUID().substring(0, 8),
      ...this.productForm.value
    };

    this.transactionEngine.addProduct(newProduct);
    this.productForm.reset({ category: 'Raw Materials', costPrice: 0, salePrice: 0, initialStock: 0 });
    this.activeTab.set('view');
  }
}
