import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ErpCard } from '../../../../shared/components/erp-card/erp-card';
import { ErpTransactionService } from '../../../../core/services/erp-transaction.service';
import { SalesOrder } from '../../models/sales.model';

@Component({
  selector: 'app-sales-dashboard',
  imports: [ErpCard, CommonModule, ReactiveFormsModule],
  templateUrl: './sales-dashboard.html',
  styleUrl: './sales-dashboard.css',
})
export class SalesDashboard {
  private fb = inject(FormBuilder);
  transactionEngine = inject(ErpTransactionService);

  activeTab = signal<'view' | 'create'>('view');
  salesForm!: FormGroup;
  stockError = signal<string>('');

  sales = this.transactionEngine.allSales;
  products = this.transactionEngine.liveInventoryBalances; // Uses balance wrapper to check current availability

  constructor() {
    this.salesForm = this.fb.group({
      customerName: ['', [Validators.required]],
      productId: ['', [Validators.required]],
      quantity: [1, [Validators.required, Validators.min(1)]]
    });
  }

  onSubmit() {
    this.stockError.set('');
    if (this.salesForm.invalid) return;

    const matchedProd = this.products().find(p => p.id === this.salesForm.value.productId);
    if (!matchedProd) return;

    const computedRevenue = matchedProd.salePrice * this.salesForm.value.quantity;

    const newSO: SalesOrder = {
      id: 'SO-' + crypto.randomUUID().substring(0, 6).toUpperCase(),
      customerName: this.salesForm.value.customerName,
      productId: matchedProd.id,
      productName: matchedProd.name,
      quantity: this.salesForm.value.quantity,
      totalAmount: computedRevenue,
      date: new Date().toISOString().split('T')[0]
    };

    const success = this.transactionEngine.addSalesOrder(newSO);
    if (success) {
      this.salesForm.reset({ quantity: 1 });
      this.activeTab.set('view');
    } else {
      this.stockError.set(`Transaction aborted: Insufficient stock level! Available: ${matchedProd.currentStock} units.`);
    }
  }
}
