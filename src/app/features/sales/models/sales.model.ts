export interface SalesOrder {
    id: string;
    customerName: string;
    productId: string;
    productName?: string;
    quantity: number;
    totalAmount: number;
    date: string;
}