export interface Product {
    id: string;
    name: string;
    sku: string;
    category: string;
    costPrice: number;
    salePrice: number;
    initialStock: number; // User base entry level
}

export interface InventoryMovement {
    productId: string;
    type: 'IN' | 'OUT'; // IN from Purchase, OUT to Sales
    quantity: number;
    date: string;
}