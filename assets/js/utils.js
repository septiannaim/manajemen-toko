/**
 * ========================================
 * TOKO EMAS RAMA - Utility Functions
 * ========================================
 */

const Utils = {
    /**
     * Format currency to Indonesian Rupiah
     */
    formatCurrency(amount) {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    },

    /**
     * Format number with thousand separator
     */
    formatNumber(num) {
        return new Intl.NumberFormat('id-ID').format(num);
    },

    /**
     * Format date to Indonesian format
     */
    formatDate(date) {
        return new Intl.DateTimeFormat('id-ID', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        }).format(new Date(date));
    },

    /**
     * Format date with time
     */
    formatDateTime(date) {
        return new Intl.DateTimeFormat('id-ID', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(new Date(date));
    },

    /**
     * Get current date formatted
     */
    getCurrentDate() {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return new Date().toLocaleDateString('id-ID', options);
    },

    /**
     * Get current time formatted
     */
    getCurrentTime() {
        return new Date().toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    },

    /**
     * Generate unique ID
     */
    generateId(prefix = 'ID') {
        const timestamp = Date.now().toString(36);
        const random = Math.random().toString(36).substr(2, 5);
        return `${prefix}-${timestamp}${random}`.toUpperCase();
    },

    /**
     * Generate transaction number
     */
    generateTransactionNumber() {
        const date = new Date();
        const year = date.getFullYear().toString().slice(-2);
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day = date.getDate().toString().padStart(2, '0');
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        return `TRX${year}${month}${day}${random}`;
    },

    /**
     * Calculate gold price based on karat
     */
    calculateGoldPrice(weight, karat, pricePerGram24K) {
        const karatMultiplier = {
            '24K': 1,
            '22K': 22/24,
            '18K': 18/24,
            '16K': 16/24,
            '14K': 14/24,
            '10K': 10/24
        };
        const multiplier = karatMultiplier[karat] || 1;
        return weight * pricePerGram24K * multiplier;
    },

    /**
     * Debounce function
     */
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    /**
     * Deep clone object
     */
    deepClone(obj) {
        return JSON.parse(JSON.stringify(obj));
    },

    /**
     * Check if object is empty
     */
    isEmpty(obj) {
        return Object.keys(obj).length === 0;
    },

    /**
     * Get data from localStorage
     */
    getStorage(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error('Error reading from localStorage:', e);
            return defaultValue;
        }
    },

    /**
     * Save data to localStorage
     */
    setStorage(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Error saving to localStorage:', e);
            return false;
        }
    },

    /**
     * Remove data from localStorage
     */
    removeStorage(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('Error removing from localStorage:', e);
            return false;
        }
    },

    /**
     * Form validation
     */
    validateForm(formData, rules) {
        const errors = {};
        
        for (const [field, fieldRules] of Object.entries(rules)) {
            const value = formData[field];
            
            for (const rule of fieldRules) {
                if (rule === 'required' && (!value || value.toString().trim() === '')) {
                    errors[field] = 'Field ini wajib diisi';
                    break;
                }
                
                if (rule === 'email' && value) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        errors[field] = 'Format email tidak valid';
                        break;
                    }
                }
                
                if (rule === 'phone' && value) {
                    const phoneRegex = /^(\+62|62|0)8[1-9][0-9]{6,10}$/;
                    if (!phoneRegex.test(value.replace(/\s/g, ''))) {
                        errors[field] = 'Format nomor telepon tidak valid';
                        break;
                    }
                }
                
                if (rule.startsWith('min:') && value) {
                    const minLength = parseInt(rule.split(':')[1]);
                    if (value.length < minLength) {
                        errors[field] = `Minimal ${minLength} karakter`;
                        break;
                    }
                }
                
                if (rule.startsWith('max:') && value) {
                    const maxLength = parseInt(rule.split(':')[1]);
                    if (value.length > maxLength) {
                        errors[field] = `Maksimal ${maxLength} karakter`;
                        break;
                    }
                }
                
                if (rule === 'numeric' && value) {
                    if (isNaN(value) || isNaN(parseFloat(value))) {
                        errors[field] = 'Harus berupa angka';
                        break;
                    }
                }
                
                if (rule.startsWith('minValue:') && value) {
                    const minValue = parseFloat(rule.split(':')[1]);
                    if (parseFloat(value) < minValue) {
                        errors[field] = `Nilai minimal ${minValue}`;
                        break;
                    }
                }
            }
        }
        
        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    },

    /**
     * Show form validation errors
     */
    showFormErrors(errors) {
        // Clear previous errors
        document.querySelectorAll('.form-input.is-invalid, .form-select.is-invalid').forEach(el => {
            el.classList.remove('is-invalid');
        });
        document.querySelectorAll('.form-error').forEach(el => el.remove());
        
        // Show new errors
        for (const [field, message] of Object.entries(errors)) {
            const input = document.getElementById(field);
            if (input) {
                input.classList.add('is-invalid');
                
                const errorEl = document.createElement('p');
                errorEl.className = 'form-error';
                errorEl.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
                input.parentNode.appendChild(errorEl);
            }
        }
    },

    /**
     * Clear form validation errors
     */
    clearFormErrors() {
        document.querySelectorAll('.form-input.is-invalid, .form-select.is-invalid').forEach(el => {
            el.classList.remove('is-invalid');
        });
        document.querySelectorAll('.form-error').forEach(el => el.remove());
    },

    /**
     * Create empty state HTML
     */
    createEmptyState(icon, title, description, actionButton = null) {
        let buttonHtml = '';
        if (actionButton) {
            buttonHtml = `<button class="btn btn-gold" onclick="${actionButton.onclick}">
                <i class="${actionButton.icon}"></i> ${actionButton.text}
            </button>`;
        }
        
        return `
            <div class="empty-state">
                <div class="empty-state-icon">
                    <i class="${icon}"></i>
                </div>
                <h3 class="empty-state-title">${title}</h3>
                <p class="empty-state-description">${description}</p>
                ${buttonHtml}
            </div>
        `;
    },

    /**
     * Create skeleton loading HTML
     */
    createSkeletonCard(count = 3) {
        let html = '';
        for (let i = 0; i < count; i++) {
            html += `
                <div class="skeleton-card">
                    <div class="flex items-center gap-4 mb-4">
                        <div class="skeleton-avatar"></div>
                        <div class="flex-1">
                            <div class="skeleton-text w-3/4 mb-2"></div>
                            <div class="skeleton-text-sm w-1/2"></div>
                        </div>
                    </div>
                    <div class="skeleton-text mb-2"></div>
                    <div class="skeleton-text w-2/3"></div>
                </div>
            `;
        }
        return html;
    },

    /**
     * Create skeleton table rows
     */
    createSkeletonTableRows(cols = 5, rows = 5) {
        let html = '';
        for (let i = 0; i < rows; i++) {
            html += '<tr>';
            for (let j = 0; j < cols; j++) {
                const width = ['w-20', 'w-32', 'w-24', 'w-16', 'w-28'][j % 5];
                html += `<td><div class="skeleton-text ${width}"></div></td>`;
            }
            html += '</tr>';
        }
        return html;
    },

    /**
     * Export data to CSV
     */
    exportToCSV(data, filename = 'export.csv') {
        if (!data || !data.length) {
            console.error('No data to export');
            return;
        }

        const headers = Object.keys(data[0]);
        const csvContent = [
            headers.join(','),
            ...data.map(row => headers.map(header => {
                let cell = row[header] || '';
                // Escape quotes and wrap in quotes if contains comma
                if (typeof cell === 'string' && (cell.includes(',') || cell.includes('"'))) {
                    cell = `"${cell.replace(/"/g, '""')}"`;
                }
                return cell;
            }).join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        link.click();
        URL.revokeObjectURL(link.href);
    },

    /**
     * Check if mobile device
     */
    isMobile() {
        return window.innerWidth < 768;
    },

    /**
     * Check if touch device
     */
    isTouchDevice() {
        return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    }
};

// Export for use
window.Utils = Utils;
