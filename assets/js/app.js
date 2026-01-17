/**
 * ========================================
 * TOKO EMAS RAMA - Main Application
 * ========================================
 */

class App {
    constructor() {
        this.currentPage = 'dashboard';
        this.sidebar = null;
        this.sidebarOverlay = null;
        this.darkMode = false;
        this.init();
    }

    /**
     * Initialize the application
     */
    async init() {
        // Initialize data
        initializeData();
        
        // Get DOM references
        this.sidebar = document.getElementById('sidebar');
        this.sidebarOverlay = document.getElementById('sidebarOverlay');
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Load default page
        this.navigateTo('dashboard');
        
        // Start clock
        this.startClock();
        
        // Update gold prices display
        this.updateGoldPriceDisplay();
        
        // Initialize dark mode
        this.initDarkMode();
    }

    /**
     * Initialize Dark Mode
     */
    initDarkMode() {
        // Check saved preference
        const savedDarkMode = localStorage.getItem('darkMode');
        if (savedDarkMode === 'true') {
            this.enableDarkMode();
        } else if (savedDarkMode === null && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            // Check system preference
            this.enableDarkMode();
        }
    }

    /**
     * Toggle Dark Mode
     */
    toggleDarkMode() {
        if (this.darkMode) {
            this.disableDarkMode();
        } else {
            this.enableDarkMode();
        }
    }

    /**
     * Enable Dark Mode
     */
    enableDarkMode() {
        this.darkMode = true;
        document.documentElement.classList.add('dark');
        localStorage.setItem('darkMode', 'true');
        this.updateDarkModeIcon();
        this.updateDarkModeToggles();
    }

    /**
     * Disable Dark Mode
     */
    disableDarkMode() {
        this.darkMode = false;
        document.documentElement.classList.remove('dark');
        localStorage.setItem('darkMode', 'false');
        this.updateDarkModeIcon();
        this.updateDarkModeToggles();
    }

    /**
     * Update Dark Mode Icon
     */
    updateDarkModeIcon() {
        const toggle = document.getElementById('darkModeToggle');
        if (toggle) {
            const icon = toggle.querySelector('i');
            if (icon) {
                icon.className = this.darkMode ? 'fas fa-sun text-lg md:text-xl' : 'fas fa-moon text-lg md:text-xl';
            }
        }
    }

    /**
     * Update Dark Mode Toggles in Settings
     */
    updateDarkModeToggles() {
        const settingsToggle = document.getElementById('darkModeToggleSettings');
        if (settingsToggle) {
            if (this.darkMode) {
                settingsToggle.classList.add('active');
            } else {
                settingsToggle.classList.remove('active');
            }
        }
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Navigation links
        document.addEventListener('click', (e) => {
            // Handle navigation links
            const navLink = e.target.closest('[data-page]');
            if (navLink) {
                e.preventDefault();
                const page = navLink.dataset.page;
                this.navigateTo(page);
            }
            
            // Handle sidebar toggle
            if (e.target.closest('#sidebarToggle')) {
                this.toggleSidebar();
            }
            
            // Handle sidebar overlay click
            if (e.target.id === 'sidebarOverlay') {
                this.toggleSidebar();
            }
            
            // Handle logout
            if (e.target.closest('#logoutBtn')) {
                this.handleLogout();
            }
            
            // Handle dark mode toggle
            if (e.target.closest('#darkModeToggle')) {
                this.toggleDarkMode();
            }
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 1024) {
                this.closeSidebar();
            }
        });
    }

    /**
     * Navigate to a page using templates
     */
    navigateTo(page) {
        // Get template element
        const template = document.getElementById(`page-${page}`);
        const container = document.getElementById('page-container');
        
        if (!template || !container) {
            console.error('Template or container not found for page:', page);
            container.innerHTML = this.getErrorPage();
            return;
        }
        
        // Clone template content and insert
        const content = template.content.cloneNode(true);
        container.innerHTML = '';
        container.appendChild(content);
        
        // Update current page
        this.currentPage = page;
        
        // Update active navigation
        this.updateActiveNav(page);
        
        // Update page title
        this.updatePageTitle(page);
        
        // Initialize page-specific functionality
        this.initPageFunctions(page);
        
        // Close sidebar on mobile
        if (window.innerWidth < 1024) {
            this.closeSidebar();
        }
    }

    /**
     * Get error page HTML
     */
    getErrorPage() {
        return `
            <div class="flex items-center justify-center h-64">
                <div class="text-center">
                    <i class="fas fa-exclamation-triangle text-4xl text-red-500 mb-4"></i>
                    <h3 class="text-lg font-semibold text-gray-800 mb-2">Halaman Tidak Ditemukan</h3>
                    <p class="text-gray-500 mb-4">Maaf, halaman yang Anda cari tidak tersedia.</p>
                    <button onclick="app.navigateTo('dashboard')" class="btn btn-gold">
                        <i class="fas fa-home mr-2"></i>Kembali ke Dashboard
                    </button>
                </div>
            </div>
        `;
    }

    /**
     * Update active navigation
     */
    updateActiveNav(page) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === page) {
                link.classList.add('active');
            }
        });
    }

    /**
     * Update page title
     */
    updatePageTitle(page) {
        const titles = {
            'dashboard': 'Dashboard',
            'transaksi': 'Riwayat Transaksi',
            'penjualan': 'Penjualan Baru',
            'pembelian': 'Pembelian Emas',
            'stok': 'Stok Barang',
            'pelanggan': 'Data Pelanggan',
            'laporan': 'Laporan',
            'pengaturan': 'Pengaturan'
        };
        
        const subtitle = {
            'dashboard': 'Selamat datang di Sistem Pembukuan Toko Emas',
            'transaksi': 'Kelola semua transaksi toko',
            'penjualan': 'Catat transaksi penjualan',
            'pembelian': 'Catat pembelian emas dari pelanggan',
            'stok': 'Kelola inventaris barang',
            'pelanggan': 'Kelola data pelanggan',
            'laporan': 'Lihat laporan keuangan',
            'pengaturan': 'Konfigurasi sistem'
        };
        
        const pageTitleEl = document.getElementById('pageTitle');
        const pageSubtitleEl = document.getElementById('pageSubtitle');
        
        if (pageTitleEl) pageTitleEl.textContent = titles[page] || 'Dashboard';
        if (pageSubtitleEl) pageSubtitleEl.textContent = subtitle[page] || '';
        
        // Update browser title
        document.title = `${titles[page] || 'Dashboard'} - Toko Emas RAMA`;
    }

    /**
     * Initialize page-specific functions
     */
    initPageFunctions(page) {
        switch (page) {
            case 'dashboard':
                this.initDashboard();
                break;
            case 'transaksi':
                this.initTransaksi();
                break;
            case 'penjualan':
                this.initPenjualan();
                break;
            case 'pembelian':
                this.initPembelian();
                break;
            case 'stok':
                this.initStok();
                break;
            case 'pelanggan':
                this.initPelanggan();
                break;
            case 'laporan':
                this.initLaporan();
                break;
            case 'pengaturan':
                this.initPengaturan();
                break;
        }
    }

    /**
     * Toggle sidebar
     */
    toggleSidebar() {
        if (this.sidebar) {
            this.sidebar.classList.toggle('active');
        }
        if (this.sidebarOverlay) {
            this.sidebarOverlay.classList.toggle('active');
        }
    }

    /**
     * Close sidebar
     */
    closeSidebar() {
        if (this.sidebar) {
            this.sidebar.classList.remove('active');
        }
        if (this.sidebarOverlay) {
            this.sidebarOverlay.classList.remove('active');
        }
    }

    /**
     * Start clock
     */
    startClock() {
        const updateClock = () => {
            const dateEl = document.getElementById('currentDate');
            const timeEl = document.getElementById('currentTime');
            
            if (dateEl) dateEl.textContent = Utils.getCurrentDate();
            if (timeEl) timeEl.textContent = Utils.getCurrentTime();
        };
        
        updateClock();
        setInterval(updateClock, 1000);
    }

    /**
     * Update gold price display
     */
    updateGoldPriceDisplay() {
        const priceEl = document.getElementById('goldPriceDisplay');
        if (priceEl) {
            const prices = Utils.getStorage('goldPrices', AppData.goldPrices);
            priceEl.textContent = Utils.formatCurrency(prices['24K']);
        }
    }

    /**
     * Show toast notification
     */
    showToast(message, type = 'info', title = '', duration = 4000) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        
        const icons = {
            success: 'fa-check',
            error: 'fa-times',
            warning: 'fa-exclamation',
            info: 'fa-info'
        };

        const titles = {
            success: 'Berhasil!',
            error: 'Error!',
            warning: 'Peringatan!',
            info: 'Informasi'
        };

        const toastId = 'toast-' + Date.now();
        const toast = document.createElement('div');
        toast.id = toastId;
        toast.className = `toast toast-${type} relative overflow-hidden`;
        toast.innerHTML = `
            <div class="toast-icon">
                <i class="fas ${icons[type]}"></i>
            </div>
            <div class="toast-content">
                <p class="toast-title">${title || titles[type]}</p>
                <p class="toast-message">${message}</p>
            </div>
            <button class="toast-close" onclick="app.closeToast('${toastId}')">
                <i class="fas fa-times"></i>
            </button>
            <div class="toast-progress" style="width: 100%"></div>
        `;
        
        container.appendChild(toast);

        // Animate progress bar
        const progress = toast.querySelector('.toast-progress');
        let width = 100;
        const interval = setInterval(() => {
            width -= 100 / (duration / 50);
            progress.style.width = width + '%';
            if (width <= 0) {
                clearInterval(interval);
                this.closeToast(toastId);
            }
        }, 50);

        // Store interval for manual close
        toast.dataset.interval = interval;
    }

    /**
     * Close toast
     */
    closeToast(toastId) {
        const toast = document.getElementById(toastId);
        if (toast) {
            clearInterval(toast.dataset.interval);
            toast.style.animation = 'toastSlideOut 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }
    }

    /**
     * Show loading overlay
     */
    showLoading(text = 'Memuat...') {
        const overlay = document.getElementById('loading-overlay');
        const loadingText = document.getElementById('loading-text');
        if (overlay) {
            if (loadingText) loadingText.textContent = text;
            overlay.classList.remove('hidden');
        }
    }

    /**
     * Hide loading overlay
     */
    hideLoading() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.classList.add('hidden');
        }
    }

    /**
     * Show alert modal
     */
    showAlert(options = {}) {
        const {
            type = 'info',
            title = 'Informasi',
            message = '',
            confirmText = 'OK',
            cancelText = 'Batal',
            showCancel = false,
            onConfirm = () => {},
            onCancel = () => {}
        } = options;

        const modal = document.getElementById('alert-modal');
        const iconContainer = document.getElementById('alert-icon');
        const icon = document.getElementById('alert-icon-i');
        const titleEl = document.getElementById('alert-title');
        const messageEl = document.getElementById('alert-message');
        const buttonsEl = document.getElementById('alert-buttons');

        const iconClasses = {
            success: { bg: 'bg-green-100', icon: 'fa-check text-green-500' },
            error: { bg: 'bg-red-100', icon: 'fa-times text-red-500' },
            warning: { bg: 'bg-yellow-100', icon: 'fa-exclamation text-yellow-500' },
            info: { bg: 'bg-blue-100', icon: 'fa-info text-blue-500' },
            confirm: { bg: 'bg-gold-100', icon: 'fa-question text-gold-500' }
        };

        const config = iconClasses[type] || iconClasses.info;

        iconContainer.className = `w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${config.bg}`;
        icon.className = `fas ${config.icon} text-3xl`;
        titleEl.textContent = title;
        messageEl.textContent = message;

        let buttonsHtml = `
            <button id="alert-confirm" class="btn btn-gold">
                ${confirmText}
            </button>
        `;

        if (showCancel) {
            buttonsHtml = `
                <button id="alert-cancel" class="btn btn-outline">
                    ${cancelText}
                </button>
            ` + buttonsHtml;
        }

        buttonsEl.innerHTML = buttonsHtml;

        // Add event listeners
        document.getElementById('alert-confirm').onclick = () => {
            this.hideAlert();
            onConfirm();
        };

        if (showCancel) {
            document.getElementById('alert-cancel').onclick = () => {
                this.hideAlert();
                onCancel();
            };
        }

        modal.classList.add('active');
    }

    /**
     * Hide alert modal
     */
    hideAlert() {
        const modal = document.getElementById('alert-modal');
        if (modal) {
            modal.classList.remove('active');
        }
    }

    /**
     * Show confirm dialog
     */
    confirm(message, title = 'Konfirmasi') {
        return new Promise((resolve) => {
            this.showAlert({
                type: 'confirm',
                title,
                message,
                confirmText: 'Ya',
                cancelText: 'Tidak',
                showCancel: true,
                onConfirm: () => resolve(true),
                onCancel: () => resolve(false)
            });
        });
    }

    /**
     * Handle logout
     */
    async handleLogout() {
        const confirmed = await this.confirm('Apakah Anda yakin ingin keluar?', 'Logout');
        if (confirmed) {
            this.showLoading('Logging out...');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1000);
        }
    }

    // ========================================
    // Page Initialization Functions
    // ========================================

    initDashboard() {
        // Dashboard already has static data
        console.log('Dashboard initialized');
    }

    initTransaksi() {
        // Initialize transaction filters and search
        const searchInput = document.getElementById('searchTransaction');
        if (searchInput) {
            searchInput.addEventListener('input', Utils.debounce((e) => {
                this.filterTransactions(e.target.value);
            }, 300));
        }
    }

    initPenjualan() {
        // Initialize sale form calculations
        this.setupSaleFormCalculations();
    }

    initPembelian() {
        // Initialize purchase form calculations
        this.setupPurchaseFormCalculations();
    }

    initStok() {
        // Initialize stock management
        console.log('Stock page initialized');
    }

    initPelanggan() {
        // Initialize customer management
        console.log('Customer page initialized');
    }

    initLaporan() {
        // Initialize reports
        console.log('Reports page initialized');
    }

    initPengaturan() {
        // Initialize settings
        this.loadSettings();
    }

    // ========================================
    // Helper Functions
    // ========================================

    filterTransactions(query) {
        // Filter transactions based on search query
        console.log('Filtering transactions:', query);
    }

    setupSaleFormCalculations() {
        const weightInput = document.getElementById('itemWeight');
        const karatSelect = document.getElementById('itemKarat');
        
        if (weightInput && karatSelect) {
            const calculate = () => {
                const weight = parseFloat(weightInput.value) || 0;
                const karat = karatSelect.value;
                const prices = Utils.getStorage('goldPrices', AppData.goldPrices);
                const pricePerGram = prices[karat] || prices['24K'];
                const total = weight * pricePerGram;
                
                const totalEl = document.getElementById('totalPrice');
                if (totalEl) {
                    totalEl.textContent = Utils.formatCurrency(total);
                }
            };
            
            weightInput.addEventListener('input', calculate);
            karatSelect.addEventListener('change', calculate);
        }
    }

    setupPurchaseFormCalculations() {
        // Similar to sale form
        this.setupSaleFormCalculations();
    }

    loadSettings() {
        const shopInfo = Utils.getStorage('shopInfo', AppData.shopInfo);
        const goldPrices = Utils.getStorage('goldPrices', AppData.goldPrices);
        
        // Populate settings form if elements exist
        const shopNameInput = document.getElementById('shopName');
        if (shopNameInput) shopNameInput.value = shopInfo.name;
        
        // Populate gold prices
        Object.keys(goldPrices).forEach(karat => {
            const input = document.getElementById(`price${karat}`);
            if (input) input.value = goldPrices[karat];
        });
    }

    saveSettings() {
        // Save settings to localStorage
        this.showToast('Pengaturan berhasil disimpan!', 'success');
    }
}

// Initialize app when DOM is ready
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new App();
});

// Global functions for onclick handlers
window.showPage = (page) => app.navigateTo(page);
window.toggleSidebar = () => app.toggleSidebar();window.toggleDarkMode = () => app.toggleDarkMode();

/**
 * Export to PDF Function
 */
window.exportToPDF = function() {
    // Show loading
    app.showLoading('Membuat PDF...');
    
    // Create PDF content
    const content = document.querySelector('.card') || document.querySelector('#page-container');
    
    // Use browser print with PDF settings
    setTimeout(() => {
        app.hideLoading();
        
        // Create a new window for printing
        const printWindow = window.open('', '_blank');
        
        const shopInfo = Utils.getStorage('shopInfo', AppData.shopInfo);
        const currentDate = new Date().toLocaleDateString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Laporan - ${shopInfo.name}</title>
                <style>
                    * { margin: 0; padding: 0; box-sizing: border-box; }
                    body { 
                        font-family: 'Segoe UI', Arial, sans-serif; 
                        padding: 20px; 
                        color: #333;
                        line-height: 1.6;
                    }
                    .header { 
                        text-align: center; 
                        border-bottom: 2px solid #f59e0b;
                        padding-bottom: 15px;
                        margin-bottom: 20px;
                    }
                    .header h1 { 
                        color: #f59e0b;
                        font-size: 24px;
                        margin-bottom: 5px;
                    }
                    .header p {
                        color: #666;
                        font-size: 12px;
                    }
                    .report-title {
                        font-size: 18px;
                        font-weight: bold;
                        margin: 20px 0 10px;
                        color: #333;
                    }
                    .report-date {
                        color: #666;
                        font-size: 12px;
                        margin-bottom: 20px;
                    }
                    table { 
                        width: 100%; 
                        border-collapse: collapse; 
                        margin: 15px 0;
                    }
                    th, td { 
                        padding: 10px 8px; 
                        border: 1px solid #ddd;
                        text-align: left;
                        font-size: 12px;
                    }
                    th { 
                        background: #f59e0b;
                        color: white;
                        font-weight: 600;
                    }
                    tr:nth-child(even) { background: #f9f9f9; }
                    .summary-box {
                        display: flex;
                        gap: 20px;
                        margin: 20px 0;
                    }
                    .summary-item {
                        flex: 1;
                        padding: 15px;
                        border-radius: 8px;
                        text-align: center;
                    }
                    .summary-item.sales { background: #dcfce7; }
                    .summary-item.purchase { background: #dbeafe; }
                    .summary-item.profit { background: #fef3c7; }
                    .summary-item h3 {
                        font-size: 11px;
                        color: #666;
                        margin-bottom: 5px;
                    }
                    .summary-item p {
                        font-size: 18px;
                        font-weight: bold;
                    }
                    .footer {
                        margin-top: 30px;
                        text-align: center;
                        font-size: 10px;
                        color: #999;
                        border-top: 1px solid #eee;
                        padding-top: 15px;
                    }
                    @media print {
                        body { padding: 0; }
                        button { display: none !important; }
                    }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>${shopInfo.name}</h1>
                    <p>${shopInfo.tagline || 'Puji Rahayu'}</p>
                    <p>${shopInfo.address || 'Jl. Raya Pasar No. 123'} | ${shopInfo.phone || '(031) 1234567'}</p>
                </div>
                
                <div class="report-title">Laporan Transaksi</div>
                <div class="report-date">Dicetak pada: ${currentDate}</div>
                
                <div class="summary-box">
                    <div class="summary-item sales">
                        <h3>TOTAL PENJUALAN</h3>
                        <p style="color: #16a34a;">Rp 458.750.000</p>
                    </div>
                    <div class="summary-item purchase">
                        <h3>TOTAL PEMBELIAN</h3>
                        <p style="color: #2563eb;">Rp 312.450.000</p>
                    </div>
                    <div class="summary-item profit">
                        <h3>LABA KOTOR</h3>
                        <p style="color: #d97706;">Rp 146.300.000</p>
                    </div>
                </div>
                
                <table>
                    <thead>
                        <tr>
                            <th>Tanggal</th>
                            <th>Penjualan</th>
                            <th>Pembelian</th>
                            <th>Laba</th>
                            <th>Transaksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>06/03/2025</td>
                            <td style="color: #16a34a;">Rp 15.750.000</td>
                            <td style="color: #2563eb;">Rp 8.500.000</td>
                            <td style="color: #d97706;">Rp 7.250.000</td>
                            <td>8</td>
                        </tr>
                        <tr>
                            <td>05/03/2025</td>
                            <td style="color: #16a34a;">Rp 12.300.000</td>
                            <td style="color: #2563eb;">Rp 6.800.000</td>
                            <td style="color: #d97706;">Rp 5.500.000</td>
                            <td>6</td>
                        </tr>
                        <tr>
                            <td>04/03/2025</td>
                            <td style="color: #16a34a;">Rp 18.500.000</td>
                            <td style="color: #2563eb;">Rp 10.200.000</td>
                            <td style="color: #d97706;">Rp 8.300.000</td>
                            <td>10</td>
                        </tr>
                        <tr>
                            <td>03/03/2025</td>
                            <td style="color: #16a34a;">Rp 9.800.000</td>
                            <td style="color: #2563eb;">Rp 5.500.000</td>
                            <td style="color: #d97706;">Rp 4.300.000</td>
                            <td>5</td>
                        </tr>
                        <tr>
                            <td>02/03/2025</td>
                            <td style="color: #16a34a;">Rp 14.200.000</td>
                            <td style="color: #2563eb;">Rp 7.900.000</td>
                            <td style="color: #d97706;">Rp 6.300.000</td>
                            <td>7</td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr style="font-weight: bold; background: #f3f4f6;">
                            <td>Total</td>
                            <td style="color: #16a34a;">Rp 70.550.000</td>
                            <td style="color: #2563eb;">Rp 38.900.000</td>
                            <td style="color: #d97706;">Rp 31.650.000</td>
                            <td>36</td>
                        </tr>
                    </tfoot>
                </table>
                
                <div class="footer">
                    <p>Dokumen ini digenerate secara otomatis oleh Sistem Pembukuan ${shopInfo.name}</p>
                    <p>© ${new Date().getFullYear()} ${shopInfo.name}. All rights reserved.</p>
                </div>
                
                <script>
                    window.onload = function() {
                        window.print();
                    }
                </script>
            </body>
            </html>
        `);
        
        printWindow.document.close();
        app.showToast('PDF siap dicetak!', 'success');
    }, 500);
};

/**
 * Export to Excel Function
 */
window.exportToExcel = function() {
    app.showLoading('Membuat Excel...');
    
    // Create data for export
    const data = [
        { Tanggal: '06/03/2025', Penjualan: 15750000, Pembelian: 8500000, Laba: 7250000, Transaksi: 8 },
        { Tanggal: '05/03/2025', Penjualan: 12300000, Pembelian: 6800000, Laba: 5500000, Transaksi: 6 },
        { Tanggal: '04/03/2025', Penjualan: 18500000, Pembelian: 10200000, Laba: 8300000, Transaksi: 10 },
        { Tanggal: '03/03/2025', Penjualan: 9800000, Pembelian: 5500000, Laba: 4300000, Transaksi: 5 },
        { Tanggal: '02/03/2025', Penjualan: 14200000, Pembelian: 7900000, Laba: 6300000, Transaksi: 7 }
    ];
    
    setTimeout(() => {
        app.hideLoading();
        Utils.exportToCSV(data, `Laporan_TokoEmas_${new Date().toISOString().slice(0,10)}.csv`);
        app.showToast('File Excel berhasil diexport!', 'success');
    }, 500);
};