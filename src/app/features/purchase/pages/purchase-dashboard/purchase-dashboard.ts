import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ErpCard } from '../../../../shared/components/erp-card/erp-card';
import { ErpTransactionService } from '../../../../core/services/erp-transaction.service';
import { PurchaseOrder } from '../../models/purchase.model';

@Component({
  selector: 'app-purchase-dashboard',
  imports: [CommonModule, ReactiveFormsModule, ErpCard],
  templateUrl: './purchase-dashboard.html',
  styleUrl: './purchase-dashboard.css',
})
export class PurchaseDashboard {
  private fb = inject(FormBuilder);
  transactionEngine = inject(ErpTransactionService);

  activeTab = signal<'view' | 'create'>('view');
  purchaseForm!: FormGroup;

  purchases = this.transactionEngine.allPurchases;
  products = this.transactionEngine.allProducts;

  constructor() {
    this.purchaseForm = this.fb.group({
      supplierName: ['', [Validators.required]],
      productId: ['', [Validators.required]],
      quantity: [1, [Validators.required, Validators.min(1)]]
    });
  }

  onSubmit() {
    if (this.purchaseForm.invalid) return;

    const matchedProd = this.products().find(p => p.id === this.purchaseForm.value.productId);
    if (!matchedProd) return;

    const computedCost = matchedProd.costPrice * this.purchaseForm.value.quantity;

    const newPO: PurchaseOrder = {
      id: 'PO-' + crypto.randomUUID().substring(0, 6).toUpperCase(),
      supplierName: this.purchaseForm.value.supplierName,
      productId: matchedProd.id,
      productName: matchedProd.name,
      quantity: this.purchaseForm.value.quantity,
      totalCost: computedCost,
      date: new Date().toISOString().split('T')[0]
    };

    this.transactionEngine.addPurchaseOrder(newPO);
    this.purchaseForm.reset({ quantity: 1 });
    this.activeTab.set('view');
  }
}