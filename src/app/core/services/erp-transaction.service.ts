import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../../features/inventory/models/inventory.model';
import { SalesOrder } from '../../features/sales/models/sales.model';
import { PurchaseOrder } from '../../features/purchase/models/purchase.model';

@Injectable({
  providedIn: 'root'
})
export class ErpTransactionService {
  // Master Signals stores synced to localStorage
  private products = signal<Product[]>(this.loadFromStorage('erp_products', []));
  private salesOrders = signal<SalesOrder[]>(this.loadFromStorage('erp_sales', []));
  private purchaseOrders = signal<PurchaseOrder[]>(this.loadFromStorage('erp_purchases', []));

  // Public exposed pure data signals
  allProducts = computed(() => this.products());
  allSales = computed(() => this.salesOrders());
  allPurchases = computed(() => this.purchaseOrders());

  // ADVANCED CENTRAL COMPUTED SIGNAL: Calculates true, live stock levels 
  liveInventoryBalances = computed(() => {
    const productList = this.products();
    const sales = this.salesOrders();
    const purchases = this.purchaseOrders();

    return productList.map(prod => {
      // Calculate total units purchased (IN items)
      const totalIn = purchases
        .filter(p => p.productId === prod.id)
        .reduce((sum, p) => sum + p.quantity, 0);

      // Calculate total units sold (OUT items)
      const totalOut = sales
        .filter(s => s.productId === prod.id)
        .reduce((sum, s) => sum + s.quantity, 0);

      const liveStock = prod.initialStock + totalIn - totalOut;

      return {
        ...prod,
        currentStock: liveStock,
        status: liveStock <= 0 ? 'Out of Stock' : liveStock <= 5 ? 'Low Stock' : 'In Stock'
      };
    });
  });

  // Derived Business Intelligence (BI) Dashboard Analytics
  totalRevenue = computed(() => this.salesOrders().reduce((sum, s) => sum + s.totalAmount, 0));
  totalExpenses = computed(() => this.purchaseOrders().reduce((sum, p) => sum + p.totalCost, 0));
  netProfit = computed(() => this.totalRevenue() - this.totalExpenses());

  // Mutation Handlers
  addProduct(product: Product) {
    this.products.update(p => {
      const updated = [...p, product];
      this.saveToStorage('erp_products', updated);
      return updated;
    });
  }

  addSalesOrder(order: SalesOrder): boolean {
    // Check stock availability before committing sale
    const stockSheet = this.liveInventoryBalances();
    const targetProduct = stockSheet.find(p => p.id === order.productId);

    if (!targetProduct || targetProduct.currentStock < order.quantity) {
      return false; // Insufficient Stock Blockade Safeguard
    }

    this.salesOrders.update(s => {
      const updated = [...s, order];
      this.saveToStorage('erp_sales', updated);
      return updated;
    });
    return true;
  }

  addPurchaseOrder(order: PurchaseOrder) {
    this.purchaseOrders.update(p => {
      const updated = [...p, order];
      this.saveToStorage('erp_purchases', updated);
      return updated;
    });
  }

  private loadFromStorage<T>(key: string, defaultVal: T): T {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultVal;
  }

  private saveToStorage(key: string, data: any) {
    localStorage.setItem(key, JSON.stringify(data));
  }
}