export interface Product {
  id: string;
  name: string;
  barcode?: string;
  category: string;
  price: number;
  costPrice?: number;
  quantity: number;
  minQuantity?: number;
  trackingMethod?: 'quantity' | 'value';
  pricePerCarton?: number;
  boxesPerCarton?: number;
  piecesPerBox?: number;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string;
}

export interface InvoiceItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number; // price per unit at the time of sale
  costPrice?: number;
}

export interface Invoice {
  id:string;
  invoiceNumber: string;
  date: string;
  items: InvoiceItem[];
  totalAmount: number;
  totalProfit?: number;
  paidAmount: number;
  customerName: string;
  status: 'paid' | 'debt';
  receivedBy?: string;
}

export interface DebtLogEntry {
  id: string;
  timestamp: string;
  action: 'create' | 'pay' | 'delete' | 'edit_customer' | 'apply_payment' | 'edit_amount' | 'return';
  details: string;
  invoiceNumber?: string;
  customerName: string;
  amount?: number;
}

export interface ManualTransaction {
  id: string;
  date: string;
  type: 'deposit' | 'withdrawal';
  description: string;
  amount: number;
}