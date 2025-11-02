
import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { HashRouter, Routes, Route, Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Product, Expense, Invoice, InvoiceItem, DebtLogEntry, ManualTransaction } from './types';

// --- ICONS ---
const SaleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
);
const InventoryIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
);
const ExpenseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 8h6m-5 4h.01M12 16h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
const DataIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
);
const InvoiceIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
);
const DebtsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5h-4" />
    </svg>
);
const HistoryIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
);
const MinusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" /></svg>
);
const PencilIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
    </svg>
);
const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);
const ClipboardListIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
);
const WarningIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 text-red-400" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-4a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
    </svg>
);
const CheckCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const LockClosedIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

const LoadingSpinnerIcon = () => (
    <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const SalesLogIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
);
const TreasuryIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-14L4 7m0 0v10l8 4m0-14L4 7" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-14L4 7m0 0v10l8 4m0-14L4 7" />
    </svg>
);
const ReturnIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 15l-3-3m0 0l3-3m-3 3h8a6 6 0 000-12h-3" />
  </svg>
);

const LowStockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2zM12 8v4m0 4h.01" />
  </svg>
);

const DocumentTextIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);


// --- DUMMY DATA ---
const initialProducts: Product[] = [
    { id: '1', name: 'لابتوب Dell XPS 15', barcode: '884116377755', category: 'لابتوبات', price: 6500, costPrice: 5800, quantity: 15, minQuantity: 5, trackingMethod: 'quantity' },
    { id: '2', name: 'شاشة Samsung Odyssey G7', barcode: '887276495358', category: 'شاشات', price: 2800, costPrice: 2450, quantity: 22, minQuantity: 10, trackingMethod: 'quantity' },
    { id: '3', name: 'كيبورد Logitech MX Keys', barcode: '097855152136', category: 'اكسسوارات', price: 450, costPrice: 380, quantity: 40, minQuantity: 15, trackingMethod: 'quantity' },
    { id: '4', name: 'ماوس Logitech MX Master 3', barcode: '097855148221', category: 'اكسسوارات', price: 400, costPrice: 330, quantity: 35, minQuantity: 15, trackingMethod: 'quantity' },
    { id: '5', name: 'معالج Intel Core i9-13900K', barcode: '735858526562', category: 'مكونات', price: 2500, costPrice: 2200, quantity: 4, minQuantity: 5, trackingMethod: 'quantity' },
    { id: '6', name: 'كرت شاشة NVIDIA RTX 4080', barcode: '812674025219', category: 'مكونات', price: 5000, costPrice: 4500, quantity: 12, minQuantity: 8, trackingMethod: 'quantity' },
    { id: '7', name: 'رصيد خدمات صيانة', barcode: 'SVC-001', category: 'خدمات', price: 0, quantity: 5000, trackingMethod: 'value' },
];

const initialExpenses: Expense[] = [
    { id: '1', description: 'فاتورة كهرباء', amount: 350, date: '2023-10-15' },
    { id: '2', description: 'إيجار المحل', amount: 2000, date: '2023-10-01' },
];

const initialInvoices: Invoice[] = [];
const initialDebtLog: DebtLogEntry[] = [];
const initialManualTransactions: ManualTransaction[] = [];


// --- UTILITY & HELPER FUNCTIONS ---
const loadFromLocalStorage = <T,>(key: string, initialValue: T): T => {
    try {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : initialValue;
    } catch (error) {
        console.error(`Error loading ${key} from localStorage`, error);
        return initialValue;
    }
};

const hashString = async (input: string): Promise<string> => {
    const encoder = new TextEncoder();
    const data = encoder.encode(input);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

const formatCurrency = (amount: number) => {
    return amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};


// --- COMPONENTS ---
interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    size?: 'md' | 'lg' | 'xl';
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, size = 'md' }) => {
    if (!isOpen) return null;
    const sizeClasses = {
        md: 'max-w-md',
        lg: 'max-w-lg',
        xl: 'max-w-xl',
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 transition-opacity duration-300" onClick={onClose}>
            <div 
                onClick={(e) => e.stopPropagation()}
                className={`bg-slate-800 rounded-lg shadow-2xl w-full ${sizeClasses[size]} m-4 transform transition-all duration-300 scale-95 animate-fade-in-up max-h-[90vh] flex flex-col`}
            >
                <div className="flex justify-between items-center border-b border-slate-700 pb-3 mb-4 pt-6 px-6 flex-shrink-0">
                    <h2 className="text-xl font-bold text-cyan-400">{title}</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors text-3xl leading-none">&times;</button>
                </div>
                <div className="overflow-y-auto px-6 pb-6">
                    {children}
                </div>
            </div>
            <style>{`
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(20px) scale(0.95); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

interface AutoBackupConfig {
    isEnabled: boolean;
    email: string;
    lastBackupTimestamp: string | null;
}

interface SecurityConfig {
    passwordHash: string | null;
    securityQuestion: string | null;
    securityAnswerHash: string | null;
    inventoryPasswordHash: string | null;
    treasuryPasswordHash: string | null;
    dataManagementPasswordHash: string | null;
}

type CartItem = { 
    id: string; // Unique ID for the cart entry
    productId: string; 
    name: string; 
    quantity: number; 
    price: number;
    costPrice?: number;
    stock: number;
    trackingMethod: 'quantity' | 'value';
    isCustom?: boolean;
};

interface AppState {
    products: Product[];
    setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
    expenses: Expense[];
    setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>;
    invoices: Invoice[];
    setInvoices: React.Dispatch<React.SetStateAction<Invoice[]>>;
    debtLog: DebtLogEntry[];
    setDebtLog: React.Dispatch<React.SetStateAction<DebtLogEntry[]>>;
    manualTransactions: ManualTransaction[];
    setManualTransactions: React.Dispatch<React.SetStateAction<ManualTransaction[]>>;
    setToastMessage: (message: string) => void;
    addDebtLogEntry: (entry: Omit<DebtLogEntry, 'id' | 'timestamp'>) => void;
    autoBackupConfig: AutoBackupConfig;
    setAutoBackupConfig: React.Dispatch<React.SetStateAction<AutoBackupConfig>>;
    securityConfig: SecurityConfig;
    setSecurityConfig: React.Dispatch<React.SetStateAction<SecurityConfig>>;
    cart: CartItem[];
    setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
}



// --- PAGES ---
const SalesPage: React.FC<Pick<AppState, 'products' | 'setProducts' | 'invoices' | 'setInvoices' | 'setToastMessage' | 'addDebtLogEntry' | 'cart' | 'setCart'>> = ({ products, setProducts, invoices, setInvoices, setToastMessage, addDebtLogEntry, cart, setCart }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [barcode, setBarcode] = useState('');
    const [customerName, setCustomerName] = useState('');
    const [receivedBy, setReceivedBy] = useState('');
    const [valueSaleModal, setValueSaleModal] = useState<{isOpen: boolean; product: Product | null}>({isOpen: false, product: null});
    const valueSaleAmountRef = useRef<HTMLInputElement>(null);
    const [isManualItemModalOpen, setManualItemModalOpen] = useState(false);
    const manualItemFormRef = useRef<HTMLFormElement>(null);
    const [totalOverride, setTotalOverride] = useState('');
    const barcodeInputRef = useRef<HTMLInputElement>(null);
    const barcodeNotFoundTimerRef = useRef<number | null>(null);
    
    useEffect(() => {
        barcodeInputRef.current?.focus();
        return () => {
            if (barcodeNotFoundTimerRef.current) {
                clearTimeout(barcodeNotFoundTimerRef.current);
            }
        };
    }, []);


    const addToCart = useCallback((product: Product) => {
        const trackingMethod = product.trackingMethod ?? 'quantity';

        if (trackingMethod === 'value') {
            if (product.quantity <= 0) {
                 setToastMessage(`نفد الرصيد من ${product.name}`);
                 return;
            }
            setValueSaleModal({ isOpen: true, product: product });
            return;
        }

        if (product.quantity <= 0) {
            setToastMessage(`المنتج ${product.name} غير متوفر بالمخزون`);
            return;
        }
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.productId === product.id && !item.isCustom);
            if (existingItem) {
                if (existingItem.quantity < product.quantity) {
                    return prevCart.map(item =>
                        item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item
                    );
                } else {
                    setToastMessage(`لا يمكن إضافة المزيد من ${product.name}, الكمية المتاحة ${product.quantity}`);
                    return prevCart;
                }
            } else {
                return [...prevCart, { id: Date.now().toString(), productId: product.id, name: product.name, price: product.price, costPrice: product.costPrice, quantity: 1, stock: product.quantity, trackingMethod: 'quantity' }];
            }
        });
    }, [setCart, setToastMessage, setValueSaleModal]);

    const handleValueSale = (e: React.FormEvent) => {
        e.preventDefault();
        if (!valueSaleModal.product || !valueSaleAmountRef.current) return;
        
        const product = valueSaleModal.product;
        const amount = Number(valueSaleAmountRef.current.value);

        if (amount <= 0 || amount > product.quantity) {
             setToastMessage(`المبلغ يجب أن يكون بين 0 و ${formatCurrency(product.quantity)}`);
             return;
        }

        const newCartItem: CartItem = {
            id: Date.now().toString(),
            productId: product.id,
            name: product.name,
            quantity: 1,
            price: amount,
            stock: product.quantity,
            trackingMethod: 'value',
        };

        setCart(prev => [...prev, newCartItem]);
        setValueSaleModal({isOpen: false, product: null});
    };
    
    const handleBarcodeChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const newBarcode = e.target.value;
        setBarcode(newBarcode);
    
        if (barcodeNotFoundTimerRef.current) {
            clearTimeout(barcodeNotFoundTimerRef.current);
        }
    
        if (!newBarcode.trim()) {
            return;
        }
    
        const product = products.find(p => p.barcode === newBarcode.trim());
        if (product) {
            addToCart(product);
            setBarcode('');
        } else {
            barcodeNotFoundTimerRef.current = window.setTimeout(() => {
                if (barcodeInputRef.current?.value === newBarcode) {
                    setToastMessage(`لم يتم العثور على منتج بهذا الباركود.`);
                }
            }, 800);
        }
    }, [products, addToCart, setToastMessage]);

    const handleAddManualItem = (e: React.FormEvent) => {
        e.preventDefault();
        if (!manualItemFormRef.current) return;
    
        const formData = new FormData(manualItemFormRef.current);
        const name = formData.get('name') as string;
        const price = Number(formData.get('price'));
        const quantity = Number(formData.get('quantity'));
    
        if (!name.trim() || price < 0 || quantity <= 0) {
            setToastMessage("يرجى إدخال جميع البيانات بشكل صحيح.");
            return;
        }
    
        const newCartItem: CartItem = {
            id: Date.now().toString(),
            productId: `custom-${Date.now()}`,
            name: name,
            quantity: quantity,
            price: price,
            stock: Infinity,
            trackingMethod: 'quantity',
            isCustom: true,
        };
    
        setCart(prev => [...prev, newCartItem]);
        setManualItemModalOpen(false);
    };

    const updateCartItem = (cartId: string, field: 'quantity' | 'price', value: number) => {
        setCart(prevCart => {
            const newCart = prevCart.map(item => {
                if (item.id === cartId) {
                    const updatedItem = { ...item };
                    if (field === 'quantity') {
                        if (value > item.stock && !item.isCustom) {
                            setToastMessage(`الكمية القصوى المتاحة هي ${item.stock}`);
                            updatedItem.quantity = item.stock;
                        } else {
                            updatedItem.quantity = value;
                        }
                    } else if (field === 'price') {
                         updatedItem.price = value >= 0 ? value : 0;
                    }
                    return updatedItem;
                }
                return item;
            });
            // Remove item if quantity becomes 0 or less, but not for value-based items
            return newCart.filter(item => item.trackingMethod === 'value' || item.quantity > 0);
        });
    };
    
    const removeFromCart = (cartId: string) => {
        setCart(prevCart => prevCart.filter(item => item.id !== cartId));
    }

    const cartTotal = useMemo(() => cart.reduce((total, item) => total + (item.price * item.quantity), 0), [cart]);
    const finalTotal = useMemo(() => (totalOverride.trim() === '' ? cartTotal : Number(totalOverride)), [totalOverride, cartTotal]);


    const handleCheckout = (isDebt: boolean) => {
        if (cart.length === 0) return;

        if (isDebt && !customerName.trim()) {
            setToastMessage('لتسجيل الدين، يجب إدخال اسم العميل أولاً.');
            return;
        }

        const totalCostOfGoods = cart.reduce((cost, item) => {
            if (item.isCustom) {
                return cost;
            }
            if (item.trackingMethod === 'value') {
                return cost + item.price;
            }
            const itemCost = item.costPrice === undefined ? item.price : item.costPrice;
            return cost + (itemCost * item.quantity);
        }, 0);

        const totalProfit = finalTotal - totalCostOfGoods;

        const newInvoice: Invoice = {
            id: Date.now().toString(),
            invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
            date: new Date().toISOString().split('T')[0],
            items: cart.map(item => ({
                productId: item.productId,
                productName: item.name,
                quantity: item.quantity,
                price: item.price,
                costPrice: item.costPrice,
            })),
            totalAmount: finalTotal,
            totalProfit: totalProfit,
            paidAmount: isDebt ? 0 : finalTotal,
            status: isDebt ? 'debt' : 'paid',
            customerName: isDebt ? customerName.trim() : 'عميل نقدي',
            receivedBy: receivedBy.trim() || undefined,
        };
        
        setInvoices(prevInvoices => [newInvoice, ...prevInvoices]);

        if (isDebt) {
            addDebtLogEntry({
                action: 'create',
                details: `إنشاء فاتورة دين جديدة للعميل ${newInvoice.customerName}`,
                invoiceNumber: newInvoice.invoiceNumber,
                customerName: newInvoice.customerName,
                amount: newInvoice.totalAmount,
            });
        }
        
        setProducts(prevProducts => {
            const newProducts = [...prevProducts];
            cart.forEach(cartItem => {
                if(cartItem.isCustom) return; // Do not deduct stock for custom items
                
                const productIndex = newProducts.findIndex(p => p.id === cartItem.productId);
                if (productIndex > -1) {
                    if ((newProducts[productIndex].trackingMethod ?? 'quantity') === 'value') {
                        newProducts[productIndex].quantity -= cartItem.price;
                    } else {
                        newProducts[productIndex].quantity -= cartItem.quantity;
                    }
                }
            });
            return newProducts;
        });
        
        // Clear cart and reset fields for next sale
        setCart([]);
        setCustomerName('');
        setReceivedBy('');
        setTotalOverride('');
        setToastMessage(`تم إنشاء الفاتورة رقم ${newInvoice.invoiceNumber} بنجاح.`);
    };

    const filteredProducts = useMemo(() =>
        products.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) && p.category !== 'inventory_adjustment'
        ), [products, searchTerm]);

    return (
        <div className="flex gap-6 h-full">
            <div className="flex-grow">
                <h1 className="text-3xl font-bold mb-6 text-cyan-400">صفحة المبيعات</h1>
                <div className="flex gap-4 mb-6">
                    <input
                        type="text"
                        placeholder="ابحث عن منتج بالاسم..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-1/2 p-3 bg-slate-800 border border-slate-700 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                    />
                    <div className="w-1/2">
                        <input
                            ref={barcodeInputRef}
                            type="text"
                            placeholder="أو أدخل الباركود هنا"
                            value={barcode}
                            onChange={handleBarcodeChange}
                            className="w-full p-3 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                        />
                    </div>
                </div>
                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProducts.map(product => {
                            const trackingMethod = product.trackingMethod ?? 'quantity';
                            const isOutOfStock = product.quantity <= 0;
                            const isLowStock = trackingMethod === 'quantity' && ((product.minQuantity !== undefined && product.quantity <= product.minQuantity) || isOutOfStock);
                            
                            return (
                            <div key={product.id} className={`bg-slate-800 rounded-lg shadow-lg p-4 flex flex-col justify-between transition-transform transform hover:-translate-y-1 ${isOutOfStock ? 'opacity-50' : 'cursor-pointer'}`}
                                onClick={() => addToCart(product)}>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                                    <p className="text-sm text-slate-400">{product.category}</p>
                                </div>
                                <div className="flex justify-between items-center mt-4">
                                    <span className="text-cyan-400 font-bold">
                                        {trackingMethod === 'quantity' ? `${formatCurrency(product.price)} جنيه` : 'بيع بالقيمة'}
                                    </span>
                                    <span className={`px-3 py-1 text-sm rounded-full font-semibold ${
                                        isLowStock
                                        ? 'bg-red-500/20 text-red-300'
                                        : product.quantity > 5 ? 'bg-green-500/20 text-green-300'
                                        : 'bg-yellow-500/20 text-yellow-300'
                                    }`}>
                                        {trackingMethod === 'quantity' ? `المخزون: ${product.quantity}` : `الرصيد: ${formatCurrency(product.quantity)}`}
                                    </span>
                                </div>
                            </div>
                        )})}
                    </div>
                ) : (
                    <div className="text-center py-16 bg-slate-800 rounded-lg">
                        <p className="text-slate-400">لا توجد منتجات تطابق بحثك.</p>
                    </div>
                )}
            </div>
            <div className="w-96 bg-slate-800 rounded-lg shadow-lg flex flex-col p-4 max-h-[calc(100vh-3rem)]">
                <h2 className="text-xl font-bold mb-4 border-b border-slate-700 pb-2 text-cyan-400">الفاتورة الحالية</h2>
                <div className="flex-grow overflow-y-auto pr-2">
                    {cart.length === 0 ? (
                        <p className="text-slate-400 text-center mt-8">السلة فارغة</p>
                    ) : (
                        <div className="space-y-3">
                           {cart.map(item => (
                                <div key={item.id} className="flex flex-col gap-2 bg-slate-700/50 p-2 rounded-md">
                                    <div className="flex justify-between items-center">
                                        <p className="font-semibold flex-grow break-all">{item.name}</p>
                                        <button onClick={() => removeFromCart(item.id)} className="w-6 h-6 bg-red-600 rounded flex items-center justify-center text-white flex-shrink-0 ml-2">
                                            &times;
                                        </button>
                                    </div>
                                    <div className="flex items-center gap-4 text-sm">
                                        {item.trackingMethod !== 'value' && (
                                            <div className="flex items-center gap-1">
                                                <label htmlFor={`q-${item.id}`} className="text-slate-400">الكمية:</label>
                                                <input
                                                    id={`q-${item.id}`}
                                                    type="number"
                                                    value={item.quantity}
                                                    onChange={(e) => updateCartItem(item.id, 'quantity', Number(e.target.value))}
                                                    className="w-16 p-1 bg-slate-600 border border-slate-500 rounded-md text-center"
                                                    min="1"
                                                />
                                            </div>
                                        )}
                                        <div className="flex items-center gap-1">
                                            <label htmlFor={`p-${item.id}`} className="text-slate-400">{item.trackingMethod === 'value' ? 'المبلغ:' : 'السعر:'}</label>
                                            <input
                                                id={`p-${item.id}`}
                                                type="number"
                                                step="0.01"
                                                value={item.price}
                                                onChange={(e) => updateCartItem(item.id, 'price', Number(e.target.value))}
                                                className="w-24 p-1 bg-slate-600 border border-slate-500 rounded-md text-center"
                                                min="0"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <div className="border-t border-slate-700 pt-4 mt-4 flex-shrink-0">
                     <button onClick={() => setManualItemModalOpen(true)} className="w-full mb-3 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition-colors">
                        إضافة صنف يدوي
                    </button>
                    <div className="flex justify-between items-center mb-2 text-md">
                        <span className="font-semibold text-slate-400">الإجمالي المحسوب:</span>
                        <span className="font-bold text-slate-400">{formatCurrency(cartTotal)} جنيه</span>
                    </div>
                     <div className="flex justify-between items-center mb-4 text-xl bg-slate-900/50 p-2 rounded-md">
                        <label htmlFor="totalOverride" className="font-bold">الإجمالي النهائي:</label>
                        <input
                            id="totalOverride"
                            type="number"
                            placeholder={formatCurrency(cartTotal)}
                            value={totalOverride}
                            onChange={(e) => setTotalOverride(e.target.value)}
                            className="w-32 p-1 bg-slate-700 border border-slate-600 rounded-md text-center font-bold text-cyan-400"
                            min="0"
                            step="0.01"
                        />
                    </div>
                    <input
                        type="text"
                        placeholder="اسم العميل (للديون فقط)"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full p-2 mb-3 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                    />
                    <input
                        type="text"
                        placeholder="اسم المستلم"
                        value={receivedBy}
                        onChange={(e) => setReceivedBy(e.target.value)}
                        className="w-full p-2 mb-3 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2">
                        <button onClick={() => handleCheckout(false)} disabled={cart.length === 0} className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed">
                            إتمام البيع
                        </button>
                         <button onClick={() => handleCheckout(true)} disabled={cart.length === 0 || !customerName.trim()} className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded-md transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed">
                            تسجيل كدين
                        </button>
                    </div>
                     <button onClick={() => setCart([])} disabled={cart.length === 0} className="w-full mt-2 bg-red-600/80 hover:bg-red-700/80 text-white font-bold py-2 px-4 rounded-md transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed">
                        إفراغ السلة
                    </button>
                </div>
            </div>
             <Modal isOpen={valueSaleModal.isOpen} onClose={() => setValueSaleModal({isOpen: false, product: null})} title={`بيع من ${valueSaleModal.product?.name}`}>
                <form onSubmit={handleValueSale} className="space-y-4">
                    <p className="text-sm text-slate-400">الرصيد المتاح: <span className="font-bold text-cyan-400">{formatCurrency(valueSaleModal.product?.quantity ?? 0)} جنيه</span></p>
                    <input 
                        ref={valueSaleAmountRef}
                        name="amount" 
                        type="number" 
                        placeholder="المبلغ المراد بيعه" 
                        required 
                        autoFocus
                        step="0.01"
                        min="0.01"
                        max={valueSaleModal.product?.quantity}
                        className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" 
                    />
                    <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors">إضافة للفاتورة</button>
                </form>
            </Modal>
            <Modal isOpen={isManualItemModalOpen} onClose={() => setManualItemModalOpen(false)} title="إضافة صنف يدوي للفاتورة">
                <form ref={manualItemFormRef} onSubmit={handleAddManualItem} className="space-y-4">
                    <input name="name" type="text" placeholder="اسم الصنف" required autoFocus className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <input name="price" type="number" step="0.01" min="0" placeholder="سعر الوحدة" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <input name="quantity" type="number" min="1" placeholder="الكمية" required defaultValue="1" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors">إضافة للفاتورة</button>
                </form>
            </Modal>
        </div>
    );
};

const InventoryPage: React.FC<Omit<AppState, 'autoBackupConfig' | 'setAutoBackupConfig' | 'securityConfig' | 'setSecurityConfig' | 'addDebtLogEntry' | 'invoices' | 'setInvoices' | 'debtLog' | 'setDebtLog' | 'cart' | 'setCart'>> = ({ products, setProducts, setToastMessage, setManualTransactions }) => {
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    const [isEditModalOpen, setEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [isStockModalOpen, setStockModalOpen] = useState(false);
    const [stockModalMode, setStockModalMode] = useState<'add' | 'deduct'>('add');
    const [isAdjustmentModalOpen, setAdjustmentModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [newProductTrackingMethod, setNewProductTrackingMethod] = useState<'quantity' | 'value'>('quantity');
    const newProductFormRef = useRef<HTMLFormElement>(null);
    const editProductFormRef = useRef<HTMLFormElement>(null);
    const stockUpdateFormRef = useRef<HTMLFormElement>(null);
    const adjustmentFormRef = useRef<HTMLFormElement>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const totalInventoryValue = useMemo(() => products.reduce((total, product) => {
        if ((product.trackingMethod ?? 'quantity') === 'value') {
            return total + product.quantity;
        }
        if (product.category === 'inventory_adjustment') {
             return total + product.price; // price is negative for adjustments
        }
        return total + ((product.costPrice || 0) * product.quantity);
    }, 0), [products]);

    const expectedProfit = useMemo(() => products.reduce((profit, product) => {
        if ((product.trackingMethod ?? 'quantity') !== 'quantity' || product.costPrice === undefined) {
            return profit;
        }
        return profit + ((product.price - product.costPrice) * product.quantity);
    }, 0), [products]);

    const totalItemsCount = useMemo(() => products.filter(p => p.category !== 'inventory_adjustment' && (p.trackingMethod ?? 'quantity') === 'quantity').reduce((total, product) => total + product.quantity, 0), [products]);

    const filteredProducts = useMemo(() => {
        const regularProducts = products.filter(p => p.category !== 'inventory_adjustment');
        if (!searchTerm) return regularProducts;
        const lowercasedTerm = searchTerm.toLowerCase();
        return regularProducts.filter(p =>
            p.name.toLowerCase().includes(lowercasedTerm) ||
            p.category.toLowerCase().includes(lowercasedTerm) ||
            (p.barcode && p.barcode.toLowerCase().includes(lowercasedTerm))
        );
    }, [products, searchTerm]);

    const handleAddProduct = (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData(newProductFormRef.current!);
        const trackingMethod = formData.get('trackingMethod') as 'quantity' | 'value';
    
        const name = formData.get('name') as string;
        const barcode = formData.get('barcode') as string;
        const category = formData.get('category') as string;
        const quantityInput = formData.get('quantity') as string;
        
        if (barcode.trim() && products.some(p => p.barcode === barcode.trim())) {
            setToastMessage("هذا الباركود مسجل بالفعل لمنتج آخر.");
            return;
        }
    
        if (!name.trim() || !category.trim() || quantityInput.trim() === '') {
            setToastMessage("يرجى ملء اسم المنتج والفئة والكمية.");
            return;
        }
        const quantity = Number(quantityInput);
        if (isNaN(quantity)) {
            setToastMessage("الكمية المدخلة غير صحيحة.");
            return;
        }
    
        if (trackingMethod === 'value') {
            const newProduct: Product = {
                id: Date.now().toString(), name, barcode: barcode || undefined, category, quantity, price: 0, trackingMethod: 'value',
            };
            setProducts(prev => [newProduct, ...prev]);
            setToastMessage(`تم إضافة المنتج: ${newProduct.name}`);
            setAddModalOpen(false);
            return;
        }
    
        // Logic for quantity-based products
        const priceInput = formData.get('price') as string;
        if (priceInput.trim() === '') {
            setToastMessage("يرجى إدخال سعر البيع.");
            return;
        }
        const price = Number(priceInput);
        if (isNaN(price)) {
            setToastMessage("يرجى إدخال سعر بيع صحيح.");
            return;
        }
    
        const minQtyValue = formData.get('minQuantity') as string;
        const pricePerCarton = Number(formData.get('pricePerCarton'));
        const boxesPerCarton = Number(formData.get('boxesPerCarton'));
        const piecesPerBox = Number(formData.get('piecesPerBox'));
        const manualCostPriceInput = formData.get('costPrice') as string;
        let costPrice = 0;
        let isCostPriceSet = false;
    
        if (pricePerCarton > 0 && boxesPerCarton > 0 && piecesPerBox > 0) {
            costPrice = pricePerCarton / (boxesPerCarton * piecesPerBox);
            isCostPriceSet = true;
        } else if (manualCostPriceInput.trim() !== '') {
            costPrice = Number(manualCostPriceInput);
            if (isNaN(costPrice)) {
                setToastMessage("سعر التكلفة اليدوي غير صحيح.");
                return;
            }
            isCostPriceSet = true;
        }
    
        if (!isCostPriceSet) {
            setToastMessage('يرجى إدخال بيانات الكرتونة لحساب التكلفة تلقائياً، أو إدخال سعر التكلفة يدوياً.');
            return;
        }
    
        const newProduct: Product = {
            id: Date.now().toString(),
            name,
            barcode: barcode || undefined,
            category,
            price,
            costPrice,
            quantity,
            minQuantity: minQtyValue ? Number(minQtyValue) : undefined,
            trackingMethod: 'quantity',
            pricePerCarton: pricePerCarton > 0 ? pricePerCarton : undefined,
            boxesPerCarton: boxesPerCarton > 0 ? boxesPerCarton : undefined,
            piecesPerBox: piecesPerBox > 0 ? piecesPerBox : undefined,
        };
        setProducts(prev => [newProduct, ...prev]);
        setToastMessage(`تم إضافة المنتج: ${newProduct.name}`);
        setAddModalOpen(false);
    };

    const openEditModal = (product: Product) => {
        setSelectedProduct(product);
        setEditModalOpen(true);
    };

    const handleEditProduct = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedProduct) return;
        const formData = new FormData(editProductFormRef.current!);
        const trackingMethod = selectedProduct.trackingMethod ?? 'quantity';
    
        const name = formData.get('name') as string;
        const barcode = formData.get('barcode') as string;
        const category = formData.get('category') as string;
        
        if (barcode.trim() && products.some(p => p.id !== selectedProduct.id && p.barcode === barcode.trim())) {
            setToastMessage("هذا الباركود مسجل بالفعل لمنتج آخر.");
            return;
        }
    
        if (!name.trim() || !category.trim()) {
            setToastMessage("يرجى ملء اسم المنتج والفئة.");
            return;
        }
    
        let costPrice: number | undefined = selectedProduct.costPrice;
        let price = selectedProduct.price;
        const minQtyValue = formData.get('minQuantity') as string;
        let pricePerCarton: number | undefined = selectedProduct.pricePerCarton;
        let boxesPerCarton: number | undefined = selectedProduct.boxesPerCarton;
        let piecesPerBox: number | undefined = selectedProduct.piecesPerBox;
    
        if (trackingMethod === 'quantity') {
            const priceInput = formData.get('price') as string;
            if (priceInput.trim() === '') {
                setToastMessage("يرجى إدخال سعر البيع.");
                return;
            }
            price = Number(priceInput);
            if (isNaN(price)) {
                setToastMessage("يرجى إدخال سعر بيع صحيح.");
                return;
            }
    
            pricePerCarton = Number(formData.get('pricePerCarton'));
            boxesPerCarton = Number(formData.get('boxesPerCarton'));
            piecesPerBox = Number(formData.get('piecesPerBox'));
            const manualCostPriceInput = formData.get('costPrice') as string;
            let isCostPriceSet = false;
    
            if (pricePerCarton > 0 && boxesPerCarton > 0 && piecesPerBox > 0) {
                costPrice = pricePerCarton / (boxesPerCarton * piecesPerBox);
                isCostPriceSet = true;
            } else if (manualCostPriceInput.trim() !== '') {
                costPrice = Number(manualCostPriceInput);
                if (isNaN(costPrice)) {
                    setToastMessage("سعر التكلفة اليدوي غير صحيح.");
                    return;
                }
                isCostPriceSet = true;
            }
    
            if (!isCostPriceSet) {
                setToastMessage('يرجى إدخال بيانات الكرتونة لحساب التكلفة تلقائياً، أو إدخال سعر التكلفة يدوياً.');
                return;
            }
        }
    
        const updatedProduct: Product = {
            ...selectedProduct,
            name,
            barcode: barcode || undefined,
            category,
            price: trackingMethod === 'value' ? 0 : price,
            costPrice: trackingMethod === 'quantity' ? costPrice : undefined,
            minQuantity: trackingMethod === 'quantity' && minQtyValue ? Number(minQtyValue) : undefined,
            pricePerCarton: trackingMethod === 'quantity' && pricePerCarton > 0 ? pricePerCarton : undefined,
            boxesPerCarton: trackingMethod === 'quantity' && boxesPerCarton > 0 ? boxesPerCarton : undefined,
            piecesPerBox: trackingMethod === 'quantity' && piecesPerBox > 0 ? piecesPerBox : undefined,
        };
        setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
        setToastMessage(`تم تعديل المنتج: ${updatedProduct.name}`);
        setEditModalOpen(false);
    };

    const openDeleteModal = (product: Product) => {
        setSelectedProduct(product);
        setDeleteModalOpen(true);
    };

    const handleDeleteProduct = () => {
        if (!selectedProduct) return;
        setProducts(prev => prev.filter(p => p.id !== selectedProduct.id));
        setToastMessage(`تم حذف المنتج: ${selectedProduct.name}`);
        setDeleteModalOpen(false);
    };
    
    const handleStockUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedProduct) return;
        const formData = new FormData(stockUpdateFormRef.current!);
        const quantityToUpdate = Number(formData.get('quantity'));

        if (quantityToUpdate <= 0) {
            setToastMessage("الكمية يجب أن تكون أكبر من صفر.");
            return;
        }

        if (stockModalMode === 'deduct' && quantityToUpdate > selectedProduct.quantity) {
             setToastMessage(`لا يمكن خصم كمية أكبر من المتاح (${selectedProduct.quantity}).`);
             return;
        }
        
        setProducts(prev => prev.map(p => {
            if (p.id === selectedProduct.id) {
                const newQuantity = stockModalMode === 'add'
                    ? p.quantity + quantityToUpdate
                    : p.quantity - quantityToUpdate;
                return { ...p, quantity: newQuantity };
            }
            return p;
        }));
        
        const actionText = stockModalMode === 'add' ? 'إضافة' : 'خصم';
        
        setToastMessage(`تم ${actionText} مخزون: ${selectedProduct.name}`);
        setStockModalOpen(false);
    };

    const openStockModal = (product: Product, mode: 'add' | 'deduct') => {
        setSelectedProduct(product);
        setStockModalMode(mode);
        setStockModalOpen(true);
    };
    
    const handleDeductValue = (e: React.FormEvent) => {
        e.preventDefault();
        if (!adjustmentFormRef.current) return;
    
        const formData = new FormData(adjustmentFormRef.current);
        const amount = Number(formData.get('amount'));
        const description = formData.get('description') as string;
    
        if (amount <= 0) {
            setToastMessage("المبلغ يجب أن يكون أكبر من صفر.");
            return;
        }
    
        const newAdjustmentProduct: Product = {
            id: `adj-${Date.now().toString()}`,
            name: `خصم قيمة: ${description}`,
            category: 'inventory_adjustment',
            price: -amount,
            quantity: 1,
        };
        setProducts(prev => [newAdjustmentProduct, ...prev]);
    
        const newTransaction: ManualTransaction = {
            id: `adj-trx-${Date.now().toString()}`,
            date: new Date().toISOString().split('T')[0],
            type: 'withdrawal',
            description: `خصم قيمة من المخزون: ${description}`,
            amount: amount,
        };
        setManualTransactions(prev => [newTransaction, ...prev]);
        
        setToastMessage(`تم خصم مبلغ ${formatCurrency(amount)} من قيمة المخزون.`);
        setAdjustmentModalOpen(false);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-cyan-400">صفحة المخازن</h1>
                <div className="flex gap-2">
                    <button onClick={() => setAdjustmentModalOpen(true)} className="flex items-center bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded-md transition-colors">
                        خصم قيمة
                    </button>
                    <button onClick={() => { setNewProductTrackingMethod('quantity'); setAddModalOpen(true); }} className="flex items-center bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors">
                        <PlusIcon />
                        إضافة منتج جديد
                    </button>
                </div>
            </div>
            
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="ابحث بالاسم أو الفئة أو الباركود..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full p-3 bg-slate-800 border border-slate-700 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
                <div className="bg-slate-800 rounded-lg shadow-lg p-6">
                    <h2 className="text-lg text-slate-400">قيمة المخزون (بالتكلفة)</h2>
                    <p className="text-3xl font-bold text-green-400">{formatCurrency(totalInventoryValue)} جنيه</p>
                </div>
                 <div className="bg-slate-800 rounded-lg shadow-lg p-6">
                    <h2 className="text-lg text-slate-400">الربح المتوقع من المخزون</h2>
                    <p className="text-3xl font-bold text-teal-400">{formatCurrency(expectedProfit)} جنيه</p>
                </div>
                 <div className="bg-slate-800 rounded-lg shadow-lg p-6">
                    <h2 className="text-lg text-slate-400">إجمالي عدد القطع</h2>
                    <p className="text-3xl font-bold text-cyan-400">{totalItemsCount.toLocaleString('en-US')}</p>
                </div>
                <div className="bg-slate-800 rounded-lg shadow-lg p-6">
                    <h2 className="text-lg text-slate-400">عدد المنتجات الفريدة</h2>
                    <p className="text-3xl font-bold text-blue-400">{products.filter(p => p.category !== 'inventory_adjustment').length}</p>
                </div>
            </div>

            <div className="bg-slate-800 rounded-lg shadow-lg overflow-x-auto">
                <table className="w-full text-right">
                    <thead className="bg-slate-700">
                        <tr>
                            <th className="p-4 whitespace-nowrap">المنتج</th>
                            <th className="p-4 whitespace-nowrap">الباركود</th>
                            <th className="p-4 whitespace-nowrap">الفئة</th>
                            <th className="p-4 whitespace-nowrap">سعر الكرتونة</th>
                            <th className="p-4 whitespace-nowrap">علب بالكرتونة</th>
                            <th className="p-4 whitespace-nowrap">قطع بالعلبة</th>
                            <th className="p-4 whitespace-nowrap">سعر التكلفة</th>
                            <th className="p-4 whitespace-nowrap">سعر البيع</th>
                            <th className="p-4 whitespace-nowrap">الكمية / القيمة</th>
                            <th className="p-4 whitespace-nowrap">الحد الأدنى</th>
                            <th className="p-4 whitespace-nowrap">إجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.length > 0 ? filteredProducts.map(product => {
                            const trackingMethod = product.trackingMethod ?? 'quantity';
                            const isLowStock = trackingMethod === 'quantity' && ((product.minQuantity !== undefined && product.quantity <= product.minQuantity) || product.quantity === 0);
                            return (
                                <tr key={product.id} className={`border-b border-slate-700 last:border-b-0 hover:bg-slate-700/50 ${isLowStock ? 'bg-red-900/40' : ''}`}>
                                    <td className="p-4 font-semibold whitespace-nowrap">{product.name}</td>
                                    <td className="p-4 text-slate-400 font-mono whitespace-nowrap">{product.barcode || '---'}</td>
                                    <td className="p-4 text-slate-400 whitespace-nowrap">{product.category}</td>
                                    <td className="p-4 text-slate-400 whitespace-nowrap">{product.pricePerCarton ? `${formatCurrency(product.pricePerCarton)}` : '---'}</td>
                                    <td className="p-4 text-slate-400 whitespace-nowrap">{product.boxesPerCarton || '---'}</td>
                                    <td className="p-4 text-slate-400 whitespace-nowrap">{product.piecesPerBox || '---'}</td>
                                    <td className="p-4 text-amber-400 whitespace-nowrap">{trackingMethod === 'quantity' ? `${formatCurrency(product.costPrice || 0)} جنيه` : '---'}</td>
                                    <td className="p-4 whitespace-nowrap">{trackingMethod === 'quantity' ? `${formatCurrency(product.price)} جنيه` : <span className="text-amber-300 font-semibold">بالقيمة</span>}</td>
                                    <td className="p-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            {trackingMethod === 'quantity' ? (
                                                <span className={`px-3 py-1 text-sm rounded-full font-semibold ${
                                                    isLowStock
                                                    ? 'bg-red-500/20 text-red-300'
                                                    : product.quantity > 5 ? 'bg-green-500/20 text-green-300'
                                                    : 'bg-yellow-500/20 text-yellow-300'
                                                }`}>
                                                    {product.quantity}
                                                </span>
                                            ) : (
                                                <span className="font-bold text-green-300">{formatCurrency(product.quantity)} جنيه</span>
                                            )}
                                            {isLowStock && <WarningIcon />}
                                        </div>
                                    </td>
                                    <td className="p-4 text-slate-400 whitespace-nowrap">{trackingMethod === 'quantity' ? (product.minQuantity ?? 'غير محدد') : '---'}</td>
                                    <td className="p-4 whitespace-nowrap">
                                        <div className="flex items-center gap-2">
                                            <button onClick={() => openStockModal(product, 'add')} className="bg-green-600 hover:bg-green-500 text-white font-bold py-1 px-3 rounded-md transition-colors text-sm whitespace-nowrap">
                                                {trackingMethod === 'quantity' ? 'إضافة' : '+ رصيد'}
                                            </button>
                                            <button onClick={() => openStockModal(product, 'deduct')} className="bg-amber-600 hover:bg-amber-500 text-white font-bold py-1 px-3 rounded-md transition-colors text-sm whitespace-nowrap">
                                                {trackingMethod === 'quantity' ? 'خصم' : '- رصيد'}
                                            </button>
                                            <button onClick={() => openEditModal(product)} title="تعديل المنتج" className="p-2 bg-blue-600/80 hover:bg-blue-700/80 text-white rounded-md transition-colors">
                                                <PencilIcon />
                                            </button>
                                            <button onClick={() => openDeleteModal(product)} title="حذف المنتج" className="p-2 bg-red-600/80 hover:bg-red-700/80 text-white rounded-md transition-colors">
                                                <TrashIcon />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )
                        }) : null}
                    </tbody>
                </table>
                 {filteredProducts.length === 0 && (
                    <div className="text-center py-8 text-slate-400">
                        {searchTerm ? 'لا توجد منتجات تطابق بحثك.' : 'المخزون فارغ. قم بإضافة منتجات جديدة.'}
                    </div>
                )}
            </div>

            <Modal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} title="إضافة منتج جديد">
                <form ref={newProductFormRef} onSubmit={handleAddProduct} className="space-y-4">
                    <input name="name" type="text" placeholder="اسم المنتج" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <input name="barcode" type="text" placeholder="الباركود (اختياري)" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <input name="category" type="text" placeholder="الفئة" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">طريقة التتبع</label>
                        <select name="trackingMethod" value={newProductTrackingMethod} onChange={(e) => setNewProductTrackingMethod(e.target.value as any)} className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none">
                            <option value="quantity">بالكمية</option>
                            <option value="value">بالقيمة</option>
                        </select>
                    </div>

                    {newProductTrackingMethod === 'quantity' ? (
                        <>
                           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <input name="pricePerCarton" type="number" step="0.01" placeholder="سعر الكرتونة" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                                <input name="boxesPerCarton" type="number" placeholder="علب بالكرتونة" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                                <input name="piecesPerBox" type="number" placeholder="قطع بالعلبة" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                           </div>
                           <p className="text-xs text-center text-slate-400 -mt-2">أدخل بيانات الكرتونة ليتم حساب سعر التكلفة تلقائياً، أو أدخله يدوياً.</p>
                           <input name="costPrice" type="number" step="0.01" placeholder="سعر التكلفة (للقطعة)" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                           <input name="price" type="number" step="0.01" placeholder="سعر البيع" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                           <input name="quantity" type="number" placeholder="الكمية" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                           <input name="minQuantity" type="number" placeholder="الحد الأدنى للكمية (اختياري)" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                        </>
                    ) : (
                         <input name="quantity" type="number" step="0.01" placeholder="القيمة الابتدائية (الرصيد)" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    )}
                   
                    <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors">إضافة</button>
                </form>
            </Modal>

            <Modal isOpen={isEditModalOpen} onClose={() => setEditModalOpen(false)} title={`تعديل بيانات ${selectedProduct?.name}`}>
                {selectedProduct && <form ref={editProductFormRef} onSubmit={handleEditProduct} className="space-y-4">
                     <p className="text-sm bg-slate-700/50 p-2 rounded-md">نوع التتبع: <span className="font-bold text-cyan-300">{(selectedProduct.trackingMethod ?? 'quantity') === 'quantity' ? 'بالكمية' : 'بالقيمة'}</span> (لا يمكن تغييره)</p>
                    <input name="name" type="text" placeholder="اسم المنتج" defaultValue={selectedProduct.name} className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <input name="barcode" type="text" placeholder="الباركود (اختياري)" defaultValue={selectedProduct.barcode ?? ''} className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <input name="category" type="text" placeholder="الفئة" defaultValue={selectedProduct.category} className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    {(selectedProduct.trackingMethod ?? 'quantity') === 'quantity' && (
                        <>
                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <input name="pricePerCarton" type="number" step="0.01" placeholder="سعر الكرتونة" defaultValue={selectedProduct.pricePerCarton ?? ''} className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                                <input name="boxesPerCarton" type="number" placeholder="علب بالكرتونة" defaultValue={selectedProduct.boxesPerCarton ?? ''} className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                                <input name="piecesPerBox" type="number" placeholder="قطع بالعلبة" defaultValue={selectedProduct.piecesPerBox ?? ''} className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                             </div>
                            <p className="text-xs text-center text-slate-400 -mt-2">أدخل بيانات الكرتونة ليتم حساب سعر التكلفة تلقائياً، أو أدخله يدوياً.</p>
                             <input name="costPrice" type="number" step="0.01" placeholder="سعر التكلفة" defaultValue={selectedProduct.costPrice ?? ''} className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                             <input name="price" type="number" step="0.01" placeholder="سعر البيع" defaultValue={selectedProduct.price} className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                             <input name="minQuantity" type="number" placeholder="الحد الأدنى للكمية (اختياري)" defaultValue={selectedProduct.minQuantity ?? ''} className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                        </>
                    )}
                    <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors">حفظ التعديلات</button>
                </form>}
            </Modal>
            
            <Modal isOpen={isDeleteModalOpen} onClose={() => setDeleteModalOpen(false)} title={`حذف المنتج ${selectedProduct?.name}`}>
                <div className="space-y-6">
                    <p className="text-slate-300">هل أنت متأكد أنك تريد حذف هذا المنتج؟ لا يمكن التراجع عن هذا الإجراء.</p>
                    <div className="flex justify-end gap-4">
                        <button onClick={() => setDeleteModalOpen(false)} className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-md transition-colors">إلغاء</button>
                        <button onClick={handleDeleteProduct} className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition-colors">نعم، حذف</button>
                    </div>
                </div>
            </Modal>

            <Modal isOpen={isStockModalOpen} onClose={() => setStockModalOpen(false)} title={`${stockModalMode === 'add' ? 'إضافة' : 'خصم'} ${ (selectedProduct?.trackingMethod ?? 'quantity') === 'quantity' ? 'مخزون' : 'رصيد'} لـ ${selectedProduct?.name}`}>
                <form ref={stockUpdateFormRef} onSubmit={handleStockUpdate} className="space-y-4">
                    <input 
                        name="quantity" 
                        type="number" 
                        step="any"
                        min="0.01"
                        placeholder={
                            (selectedProduct?.trackingMethod ?? 'quantity') === 'quantity'
                                ? `الكمية المراد ${stockModalMode === 'add' ? 'إضافتها' : 'خصمها'}`
                                : `المبلغ المراد ${stockModalMode === 'add' ? 'إضافته' : 'خصمه'}`
                        } 
                        required 
                        autoFocus
                        className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" 
                    />
                    <button type="submit" className={`w-full text-white font-bold py-2 px-4 rounded-md transition-colors ${stockModalMode === 'add' ? 'bg-cyan-600 hover:bg-cyan-700' : 'bg-amber-600 hover:bg-amber-700'}`}>
                         {stockModalMode === 'add' ? 'تحديث المخزون' : 'تنفيذ الخصم'}
                    </button>
                </form>
            </Modal>

            <Modal isOpen={isAdjustmentModalOpen} onClose={() => setAdjustmentModalOpen(false)} title="خصم قيمة من المخزون">
                <form ref={adjustmentFormRef} onSubmit={handleDeductValue} className="space-y-4">
                    <p className="text-sm text-slate-400">سيؤدي هذا الإجراء إلى إنشاء خصم مالي مباشر من القيمة الإجمالية للمخزون، وسيتم تسجيله كعملية سحب من الخزنة.</p>
                    <input name="amount" type="number" step="0.01" min="0.01" placeholder="المبلغ المراد خصمه" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <input name="description" type="text" placeholder="السبب (مثال: بضاعة تالفة، فرق جرد)" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded-md transition-colors">تنفيذ الخصم</button>
                </form>
            </Modal>
        </div>
    );
};

const DataManagementPage: React.FC<Omit<AppState, 'addDebtLogEntry' | 'cart' | 'setCart'>> = ({ products, expenses, invoices, debtLog, manualTransactions, setProducts, setExpenses, setInvoices, setDebtLog, setManualTransactions, setToastMessage, autoBackupConfig, setAutoBackupConfig, securityConfig, setSecurityConfig }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [email, setEmail] = useState(autoBackupConfig.email);
    const [autoBackup, setAutoBackup] = useState<{ data: any; timestamp: string } | null>(null);
    const [exportPassword, setExportPassword] = useState('');
    const [decryptionModalState, setDecryptionModalState] = useState<{ isOpen: boolean; fileContent: string | null }>({ isOpen: false, fileContent: null });
    const decryptionPasswordRef = useRef<HTMLInputElement>(null);

    // --- Crypto Helpers ---
    const arrayBufferToBase64 = (buffer: ArrayBuffer): string => {
        let binary = '';
        const bytes = new Uint8Array(buffer);
        bytes.forEach((byte) => binary += String.fromCharCode(byte));
        return window.btoa(binary);
    };

    const base64ToArrayBuffer = (base64: string): ArrayBuffer => {
        const binary_string = window.atob(base64);
        const len = binary_string.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            bytes[i] = binary_string.charCodeAt(i);
        }
        return bytes.buffer;
    };

    const getCryptoKey = (password: string, salt: Uint8Array) => {
        const enc = new TextEncoder();
        return crypto.subtle.importKey(
            'raw',
            enc.encode(password),
            { name: 'PBKDF2' },
            false,
            ['deriveKey']
        ).then(keyMaterial =>
            crypto.subtle.deriveKey(
                {
                    name: 'PBKDF2',
                    salt: salt,
                    iterations: 100000,
                    hash: 'SHA-256',
                },
                keyMaterial,
                { name: 'AES-GCM', length: 256 },
                true,
                ['encrypt', 'decrypt']
            )
        );
    };

    const encryptData = async (data: string, password: string): Promise<string> => {
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const key = await getCryptoKey(password, salt);
        const encryptedContent = await crypto.subtle.encrypt(
            { name: 'AES-GCM', iv: iv },
            key,
            new TextEncoder().encode(data)
        );

        const encryptedData = {
            isEncrypted: true,
            salt: arrayBufferToBase64(salt.buffer),
            iv: arrayBufferToBase64(iv.buffer),
            ciphertext: arrayBufferToBase64(encryptedContent),
        };
        return JSON.stringify(encryptedData, null, 2);
    };

    const decryptData = async (encryptedJson: string, password: string): Promise<string> => {
        const encryptedData = JSON.parse(encryptedJson);
        const salt = base64ToArrayBuffer(encryptedData.salt);
        const iv = base64ToArrayBuffer(encryptedData.iv);
        const ciphertext = base64ToArrayBuffer(encryptedData.ciphertext);
        const key = await getCryptoKey(password, new Uint8Array(salt));

        const decrypted = await crypto.subtle.decrypt(
            { name: 'AES-GCM', iv: new Uint8Array(iv) },
            key,
            ciphertext
        );
        return new TextDecoder().decode(decrypted);
    };

    useEffect(() => {
        const backupDataString = localStorage.getItem('autoBackupData');
        if (backupDataString) {
            try {
                setAutoBackup(JSON.parse(backupDataString));
            } catch (e) {
                console.error("Failed to parse auto backup data", e);
            }
        }
    }, [autoBackupConfig.lastBackupTimestamp]);

    const handleExport = async () => {
        const data = { products, expenses, invoices, debtLog, manualTransactions, autoBackupConfig, securityConfig };
        let jsonString = JSON.stringify(data, null, 2);

        if (exportPassword) {
            try {
                jsonString = await encryptData(jsonString, exportPassword);
                setToastMessage("يتم تشفير البيانات وتصديرها...");
            } catch (error) {
                setToastMessage("فشل تشفير البيانات.");
                console.error("Encryption failed:", error);
                return;
            }
        }
        
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        const date = new Date().toISOString().split('T')[0];
        link.download = `backup-${date}${exportPassword ? '-encrypted' : ''}.json`;
        link.click();
        URL.revokeObjectURL(url);
        
        setToastMessage(exportPassword ? "تم تصدير البيانات المشفرة بنجاح." : "تم تصدير البيانات بنجاح.");
        setExportPassword('');
    };

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const processImportData = (data: any) => {
        if (!data.products || !Array.isArray(data.products)) {
            throw new Error("ملف البيانات غير صالح أو لا يحتوي على قسم المنتجات.");
        }
        
        setProducts(data.products);
        setExpenses(data.expenses && Array.isArray(data.expenses) ? data.expenses : []);
        setInvoices(data.invoices && Array.isArray(data.invoices) ? data.invoices : []);
        setDebtLog(data.debtLog && Array.isArray(data.debtLog) ? data.debtLog : []);
        setManualTransactions(data.manualTransactions && Array.isArray(data.manualTransactions) ? data.manualTransactions : []);

        if (data.autoBackupConfig) {
            setAutoBackupConfig(data.autoBackupConfig);
        }
        if (data.securityConfig) {
            setSecurityConfig(data.securityConfig);
        }
        setToastMessage("تم استيراد البيانات بنجاح!");
    };


    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const text = e.target?.result;
                if (typeof text !== 'string') throw new Error("File content is not readable");
                const data = JSON.parse(text);

                if (data.isEncrypted && data.ciphertext) {
                    setDecryptionModalState({ isOpen: true, fileContent: text });
                } else {
                    processImportData(data);
                }

            } catch (error) {
                console.error("Failed to import data:", error);
                const errorMessage = error instanceof Error ? error.message : "حدث خطأ أثناء استيراد الملف.";
                setToastMessage(`فشل الاستيراد: ${errorMessage}`);
            }
        };
        reader.readAsText(file);
        event.target.value = '';
    };
    
    const handleDecryptAndImport = async (e: React.FormEvent) => {
        e.preventDefault();
        const password = decryptionPasswordRef.current?.value;
        if (!password || !decryptionModalState.fileContent) return;

        try {
            const decryptedJson = await decryptData(decryptionModalState.fileContent, password);
            const data = JSON.parse(decryptedJson);
            processImportData(data);
            setDecryptionModalState({ isOpen: false, fileContent: null });
        } catch (error) {
            console.error("Decryption failed:", error);
            setToastMessage("فشل فك التشفير. قد تكون كلمة المرور غير صحيحة.");
        }
    };


    const handleToggleAutoBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
        setAutoBackupConfig(prev => ({ ...prev, isEnabled: e.target.checked }));
        setToastMessage(e.target.checked ? "تم تفعيل النسخ الاحتياطي التلقائي." : "تم إيقاف النسخ الاحتياطي التلقائي.");
    };

    const handleSaveConfig = () => {
        setAutoBackupConfig(prev => ({ ...prev, email: email }));
        setToastMessage("تم حفظ إعدادات النسخ الاحتياطي.");
    };

    const handleRestoreAutoBackup = () => {
        if (!autoBackup) {
            setToastMessage("لا توجد نسخة احتياطية تلقائية لاستعادتها.");
            return;
        }
        if (window.confirm(`هل أنت متأكد من أنك تريد استعادة البيانات من النسخة الاحتياطية بتاريخ ${new Date(autoBackup.timestamp).toLocaleString('ar-EG')}؟ سيتم الكتابة فوق جميع البيانات الحالية.`)) {
            setProducts(autoBackup.data.products || []);
            setExpenses(autoBackup.data.expenses || []);
            setInvoices(autoBackup.data.invoices || []);
            setDebtLog(autoBackup.data.debtLog || []);
            setManualTransactions(autoBackup.data.manualTransactions || []);
            if (autoBackup.data.autoBackupConfig) {
                setAutoBackupConfig(autoBackup.data.autoBackupConfig);
            }
            if (autoBackup.data.securityConfig) {
                setSecurityConfig(autoBackup.data.securityConfig);
            }
            setToastMessage("تم استعادة البيانات بنجاح من النسخة التلقائية.");
        }
    };
    
    const getNextBackupTime = () => {
        if (!autoBackupConfig.isEnabled || !autoBackupConfig.lastBackupTimestamp) return null;
        const lastBackupDate = new Date(autoBackupConfig.lastBackupTimestamp);
        const nextBackupDate = new Date(lastBackupDate.getTime() + 6 * 60 * 60 * 1000);
        return nextBackupDate.toLocaleString('ar-EG');
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-cyan-400">الملف والنسخ الاحتياطي</h1>
            <div className="bg-slate-800 rounded-lg shadow-lg p-6 space-y-6">
                <div>
                    <h2 className="text-xl font-semibold mb-2">تصدير البيانات (يدوي)</h2>
                    <p className="text-slate-400 mb-4">
                        احفظ نسخة احتياطية شاملة من بيانات البرنامج بالكامل. يمكنك اختيارياً حماية النسخة بكلمة مرور لتشفيرها.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <input
                            type="password"
                            placeholder="كلمة مرور التشفير (اختياري)"
                            value={exportPassword}
                            onChange={(e) => setExportPassword(e.target.value)}
                            className="flex-grow p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                        />
                        <button onClick={handleExport} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition-colors whitespace-nowrap">
                            تصدير البيانات
                        </button>
                    </div>
                </div>
                <div className="border-t border-slate-700"></div>
                <div>
                    <h2 className="text-xl font-semibold mb-2">استيراد البيانات (يدوي)</h2>
                    <p className="text-slate-400 mb-4">
                        استرجع بياناتك من ملف نسخ احتياطي. سيؤدي هذا إلى استبدال جميع البيانات الحالية. إذا كان الملف مشفراً، سيتم سؤالك عن كلمة المرور.
                    </p>
                    <button onClick={handleImportClick} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition-colors">
                        استيراد البيانات
                    </button>
                    <input type="file" accept=".json" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                </div>
                
                <div className="border-t-2 border-cyan-700/50 pt-6"></div>

                <div>
                    <h2 className="text-xl font-semibold mb-2">النسخ الاحتياطي التلقائي</h2>
                    <p className="text-slate-400 mb-4 text-sm bg-slate-700/50 p-3 rounded-md">
                        ملاحظة: لأسباب أمنية، لا يمكن للتطبيق إرسال بريد إلكتروني مباشرة. بدلاً من ذلك, عند تفعيل هذه الميزة، سيقوم التطبيق بحفظ نسخة احتياطية إضافية في متصفحك كل 6 ساعات كنقطة استعادة آمنة.
                    </p>
                    <div className="space-y-4 mt-6">
                         <div className="flex items-center">
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" checked={autoBackupConfig.isEnabled} onChange={handleToggleAutoBackup} className="sr-only peer" />
                                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-cyan-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
                                <span className="mr-3 text-sm font-medium text-slate-300">تفعيل النسخ الاحتياطي التلقائي (كل 6 ساعات)</span>
                            </label>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 items-center">
                            <input 
                                type="email" 
                                placeholder="البريد الإلكتروني (للتذكير)" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="flex-grow w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" 
                            />
                            <button onClick={handleSaveConfig} className="w-full sm:w-auto bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-md transition-colors">حفظ الإعدادات</button>
                        </div>
                        <div className="bg-slate-900/50 p-4 rounded-lg text-sm space-y-2">
                             <p><strong>الحالة:</strong> {autoBackupConfig.isEnabled ? <span className="text-green-400">مفعل</span> : <span className="text-red-400">معطل</span>}</p>
                             <p><strong>آخر نسخة احتياطية:</strong> {autoBackupConfig.lastBackupTimestamp ? new Date(autoBackupConfig.lastBackupTimestamp).toLocaleString('ar-EG') : 'لم تتم بعد'}</p>
                             <p><strong>النسخة القادمة مجدولة في:</strong> {getNextBackupTime() || 'N/A'}</p>
                        </div>
                        <button onClick={handleRestoreAutoBackup} disabled={!autoBackup} className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded-md transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed">
                            استعادة من آخر نسخة تلقائية
                        </button>
                    </div>
                </div>
            </div>

            <Modal isOpen={decryptionModalState.isOpen} onClose={() => setDecryptionModalState({ isOpen: false, fileContent: null })} title="مطلوب فك تشفير الملف">
                <form onSubmit={handleDecryptAndImport} className="space-y-4">
                    <p className="text-slate-300">هذا الملف محمي بكلمة مرور. يرجى إدخالها لفك التشفير والاستيراد.</p>
                    <input
                        ref={decryptionPasswordRef}
                        type="password"
                        placeholder="كلمة مرور فك التشفير"
                        required
                        autoFocus
                        className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                    />
                    <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors">
                        فك التشفير والاستيراد
                    </button>
                </form>
            </Modal>
        </div>
    );
};

const LowStockPage: React.FC<Pick<AppState, 'products' | 'setProducts' | 'setToastMessage'>> = ({ products, setProducts, setToastMessage }) => {
    const [cartonsToOrder, setCartonsToOrder] = useState<{ [productId: string]: number | '' }>(() => {
        const stored = localStorage.getItem('lowStockCartonsToOrder');
        return stored ? JSON.parse(stored) : {};
    });
    const [selectedProductIds, setSelectedProductIds] = useState<Set<string>>(() => {
        const stored = localStorage.getItem('lowStockSelectedProductIds');
        return stored ? new Set(JSON.parse(stored)) : new Set();
    });

    useEffect(() => {
        localStorage.setItem('lowStockSelectedProductIds', JSON.stringify(Array.from(selectedProductIds)));
    }, [selectedProductIds]);

    // Effect to persist cartonsToOrder to localStorage
    useEffect(() => {
        localStorage.setItem('lowStockCartonsToOrder', JSON.stringify(cartonsToOrder));
    }, [cartonsToOrder]);

    const handleRowClick = (productId: string) => {
        setSelectedProductIds(prev => {
            const newSet = new Set(prev);
            if (newSet.has(productId)) {
                newSet.delete(productId);
            } else {
                newSet.add(productId);
            }
            return newSet;
        });
    };

    const lowStockProducts = useMemo(() => {
        const filtered = products
            .filter(p => 
                (p.trackingMethod ?? 'quantity') === 'quantity' && 
                p.minQuantity !== undefined && 
                p.quantity <= p.minQuantity
            );

        // Separate selected and unselected products
        const selected = filtered.filter(p => selectedProductIds.has(p.id));
        const unselected = filtered.filter(p => !selectedProductIds.has(p.id));

        // Sort unselected products by name, then by needed quantity
        unselected.sort((a, b) => {
            const nameComparison = a.name.localeCompare(b.name, 'ar');
            if (nameComparison !== 0) {
                return nameComparison;
            }
            const aNeeded = a.minQuantity! - a.quantity;
            const bNeeded = b.minQuantity! - b.quantity;
            return bNeeded - aNeeded; // More needed items first
        });

        // Sort selected products by name, then by needed quantity (similar to unselected)
        selected.sort((a, b) => {
            const nameComparison = a.name.localeCompare(b.name, 'ar');
            if (nameComparison !== 0) {
                return nameComparison;
            }
            const aNeeded = a.minQuantity! - a.quantity;
            const bNeeded = b.minQuantity! - b.quantity;
            return bNeeded - aNeeded;
        });

        // Combine selected (at top) and then unselected
        return [...selected, ...unselected];

    }, [products, selectedProductIds]);

    const handleCartonsChange = (productId: string, value: string) => {
        const numValue = value === '' ? '' : parseInt(value, 10);
        if (value === '' || (typeof numValue === 'number' && !isNaN(numValue) && numValue >= 0)) {
            setCartonsToOrder(prev => ({
                ...prev,
                [productId]: numValue
            }));
        }
    };

    const totalRestockCost = useMemo(() => {
        return lowStockProducts.reduce((total, product) => {
            const userSpecifiedCartons = cartonsToOrder[product.id];

            if (userSpecifiedCartons !== undefined && userSpecifiedCartons !== '' && userSpecifiedCartons > 0) {
                // Use user-defined carton count
                const costForProduct = (userSpecifiedCartons as number) * (product.pricePerCarton ?? 0);
                return total + costForProduct;
            } else {
                // Use original logic if user hasn't specified
                const requiredPieces = (product.minQuantity ?? 0) - product.quantity;
                if (requiredPieces <= 0) {
                    return total;
                }

                const piecesInCarton = (product.boxesPerCarton ?? 0) * (product.piecesPerBox ?? 0);
                if (piecesInCarton > 0 && product.pricePerCarton) {
                    const defaultCartonsToOrder = Math.ceil(requiredPieces / piecesInCarton);
                    const costForProduct = defaultCartonsToOrder * product.pricePerCarton;
                    return total + costForProduct;
                }
            }

            return total;
        }, 0);
    }, [lowStockProducts, cartonsToOrder]);

    const totalSelectedRestockCost = useMemo(() => {
        return lowStockProducts.reduce((total, product) => {
            if (!selectedProductIds.has(product.id)) {
                return total;
            }
            const userSpecifiedCartons = cartonsToOrder[product.id];

            if (userSpecifiedCartons !== undefined && userSpecifiedCartons !== '' && userSpecifiedCartons > 0) {
                const costForProduct = (userSpecifiedCartons as number) * (product.pricePerCarton ?? 0);
                return total + costForProduct;
            } else {
                const requiredPieces = (product.minQuantity ?? 0) - product.quantity;
                if (requiredPieces <= 0) {
                    return total;
                }

                const piecesInCarton = (product.boxesPerCarton ?? 0) * (product.piecesPerBox ?? 0);
                if (piecesInCarton > 0 && product.pricePerCarton) {
                    const defaultCartonsToOrder = Math.ceil(requiredPieces / piecesInCarton);
                    const costForProduct = defaultCartonsToOrder * product.pricePerCarton;
                    return total + costForProduct;
                }
            }
            return total;
        }, 0);
    }, [lowStockProducts, cartonsToOrder, selectedProductIds]);

    const hasPendingChanges = useMemo(() => {
        return Object.values(cartonsToOrder).some(val => typeof val === 'number' && val > 0);
    }, [cartonsToOrder]);

    const handleSaveRestock = () => {
        if (!hasPendingChanges) {
            setToastMessage('لا توجد تعديلات لحفظها.');
            return;
        }

        setProducts(prevProducts => {
            const newProducts = [...prevProducts];
            lowStockProducts.forEach(product => {
                const cartonsToAdd = cartonsToOrder[product.id];
                if (typeof cartonsToAdd === 'number' && cartonsToAdd > 0) {
                    const productIndex = newProducts.findIndex(p => p.id === product.id);
                    if (productIndex > -1) {
                        const piecesInCarton = (product.boxesPerCarton ?? 0) * (product.piecesPerBox ?? 0);
                        const quantityToAdd = cartonsToAdd * piecesInCarton;
                        newProducts[productIndex] = {
                            ...newProducts[productIndex],
                            quantity: newProducts[productIndex].quantity + quantityToAdd
                        };
                    }
                }
            });
            return newProducts;
        });
        setCartonsToOrder({}); // Clear inputs after saving
        localStorage.removeItem('lowStockCartonsToOrder'); // Clear persisted data as well
        setSelectedProductIds(new Set()); // Clear selections after saving
        setToastMessage('تم حفظ تحديثات المخزون بنجاح!');
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-cyan-400">كشف النواقص</h1>
            
            {lowStockProducts.length === 0 ? (
                <div className="text-center py-16 bg-slate-800 rounded-lg">
                    <CheckCircleIcon className="h-16 w-16 mx-auto text-green-400 mb-4" />
                    <h2 className="text-2xl font-bold">المخزون بحالة جيدة!</h2>
                    <p className="text-slate-400 mt-2">لا توجد أصناف وصلت للحد الأدنى للطلب حالياً.</p>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
                        <div className="bg-slate-800 rounded-lg shadow-lg p-6">
                            <h2 className="text-lg text-slate-400">عدد الأصناف التي تحتاج لإعادة طلب</h2>
                            <p className="text-3xl font-bold text-amber-400">{lowStockProducts.length} صنف</p>
                        </div>
                        <div className="bg-slate-800 rounded-lg shadow-lg p-6">
                            <h2 className="text-lg text-slate-400">إجمالي تكلفة النواقص (تقريبي)</h2>
                            <p className="text-3xl font-bold text-green-400">{formatCurrency(totalRestockCost)} جنيه</p>
                        </div>
                        <div className="bg-slate-800 rounded-lg shadow-lg p-6">
                            <h2 className="text-lg text-slate-400">عدد الأصناف المحددة</h2>
                            <p className="text-3xl font-bold text-blue-400">{selectedProductIds.size} صنف</p>
                        </div>
                        <div className="bg-slate-800 rounded-lg shadow-lg p-6">
                            <h2 className="text-lg text-slate-400">تكلفة الأصناف المحددة</h2>
                            <p className="text-3xl font-bold text-green-400">{formatCurrency(totalSelectedRestockCost)} جنيه</p>
                        </div>
                    </div>

                    <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden">
                        <table className="w-full text-right">
                            <thead className="bg-slate-700">
                                <tr>
                                    <th className="p-4">المنتج</th>
                                    <th className="p-4">الفئة</th>
                                    <th className="p-4">الكمية الحالية</th>
                                    <th className="p-4">الحد الأدنى</th>
                                    <th className="p-4">الكمية المطلوبة</th>
                                    <th className="p-4">سعر الكرتونة</th>
                                    <th className="p-4">الكراتين المطلوبة</th>
                                    <th className="p-4">التكلفة</th>
                                </tr>
                            </thead>
                            <tbody>
                                {lowStockProducts.map(product => {
                                    const requiredQuantity = product.minQuantity! - product.quantity;
                                    const piecesInCarton = (product.boxesPerCarton ?? 0) * (product.piecesPerBox ?? 0);
                                    const defaultCartons = (piecesInCarton > 0) ? Math.ceil(Math.max(0, requiredQuantity) / piecesInCarton) : 0;
                                    
                                    const userSpecifiedCartons = cartonsToOrder[product.id];
                                    const cartonsForCalc = (userSpecifiedCartons !== undefined && userSpecifiedCartons !== '' && userSpecifiedCartons > 0)
                                        ? userSpecifiedCartons as number
                                        : defaultCartons;
                                    
                                    const cost = (product.pricePerCarton ?? 0) * cartonsForCalc;
                                    
                                    const isSelected = selectedProductIds.has(product.id);

                                    return (
                                        <tr 
                                            key={product.id} 
                                            onClick={() => handleRowClick(product.id)}
                                            className={`border-b border-slate-700 last:border-b-0 hover:bg-slate-700/50 cursor-pointer 
                                                        ${isSelected ? 'bg-green-700/60' : (product.quantity === 0 ? 'bg-red-900/60' : 'bg-red-900/30')}`}
                                        >
                                            <td className="p-4 font-semibold">{product.name}</td>
                                            <td className="p-4 text-slate-400">{product.category}</td>
                                            <td className="p-4 font-bold text-center">{product.quantity}</td>
                                            <td className="p-4 text-center">{product.minQuantity}</td>
                                            <td className="p-4 font-bold text-center text-cyan-300">{requiredQuantity > 0 ? requiredQuantity : 0}</td>
                                            <td className="p-4 text-slate-300 text-center">{product.pricePerCarton ? `${formatCurrency(product.pricePerCarton)}` : '---'}</td>
                                            <td className="p-4 w-32">
                                                <input
                                                    type="number"
                                                    value={cartonsToOrder[product.id] ?? ''}
                                                    onChange={(e) => handleCartonsChange(product.id, e.target.value)}
                                                    placeholder={defaultCartons.toString()}
                                                    className="w-24 p-1 bg-slate-600 border border-slate-500 rounded-md text-center"
                                                    min="0"
                                                    disabled={!product.pricePerCarton}
                                                    onClick={(e) => e.stopPropagation()} // Prevent row click when input is clicked
                                                />
                                            </td>
                                            <td className="p-4 font-bold text-cyan-300 text-center">
                                                {formatCurrency(cost)}
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div className="mt-6 flex justify-end">
                        <button 
                            onClick={handleSaveRestock} 
                            disabled={!hasPendingChanges}
                            className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-6 rounded-md transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed"
                        >
                            حفظ التعديلات
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

const SecurityPage: React.FC<Pick<AppState, 'securityConfig' | 'setSecurityConfig' | 'setToastMessage'>> = ({ securityConfig, setSecurityConfig, setToastMessage }) => {
    const [mode, setMode] = useState<'setup' | 'change' | 'recover'>(securityConfig.passwordHash ? 'change' : 'setup');
    const [error, setError] = useState('');
    const [inventoryError, setInventoryError] = useState('');
    const [isRemoveInventoryPassModalOpen, setRemoveInventoryPassModalOpen] = useState(false);
    const removeInventoryPassRef = useRef<HTMLInputElement>(null);
    const [treasuryError, setTreasuryError] = useState('');
    const [isRemoveTreasuryPassModalOpen, setRemoveTreasuryPassModalOpen] = useState(false);
    const removeTreasuryPassRef = useRef<HTMLInputElement>(null);
    const [dataManagementError, setDataManagementError] = useState('');
    const [isRemoveDataManagementPassModalOpen, setRemoveDataManagementPassModalOpen] = useState(false);
    const removeDataManagementPassRef = useRef<HTMLInputElement>(null);


    const handleSetup = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const password = formData.get('password') as string;
        const confirmPassword = formData.get('confirmPassword') as string;
        const question = formData.get('question') as string;
        const answer = formData.get('answer') as string;

        if (password !== confirmPassword) {
            setError('كلمتا المرور غير متطابقتين.');
            return;
        }
        if (password.length < 4) {
            setError('يجب أن تكون كلمة المرور 4 أحرف على الأقل.');
            return;
        }
        setError('');

        const passwordHash = await hashString(password);
        const securityAnswerHash = await hashString(answer.trim().toLowerCase());
        
        setSecurityConfig(prev => ({ ...prev, passwordHash, securityQuestion: question, securityAnswerHash }));
        setToastMessage('تم تعيين كلمة المرور بنجاح. سيتم قفل التطبيق عند إعادة التحميل.');
        setMode('change');
    };

    const handleChangePassword = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const currentPassword = formData.get('currentPassword') as string;
        const newPassword = formData.get('newPassword') as string;
        const confirmNewPassword = formData.get('confirmNewPassword') as string;

        const currentPasswordHash = await hashString(currentPassword);
        if (currentPasswordHash !== securityConfig.passwordHash) {
            setError('كلمة المرور الحالية غير صحيحة.');
            return;
        }
        if (newPassword !== confirmNewPassword) {
            setError('كلمتا المرور الجديدتان غير متطابقتين.');
            return;
        }
        if (newPassword.length < 4) {
            setError('يجب أن تكون كلمة المرور الجديدة 4 أحرف على الأقل.');
            return;
        }
        setError('');
        
        const newPasswordHash = await hashString(newPassword);
        setSecurityConfig(prev => ({ ...prev, passwordHash: newPasswordHash }));
        setToastMessage('تم تغيير كلمة المرور بنجاح.');
        e.currentTarget.reset();
    };
    
    const handleRecover = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const answer = formData.get('answer') as string;
        const newPassword = formData.get('newPassword') as string;
        const confirmNewPassword = formData.get('confirmNewPassword') as string;

        const answerHash = await hashString(answer.trim().toLowerCase());
        if (answerHash !== securityConfig.securityAnswerHash) {
            setError('إجابة سؤال الأمان غير صحيحة.');
            return;
        }
        if (newPassword !== confirmNewPassword) {
            setError('كلمتا المرور الجديدتان غير متطابقتين.');
            return;
        }
        if (newPassword.length < 4) {
            setError('يجب أن تكون كلمة المرور الجديدة 4 أحرف على الأقل.');
            return;
        }
        setError('');

        const newPasswordHash = await hashString(newPassword);
        setSecurityConfig(prev => ({ ...prev, passwordHash: newPasswordHash }));
        setToastMessage('تم تعيين كلمة مرور جديدة بنجاح.');
        setMode('change');
    };
    
    const handleSetInventoryPassword = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const password = formData.get('newInventoryPassword') as string;
        const confirmPassword = formData.get('confirmNewInventoryPassword') as string;
        
        if (password !== confirmPassword) {
            setInventoryError('كلمتا المرور غير متطابقتين.');
            return;
        }
        if (password.length < 4) {
            setInventoryError('يجب أن تكون كلمة المرور 4 أحرف على الأقل.');
            return;
        }
        setInventoryError('');

        const inventoryPasswordHash = await hashString(password);
        setSecurityConfig(prev => ({ ...prev, inventoryPasswordHash }));
        setToastMessage('تم تعيين كلمة مرور للمخازن بنجاح.');
        e.currentTarget.reset();
    };
    
    const handleChangeInventoryPassword = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const currentPassword = formData.get('currentInventoryPassword') as string;
        const newPassword = formData.get('newInventoryPassword') as string;
        const confirmNewPassword = formData.get('confirmNewInventoryPassword') as string;
        
        const currentHash = await hashString(currentPassword);
        if (currentHash !== securityConfig.inventoryPasswordHash) {
            setInventoryError('كلمة مرور المخازن الحالية غير صحيحة.');
            return;
        }
        if (newPassword !== confirmNewPassword) {
            setInventoryError('كلمتا المرور الجديدتان غير متطابقتين.');
            return;
        }
        if (newPassword.length < 4) {
            setInventoryError('يجب أن تكون كلمة المرور الجديدة 4 أحرف على الأقل.');
            return;
        }
        setInventoryError('');

        const newInventoryPasswordHash = await hashString(newPassword);
        setSecurityConfig(prev => ({ ...prev, inventoryPasswordHash: newInventoryPasswordHash }));
        setToastMessage('تم تغيير كلمة مرور المخازن بنجاح.');
        e.currentTarget.reset();
    };

    const handleRemoveInventoryPassword = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const password = removeInventoryPassRef.current?.value;
        if (!password) return;

        const currentHash = await hashString(password);
        if (currentHash === securityConfig.inventoryPasswordHash) {
            setSecurityConfig(prev => ({ ...prev, inventoryPasswordHash: null }));
            setToastMessage('تم إزالة كلمة مرور المخازن بنجاح.');
            setRemoveInventoryPassModalOpen(false);
        } else {
            setToastMessage('كلمة مرور المخازن الحالية غير صحيحة.');
        }
    };
    
    const handleSetTreasuryPassword = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const password = formData.get('newTreasuryPassword') as string;
        const confirmPassword = formData.get('confirmNewTreasuryPassword') as string;
        
        if (password !== confirmPassword) {
            setTreasuryError('كلمتا المرور غير متطابقتين.');
            return;
        }
        if (password.length < 4) {
            setTreasuryError('يجب أن تكون كلمة المرور 4 أحرف على الأقل.');
            return;
        }
        setTreasuryError('');

        const treasuryPasswordHash = await hashString(password);
        setSecurityConfig(prev => ({ ...prev, treasuryPasswordHash }));
        setToastMessage('تم تعيين كلمة مرور للخزنة بنجاح.');
        e.currentTarget.reset();
    };
        const handleChangeTreasuryPassword = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const currentPassword = formData.get('currentTreasuryPassword') as string;
        const newPassword = formData.get('newTreasuryPassword') as string;
        const confirmNewPassword = formData.get('confirmNewTreasuryPassword') as string;
        
        const currentHash = await hashString(currentPassword);
        if (currentHash !== securityConfig.treasuryPasswordHash) {
            setTreasuryError('كلمة مرور الخزنة الحالية غير صحيحة.');
            return;
        }
        if (newPassword !== confirmNewPassword) {
            setTreasuryError('كلمتا المرور الجديدتان غير متطابقتين.');
            return;
        }
        if (newPassword.length < 4) {
            setTreasuryError('يجب أن تكون كلمة المرور الجديدة 4 أحرف على الأقل.');
            return;
        }
        setTreasuryError('');

        const newTreasuryPasswordHash = await hashString(newPassword);
        setSecurityConfig(prev => ({ ...prev, treasuryPasswordHash: newTreasuryPasswordHash }));
        setToastMessage('تم تغيير كلمة مرور الخزنة بنجاح.');
        e.currentTarget.reset();
    };

    const handleRemoveTreasuryPassword = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const password = removeTreasuryPassRef.current?.value;
        if (!password) return;

        const currentHash = await hashString(password);
        if (currentHash === securityConfig.treasuryPasswordHash) {
            setSecurityConfig(prev => ({ ...prev, treasuryPasswordHash: null }));
            setToastMessage('تم إزالة كلمة مرور الخزنة بنجاح.');
            setRemoveTreasuryPassModalOpen(false);
        } else {
            setToastMessage('كلمة مرور الخزنة الحالية غير صحيحة.');
        }
    };
    
    const handleSetDataManagementPassword = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const password = formData.get('newDataManagementPassword') as string;
        const confirmPassword = formData.get('confirmNewDataManagementPassword') as string;
        
        if (password !== confirmPassword) {
            setDataManagementError('كلمتا المرور غير متطابقتين.');
            return;
        }
        if (password.length < 4) {
            setDataManagementError('يجب أن تكون كلمة المرور 4 أحرف على الأقل.');
            return;
        }
        setDataManagementError('');

        const dataManagementPasswordHash = await hashString(password);
        setSecurityConfig(prev => ({ ...prev, dataManagementPasswordHash }));
        setToastMessage('تم تعيين كلمة مرور للملف والنسخ الاحتياطي بنجاح.');
        e.currentTarget.reset();
    };

    const handleChangeDataManagementPassword = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const currentPassword = formData.get('currentDataManagementPassword') as string;
        const newPassword = formData.get('newDataManagementPassword') as string;
        const confirmNewPassword = formData.get('confirmNewDataManagementPassword') as string;
        
        const currentHash = await hashString(currentPassword);
        if (currentHash !== securityConfig.dataManagementPasswordHash) {
            setDataManagementError('كلمة مرور الملف والنسخ الاحتياطي الحالية غير صحيحة.');
            return;
        }
        if (newPassword && newPassword !== confirmNewPassword) {
            setDataManagementError('كلمتا المرور الجديدتان غير متطابقتين.');
            return;
        }
        if (newPassword && newPassword.length < 4) {
            setDataManagementError('يجب أن تكون كلمة المرور الجديدة 4 أحرف على الأقل.');
            return;
        }
        setDataManagementError('');

        if (newPassword) {
            const newDataManagementPasswordHash = await hashString(newPassword);
            setSecurityConfig(prev => ({ ...prev, dataManagementPasswordHash: newDataManagementPasswordHash }));
            setToastMessage('تم تغيير كلمة مرور الملف والنسخ الاحتياطي بنجاح.');
        }
        e.currentTarget.reset();
    };
    
    const handleRemoveDataManagementPassword = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const password = removeDataManagementPassRef.current?.value;
        if (!password) return;

        const currentHash = await hashString(password);
        if (currentHash === securityConfig.dataManagementPasswordHash) {
            setSecurityConfig(prev => ({ ...prev, dataManagementPasswordHash: null }));
            setToastMessage('تم إزالة كلمة مرور الملف والنسخ الاحتياطي بنجاح.');
            setRemoveDataManagementPassModalOpen(false);
        } else {
            setToastMessage('كلمة مرور الملف والنسخ الاحتياطي الحالية غير صحيحة.');
        }
    };


    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-cyan-400">الأمان وكلمات المرور</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Main Password Section */}
                <div className="bg-slate-800 rounded-lg shadow-lg p-6">
                    <h2 className="text-xl font-semibold mb-4 text-cyan-300">كلمة المرور الرئيسية للتطبيق</h2>
                    {mode === 'setup' && (
                         <form onSubmit={handleSetup} className="space-y-4">
                            <p className="text-sm text-slate-400">يبدو أن هذه هي المرة الأولى. قم بتعيين كلمة مرور رئيسية لحماية التطبيق.</p>
                            <input type="password" name="password" placeholder="كلمة المرور الجديدة" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                            <input type="password" name="confirmPassword" placeholder="تأكيد كلمة المرور" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                            <select name="question" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md">
                                <option value="">اختر سؤال الأمان...</option>
                                <option value="mothers_maiden_name">ما هو اسم والدة الأم؟</option>
                                <option value="first_pet_name">ما هو اسم أول حيوان أليف لك؟</option>
                                <option value="childhood_nickname">ما هو لقبك في الطفولة؟</option>
                            </select>
                            <input type="text" name="answer" placeholder="إجابة سؤال الأمان" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                            {error && <p className="text-red-400 text-sm">{error}</p>}
                            <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md">تعيين كلمة المرور</button>
                        </form>
                    )}
                     {mode === 'change' && (
                         <form onSubmit={handleChangePassword} className="space-y-4">
                            <p className="text-sm text-slate-400">تغيير كلمة المرور الرئيسية للتطبيق.</p>
                            <input type="password" name="currentPassword" placeholder="كلمة المرور الحالية" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                            <input type="password" name="newPassword" placeholder="كلمة المرور الجديدة" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                            <input type="password" name="confirmNewPassword" placeholder="تأكيد كلمة المرور الجديدة" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                            {error && <p className="text-red-400 text-sm">{error}</p>}
                            <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md">تغيير كلمة المرور</button>
                            <button type="button" onClick={() => setMode('recover')} className="w-full text-cyan-400 hover:underline text-sm">نسيت كلمة المرور؟</button>
                        </form>
                    )}
                     {mode === 'recover' && (
                        <form onSubmit={handleRecover} className="space-y-4">
                            <p className="text-sm text-slate-400">استعادة كلمة المرور باستخدام سؤال الأمان.</p>
                            <p className="font-semibold text-slate-300">{securityConfig.securityQuestion}</p>
                            <input type="text" name="answer" placeholder="إجابتك" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                            <input type="password" name="newPassword" placeholder="كلمة المرور الجديدة" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                            <input type="password" name="confirmNewPassword" placeholder="تأكيد كلمة المرور الجديدة" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                            {error && <p className="text-red-400 text-sm">{error}</p>}
                            <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md">تعيين كلمة مرور جديدة</button>
                            <button type="button" onClick={() => setMode('change')} className="w-full text-cyan-400 hover:underline text-sm">العودة لتسجيل الدخول</button>
                        </form>
                    )}
                </div>

                <div className="space-y-8">
                    <div className="bg-slate-800 rounded-lg shadow-lg p-6">
                        <h2 className="text-xl font-semibold mb-4 text-cyan-300">كلمة مرور المخازن</h2>
                        {!securityConfig.inventoryPasswordHash ? (
                            <form onSubmit={handleSetInventoryPassword} className="space-y-4">
                                <p className="text-sm text-slate-400">قم بتعيين كلمة مرور مستقلة لقسم المخازن لزيادة الأمان.</p>
                                <input type="password" name="newInventoryPassword" placeholder="كلمة مرور المخازن الجديدة" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                                <input type="password" name="confirmNewInventoryPassword" placeholder="تأكيد كلمة المرور" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                                {inventoryError && <p className="text-red-400 text-sm">{inventoryError}</p>}
                                <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-md">تعيين</button>
                            </form>
                        ) : (
                             <form onSubmit={handleChangeInventoryPassword} className="space-y-4">
                                <p className="text-sm text-slate-400">تغيير أو إزالة كلمة مرور قسم المخازن.</p>
                                <input type="password" name="currentInventoryPassword" placeholder="كلمة المرور الحالية للمخازن" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                                <input type="password" name="newInventoryPassword" placeholder="كلمة المرور الجديدة (اتركه فارغاً للإبقاء عليها)" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                                <input type="password" name="confirmNewInventoryPassword" placeholder="تأكيد كلمة المرور الجديدة" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                                {inventoryError && <p className="text-red-400 text-sm">{inventoryError}</p>}
                                <div className="flex gap-4">
                                    <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-md">تغيير</button>
                                    <button type="button" onClick={() => setRemoveInventoryPassModalOpen(true)} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md">إزالة</button>
                                </div>
                            </form>
                        )}
                    </div>
                     <div className="bg-slate-800 rounded-lg shadow-lg p-6">
                        <h2 className="text-xl font-semibold mb-4 text-cyan-300">كلمة مرور الخزنة</h2>
                         {!securityConfig.treasuryPasswordHash ? (
                            <form onSubmit={handleSetTreasuryPassword} className="space-y-4">
                                <p className="text-sm text-slate-400">قم بتعيين كلمة مرور مستقلة لقسم الخزنة.</p>
                                <input type="password" name="newTreasuryPassword" placeholder="كلمة مرور الخزنة الجديدة" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                                <input type="password" name="confirmNewTreasuryPassword" placeholder="تأكيد كلمة المرور" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                                {treasuryError && <p className="text-red-400 text-sm">{treasuryError}</p>}
                                <button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded-md">تعيين</button>
                            </form>
                        ) : (
                             <form onSubmit={handleChangeTreasuryPassword} className="space-y-4">
                                <p className="text-sm text-slate-400">تغيير أو إزالة كلمة مرور قسم الخزنة.</p>
                                <input type="password" name="currentTreasuryPassword" placeholder="كلمة المرور الحالية للخزنة" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                                <input type="password" name="newTreasuryPassword" placeholder="كلمة المرور الجديدة (اتركه فارغاً للإبقاء عليها)" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                                <input type="password" name="confirmNewTreasuryPassword" placeholder="تأكيد كلمة المرور الجديدة" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                                {treasuryError && <p className="text-red-400 text-sm">{treasuryError}</p>}
                                <div className="flex gap-4">
                                    <button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded-md">تغيير</button>
                                    <button type="button" onClick={() => setRemoveTreasuryPassModalOpen(true)} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md">إزالة</button>
                                </div>
                            </form>
                        )}
                    </div>
                     <div className="bg-slate-800 rounded-lg shadow-lg p-6">
                        <h2 className="text-xl font-semibold mb-4 text-cyan-300">كلمة مرور الملف والنسخ الاحتياطي</h2>
                        {!securityConfig.dataManagementPasswordHash ? (
                            <form onSubmit={handleSetDataManagementPassword} className="space-y-4">
                                <p className="text-sm text-slate-400">قم بتعيين كلمة مرور مستقلة لقسم الملف والنسخ الاحتياطي.</p>
                                <input type="password" name="newDataManagementPassword" placeholder="كلمة مرور الملف الجديدة" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                                <input type="password" name="confirmNewDataManagementPassword" placeholder="تأكيد كلمة المرور" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                                {dataManagementError && <p className="text-red-400 text-sm">{dataManagementError}</p>}
                                <button type="submit" className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-2 px-4 rounded-md">تعيين</button>
                            </form>
                        ) : (
                            <form onSubmit={handleChangeDataManagementPassword} className="space-y-4">
                                <p className="text-sm text-slate-400">تغيير أو إزالة كلمة مرور قسم الملف والنسخ الاحتياطي.</p>
                                <input type="password" name="currentDataManagementPassword" placeholder="كلمة المرور الحالية للملف" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                                <input type="password" name="newDataManagementPassword" placeholder="كلمة المرور الجديدة (اتركه فارغاً للإبقاء عليها)" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                                <input type="password" name="confirmNewDataManagementPassword" placeholder="تأكيد كلمة المرور الجديدة" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                                {dataManagementError && <p className="text-red-400 text-sm">{dataManagementError}</p>}
                                <div className="flex gap-4">
                                    <button type="submit" className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-2 px-4 rounded-md">تغيير</button>
                                    <button type="button" onClick={() => setRemoveDataManagementPassModalOpen(true)} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md">إزالة</button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>

            <Modal isOpen={isRemoveInventoryPassModalOpen} onClose={() => setRemoveInventoryPassModalOpen(false)} title="إزالة كلمة مرور المخازن">
                <form onSubmit={handleRemoveInventoryPassword} className="space-y-4">
                    <p>للتأكيد, يرجى إدخال كلمة مرور المخازن الحالية.</p>
                    <input ref={removeInventoryPassRef} type="password" placeholder="كلمة مرور المخازن الحالية" required autoFocus className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                    <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md">تأكيد الإزالة</button>
                </form>
            </Modal>
            <Modal isOpen={isRemoveTreasuryPassModalOpen} onClose={() => setRemoveTreasuryPassModalOpen(false)} title="إزالة كلمة مرور الخزنة">
                <form onSubmit={handleRemoveTreasuryPassword} className="space-y-4">
                    <p>للتأكيد, يرجى إدخال كلمة مرور الخزنة الحالية.</p>
                    <input ref={removeTreasuryPassRef} type="password" placeholder="كلمة مرور الخزنة الحالية" required autoFocus className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                    <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md">تأكيد الإزالة</button>
                </form>
            </Modal>
            <Modal isOpen={isRemoveDataManagementPassModalOpen} onClose={() => setRemoveDataManagementPassModalOpen(false)} title="إزالة كلمة مرور الملف والنسخ الاحتياطي">
                <form onSubmit={handleRemoveDataManagementPassword} className="space-y-4">
                    <p>للتأكيد, يرجى إدخال كلمة مرور الملف والنسخ الاحتياطي الحالية.</p>
                    <input ref={removeDataManagementPassRef} type="password" placeholder="كلمة مرور الملف الحالية" required autoFocus className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                    <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md">تأكيد الإزالة</button>
                </form>
            </Modal>
        </div>
    );
};

// --- Main App Component ---
const Toast: React.FC<{ message: string; onDismiss: () => void }> = ({ message, onDismiss }) => {
    useEffect(() => {
        const timer = setTimeout(onDismiss, 3000);
        return () => clearTimeout(timer);
    }, [onDismiss]);

    return (
        <div className="fixed top-5 right-5 bg-cyan-500 text-white py-3 px-6 rounded-lg shadow-lg z-50 animate-fade-in-down">
            {message}
            <style>{`
                @keyframes fade-in-down {
                    from { opacity: 0; transform: translateY(-20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-down {
                    animation: fade-in-down 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

const Nav: React.FC<{ lowStockCount: number }> = ({ lowStockCount }) => {
    const location = useLocation();
    const navItems = [
        { path: '/', label: 'المبيعات', icon: <SaleIcon /> },
        { path: '/inventory', label: 'المخازن', icon: <InventoryIcon /> },
        { path: '/low-stock', label: 'كشف النواقص', icon: <LowStockIcon />, badge: lowStockCount },
        { path: '/data', label: 'الملف والنسخ الاحتياطي', icon: <DataIcon /> },
        { path: '/security', label: 'الأمان', icon: <LockClosedIcon />},
    ];

    return (
        <nav className="w-64 bg-slate-800 p-4 flex flex-col flex-shrink-0">
            <h1 className="text-2xl font-bold text-cyan-400 mb-8 text-center">إدارة المبيعات</h1>
            <ul className="space-y-2">
                {navItems.map(item => {
                    const isActive = location.pathname === item.path;
                    return (
                        <li key={item.path}>
                            <Link to={item.path} className={`flex items-center p-3 rounded-md transition-colors text-lg ${isActive ? 'bg-cyan-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>
                                {item.icon}
                                <span className="mr-3">{item.label}</span>
                                {item.badge !== undefined && item.badge > 0 && (
                                    <span className="mr-auto bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                                        {item.badge}
                                    </span>
                                )}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
};

const LoginScreen: React.FC<{
    onSuccess: () => void;
    securityConfig: SecurityConfig;
    isSubLogin?: boolean;
    subLoginTitle?: string;
    subLoginHash?: string | null;
    onBack?: () => void;
}> = ({ onSuccess, securityConfig, isSubLogin = false, subLoginTitle, subLoginHash, onBack }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const passwordRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        passwordRef.current?.focus();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const targetHash = isSubLogin ? subLoginHash : securityConfig.passwordHash;
        if (!targetHash) {
            setError("لم يتم تعيين كلمة مرور.");
            return;
        }

        const enteredPasswordHash = await hashString(password);
        if (enteredPasswordHash === targetHash) {
            onSuccess();
        } else {
            setError("كلمة المرور غير صحيحة.");
            passwordRef.current?.select();
        }
    };
    
    const title = isSubLogin ? subLoginTitle : "البرنامج مقفل";

    return (
        <div className="fixed inset-0 bg-slate-900 flex justify-center items-center z-50">
            <div className="bg-slate-800 p-8 rounded-lg shadow-2xl w-full max-w-sm text-center">
                <LockClosedIcon />
                <h1 className="text-2xl font-bold text-cyan-400 mb-4 mt-2">{title}</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        ref={passwordRef}
                        type="password"
                        placeholder="أدخل كلمة المرور"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-3 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none text-center"
                    />
                    {error && <p className="text-red-400 text-sm">{error}</p>}
                    <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors">
                        دخول
                    </button>
                    {onBack && (
                        <button type="button" onClick={onBack} className="w-full bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-md transition-colors">
                            رجوع
                        </button>
                    )}
                </form>
            </div>
        </div>
    );
};

// Fix: Changed App to a default export
export default function App() {
    const [products, setProducts] = useState<Product[]>(() => loadFromLocalStorage('products', initialProducts));
    const [expenses, setExpenses] = useState<Expense[]>(() => loadFromLocalStorage('expenses', initialExpenses));
    const [invoices, setInvoices] = useState<Invoice[]>(() => loadFromLocalStorage('invoices', initialInvoices));
    const [debtLog, setDebtLog] = useState<DebtLogEntry[]>(() => loadFromLocalStorage('debtLog', initialDebtLog));
    const [manualTransactions, setManualTransactions] = useState<ManualTransaction[]>(() => loadFromLocalStorage('manualTransactions', initialManualTransactions));
    const [autoBackupConfig, setAutoBackupConfig] = useState<AutoBackupConfig>(() => loadFromLocalStorage('autoBackupConfig', { isEnabled: false, email: '', lastBackupTimestamp: null }));
    const [securityConfig, setSecurityConfig] = useState<SecurityConfig>(() => loadFromLocalStorage('securityConfig', { passwordHash: null, securityQuestion: null, securityAnswerHash: null, inventoryPasswordHash: null, treasuryPasswordHash: null, dataManagementPasswordHash: null }));
    const [toastMessage, setToastMessageState] = useState('');
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    
    const [pageLocks, setPageLocks] = useState({
        inventory: false,
        treasury: false, // Treasury is removed, but for minimal changes, keep this lock state if it doesn't cause errors.
        dataManagement: false,
    });

    const setToastMessage = (message: string) => {
        setToastMessageState(message);
    };

    const addDebtLogEntry = (entry: Omit<DebtLogEntry, 'id' | 'timestamp'>) => {
        const newEntry: DebtLogEntry = {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            ...entry,
        };
        setDebtLog(prev => [newEntry, ...prev]);
    };
    
    useEffect(() => {
        window.localStorage.setItem('products', JSON.stringify(products));
    }, [products]);
    useEffect(() => {
        window.localStorage.setItem('expenses', JSON.stringify(expenses));
    }, [expenses]);
    useEffect(() => {
        window.localStorage.setItem('invoices', JSON.stringify(invoices));
    }, [invoices]);
    useEffect(() => {
        window.localStorage.setItem('debtLog', JSON.stringify(debtLog));
    }, [debtLog]);
    useEffect(() => {
        window.localStorage.setItem('manualTransactions', JSON.stringify(manualTransactions));
    }, [manualTransactions]);
    useEffect(() => {
        window.localStorage.setItem('autoBackupConfig', JSON.stringify(autoBackupConfig));
    }, [autoBackupConfig]);
    useEffect(() => {
        window.localStorage.setItem('securityConfig', JSON.stringify(securityConfig));
    }, [securityConfig]);

    useEffect(() => {
        if (!securityConfig.passwordHash) {
            setIsLoggedIn(true);
        }
    }, [securityConfig.passwordHash]);
    
    // Auto Backup Effect
    useEffect(() => {
        if (!autoBackupConfig.isEnabled) return;
    
        const interval = setInterval(() => {
            const now = new Date();
            const lastBackup = autoBackupConfig.lastBackupTimestamp ? new Date(autoBackupConfig.lastBackupTimestamp) : null;
            const sixHours = 6 * 60 * 60 * 1000;
    
            if (!lastBackup || (now.getTime() - lastBackup.getTime() > sixHours)) {
                console.log("Performing auto backup...");
                const data = { products, expenses, invoices, debtLog, manualTransactions, autoBackupConfig, securityConfig };
                const backupData = { data, timestamp: now.toISOString() };
                localStorage.setItem('autoBackupData', JSON.stringify(backupData));
                setAutoBackupConfig(prev => ({ ...prev, lastBackupTimestamp: now.toISOString() }));
                setToastMessage("تم إنشاء نسخة احتياطية تلقائية بنجاح.");
            }
        }, 60 * 1000); // Check every minute
    
        return () => clearInterval(interval);
    }, [autoBackupConfig, products, expenses, invoices, debtLog, manualTransactions, securityConfig]);

    const appState: AppState = {
        products, setProducts,
        expenses, setExpenses,
        invoices, setInvoices,
        debtLog, setDebtLog,
        manualTransactions, setManualTransactions,
        autoBackupConfig, setAutoBackupConfig,
        securityConfig, setSecurityConfig,
        cart, setCart,
        setToastMessage,
        addDebtLogEntry
    };
    
    const lowStockCount = useMemo(() => 
        products.filter(p => 
            (p.trackingMethod ?? 'quantity') === 'quantity' && 
            p.minQuantity !== undefined && 
            p.quantity <= p.minQuantity
        ).length, 
    [products]);

    const ProtectedRoute: React.FC<{
        pageKey: keyof typeof pageLocks;
        passwordHash: string | null;
        title: string;
        children: React.ReactElement;
    }> = ({ pageKey, passwordHash, title, children }) => {
        const navigate = useNavigate();
        if (passwordHash && !pageLocks[pageKey]) {
            return (
                <LoginScreen
                    onSuccess={() => setPageLocks(prev => ({ ...prev, [pageKey]: true }))}
                    securityConfig={securityConfig}
                    isSubLogin
                    subLoginTitle={title}
                    subLoginHash={passwordHash}
                    onBack={() => navigate('/')}
                />
            );
        }
        return children;
    };


    if (!isLoggedIn) {
        return <LoginScreen onSuccess={() => setIsLoggedIn(true)} securityConfig={securityConfig} />;
    }

    return (
        <HashRouter>
            <div dir="rtl" className="bg-slate-900 text-white min-h-screen flex">
                <Nav lowStockCount={lowStockCount} />
                <main className="flex-grow p-6 overflow-auto">
                    <Routes>
                        <Route path="/" element={<SalesPage {...appState} />} />
                        <Route path="/inventory" element={
                            <ProtectedRoute pageKey="inventory" passwordHash={securityConfig.inventoryPasswordHash} title="مطلوب كلمة مرور للمخازن">
                                <InventoryPage {...appState} />
                            </ProtectedRoute>
                        } />
                        <Route path="/low-stock" element={<LowStockPage products={products} setProducts={setProducts} setToastMessage={setToastMessage} />} />
                        <Route path="/data" element={
                            <ProtectedRoute pageKey="dataManagement" passwordHash={securityConfig.dataManagementPasswordHash} title="مطلوب كلمة مرور للملفات">
                                <DataManagementPage {...appState} />
                            </ProtectedRoute>
                        } />
                        <Route path="/security" element={<SecurityPage {...appState} />} />
                    </Routes>
                </main>
            </div>
            {toastMessage && <Toast message={toastMessage} onDismiss={() => setToastMessageState('')} />}
        </HashRouter>
    );
}