/**
 * ========================================
 * TOKO EMAS RAMA - Mock Data
 * ========================================
 */

const AppData = {
    // Gold Prices per gram
    goldPrices: {
        '24K': 1150000,
        '22K': 1050000,
        '18K': 860000,
        '16K': 765000,
        '14K': 670000
    },

    // Shop Info
    shopInfo: {
        name: 'TOKO EMAS RAMA',
        tagline: 'Puji Rahayu',
        address: 'Jl. Raya Pasar No. 123',
        city: 'Surabaya',
        phone: '(031) 1234567',
        established: '1979'
    },

    // Sample Transactions
    transactions: [
        {
            id: 'TRX-001',
            date: '2025-03-06',
            customer: 'Baruji',
            type: 'sell',
            items: [{ name: 'Gelang Mainan Siem Verny', karat: '22K', weight: 1.95 }],
            totalWeight: 1.95,
            total: 1375000,
            status: 'completed'
        },
        {
            id: 'TRX-002',
            date: '2025-03-06',
            customer: 'Siti Aminah',
            type: 'buy',
            items: [{ name: 'Kalung Emas 22K', karat: '22K', weight: 3.25 }],
            totalWeight: 3.25,
            total: 2850000,
            status: 'completed'
        },
        {
            id: 'TRX-003',
            date: '2025-03-06',
            customer: 'Ahmad Yani',
            type: 'sell',
            items: [{ name: 'Cincin Kawin', karat: '24K', weight: 4.5 }],
            totalWeight: 4.5,
            total: 5200000,
            status: 'pending'
        },
        {
            id: 'TRX-004',
            date: '2025-03-05',
            customer: 'Dewi Lestari',
            type: 'sell',
            items: [{ name: 'Anting Emas', karat: '18K', weight: 2.1 }],
            totalWeight: 2.1,
            total: 3750000,
            status: 'completed'
        },
        {
            id: 'TRX-005',
            date: '2025-03-05',
            customer: 'Budi Santoso',
            type: 'buy',
            items: [{ name: 'Gelang Rantai', karat: '22K', weight: 5.0 }],
            totalWeight: 5.0,
            total: 4100000,
            status: 'completed'
        }
    ],

    // Sample Inventory
    inventory: [
        { id: 'INV-001', name: 'Cincin Kawin', karat: '22K', weight: 2.5, qty: 2, buyPrice: 950000, sellPrice: 1050000, category: 'cincin' },
        { id: 'INV-002', name: 'Gelang Rantai', karat: '18K', weight: 5.2, qty: 3, buyPrice: 780000, sellPrice: 860000, category: 'gelang' },
        { id: 'INV-003', name: 'Kalung Milo', karat: '24K', weight: 3.8, qty: 5, buyPrice: 1050000, sellPrice: 1150000, category: 'kalung' },
        { id: 'INV-004', name: 'Anting Gantung', karat: '22K', weight: 1.2, qty: 8, buyPrice: 950000, sellPrice: 1050000, category: 'anting' },
        { id: 'INV-005', name: 'Liontin Hati', karat: '18K', weight: 1.5, qty: 6, buyPrice: 780000, sellPrice: 860000, category: 'liontin' },
        { id: 'INV-006', name: 'Cincin Batu', karat: '18K', weight: 3.0, qty: 4, buyPrice: 780000, sellPrice: 860000, category: 'cincin' },
        { id: 'INV-007', name: 'Gelang Keroncong', karat: '24K', weight: 8.5, qty: 2, buyPrice: 1050000, sellPrice: 1150000, category: 'gelang' },
        { id: 'INV-008', name: 'Kalung Belut', karat: '22K', weight: 6.2, qty: 3, buyPrice: 950000, sellPrice: 1050000, category: 'kalung' }
    ],

    // Sample Customers
    customers: [
        { id: 'CUS-001', name: 'Baruji', phone: '08123456789', address: 'Jl. Merdeka No. 1', totalTransactions: 5, totalSpent: 15750000 },
        { id: 'CUS-002', name: 'Siti Aminah', phone: '08234567890', address: 'Jl. Sudirman No. 45', totalTransactions: 3, totalSpent: 8500000 },
        { id: 'CUS-003', name: 'Ahmad Yani', phone: '08345678901', address: 'Jl. Gatot Subroto No. 12', totalTransactions: 7, totalSpent: 25000000 },
        { id: 'CUS-004', name: 'Dewi Lestari', phone: '08456789012', address: 'Jl. Diponegoro No. 78', totalTransactions: 2, totalSpent: 4200000 },
        { id: 'CUS-005', name: 'Budi Santoso', phone: '08567890123', address: 'Jl. Ahmad Yani No. 56', totalTransactions: 4, totalSpent: 12300000 }
    ],

    // Dashboard Stats
    dashboardStats: {
        todaySales: 15750000,
        todayPurchases: 8500000,
        totalTransactions: 24,
        pendingTransactions: 3,
        totalStock: 245.5,
        totalItems: 156
    },

    // Low Stock Items
    lowStockItems: [
        { name: 'Cincin Kawin 22K', qty: 2, status: 'critical' },
        { name: 'Gelang Rantai 18K', qty: 3, status: 'low' },
        { name: 'Kalung Milo 24K', qty: 5, status: 'warning' }
    ]
};

// Initialize data in localStorage if not exists
function initializeData() {
    if (!Utils.getStorage('transactions')) {
        Utils.setStorage('transactions', AppData.transactions);
    }
    if (!Utils.getStorage('inventory')) {
        Utils.setStorage('inventory', AppData.inventory);
    }
    if (!Utils.getStorage('customers')) {
        Utils.setStorage('customers', AppData.customers);
    }
    if (!Utils.getStorage('goldPrices')) {
        Utils.setStorage('goldPrices', AppData.goldPrices);
    }
    if (!Utils.getStorage('shopInfo')) {
        Utils.setStorage('shopInfo', AppData.shopInfo);
    }
}

// Export for use
window.AppData = AppData;
window.initializeData = initializeData;
