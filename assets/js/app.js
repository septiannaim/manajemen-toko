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
window.toggleSidebar = () => app.toggleSidebar();
