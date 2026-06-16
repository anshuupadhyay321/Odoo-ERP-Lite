export interface PurchaseOrder {
    id: string;
    supplierName: string;
    productId: string;
    productName?: string;
    quantity: number;
    totalCost: number;
    date: string;
}