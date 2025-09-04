// HDFC Net Banking Application
class HDFCNetBanking {
    constructor() {
        this.currentUser = null;
        this.currentSection = 'dashboard';
        this.sidebarOpen = false;
        this.init();
    }

    init() {
        this.loadMockData();
        this.bindEvents();
        this.showLandingPage();
        this.initAnimations();
    }

    loadMockData() {
        this.mockData = {
            transactions: [
                {
                    id: "T001",
                    date: "29/08/2025",
                    description: "UPI Transfer to MANISH",
                    amount: -15000,
                    status: "Completed",
                    type: "debit",
                    method: "UPI"
                },
                {
                    id: "T002",
                    date: "28/08/2025",
                    description: "Salary Credit - TCS Ltd",
                    amount: 125000,
                    status: "Completed",
                    type: "credit",
                    method: "NEFT"
                },
                {
                    id: "T003",
                    date: "27/08/2025",
                    description: "Online Shopping - Amazon",
                    amount: -2499,
                    status: "Pending",
                    type: "debit",
                    method: "Card"
                },
                {
                    id: "T004",
                    date: "26/08/2025",
                    description: "Refund - Flipkart",
                    amount: 1250,
                    status: "Completed",
                    type: "credit",
                    method: "UPI"
                },
                {
                    id: "T005",
                    date: "25/08/2025",
                    description: "Electricity Bill - MSEB",
                    amount: -3850,
                    status: "Completed",
                    type: "debit",
                    method: "BHIM"
                },
                {
                    id: "T006",
                    date: "24/08/2025",
                    description: "Transfer from Priya Sharma",
                    amount: 5000,
                    status: "Completed",
                    type: "credit",
                    method: "UPI"
                },
                {
                    id: "T007",
                    date: "23/08/2025",
                    description: "Grocery - BigBasket",
                    amount: -2150,
                    status: "Completed",
                    type: "debit",
                    method: "Card"
                },
                {
                    id: "T008",
                    date: "22/08/2025",
                    description: "Mobile Recharge - Jio",
                    amount: -399,
                    status: "Completed",
                    type: "debit",
                    method: "UPI"
                }
            ],
            pendingTransfers: [
                {
                    id: "P001",
                    from: "Anita Singh",
                    fromUPI: "anita@paytm",
                    amount: 8500,
                    description: "Wedding contribution",
                    date: "29/08/2025",
                    time: "14:30"
                },
                {
                    id: "P002",
                    from: "Vikram Gupta",
                    fromUPI: "vikram@googlepay",
                    amount: 3200,
                    description: "Office party expenses",
                    date: "28/08/2025",
                    time: "09:15"
                },
                {
                    id: "P003",
                    from: "Meera Nair",
                    fromUPI: "meera@phonepe",
                    amount: 1500,
                    description: "Book reimbursement",
                    date: "27/08/2025",
                    time: "16:45"
                }
            ],
            userInfo: {
                name: "SHREE CHARAN N",
                email: "shree@gmail.com",
                mobile: "+91 98765 43210",
                accountBalance: 28897650,
                accountNumber: "SBI****5678",
                ifscCode: "SBIN0001234",
                branchName: "Bengaluru Main Branch",
                address: "somewhere in Bengaluru",
            },
            beneficiaries: [
                {
                    name: "Rajesh Kumar",
                    upi: "rajesh@paytm",
                    bank: "HDFC Bank",
                    account: "****1234"
                },
                {
                    name: "Priya Sharma",
                    upi: "priya@googlepay",
                    bank: "ICICI Bank",
                    account: "****5678"
                },
                {
                    name: "Amit Singh",
                    upi: "amit@phonepe",
                    bank: "Axis Bank",
                    account: "****9012"
                },
                {
                    name: "Sunita Patel",
                    upi: "sunita@paytm",
                    bank: "SBI",
                    account: "****3456"
                },
                {
                    name: "Karan Johar",
                    upi: "karan@bhim",
                    bank: "Yes Bank",
                    account: "****7890"
                }
            ],
            bankAccounts: [
                {
                    name: "Primary Savings - SBI",
                    number: "SBI****5678",
                    balance: 28897650,
                    type: "Savings"
                },
                {
                    name: "Fixed Deposit - HDFC",
                    number: "HDFC****1122",
                    balance: 500000,
                    type: "FD"
                },
                {
                    name: "Current Account - ICICI",
                    number: "ICICI****3344",
                    balance: 450000,
                    type: "Current"
                }
            ]
        };
    }

    bindEvents() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // Send money form
        const sendMoneyForm = document.getElementById('sendMoneyForm');
        if (sendMoneyForm) {
            sendMoneyForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSendMoney();
            });
        }

        // Search and filter
        const transactionSearch = document.getElementById('transactionSearch');
        if (transactionSearch) {
            transactionSearch.addEventListener('input', (e) => {
                this.filterTransactions();
            });
        }

        const transactionFilter = document.getElementById('transactionFilter');
        if (transactionFilter) {
            transactionFilter.addEventListener('change', (e) => {
                this.filterTransactions();
            });
        }

        // Mobile menu toggle
        document.addEventListener('click', (e) => {
            if (e.target.closest('.mobile-menu-btn') || e.target.closest('.sidebar-toggle')) {
                this.toggleSidebar();
            }
        });

        // Close sidebar on outside click
        document.addEventListener('click', (e) => {
            if (this.sidebarOpen && !e.target.closest('.sidebar') && !e.target.closest('.mobile-menu-btn')) {
                this.closeSidebar();
            }
        });
    }

    initAnimations() {
        // Add stagger animations to cards
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                }
            });
        }, observerOptions);

        // Observe cards and animate them
        document.querySelectorAll('.transaction-item, .action-btn, .feature-card').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'all 0.6s ease-out';
            observer.observe(el);
        });
    }

    showLandingPage() {
        document.getElementById('landingPage').classList.remove('hidden');
        document.getElementById('loginPage').classList.add('hidden');
        document.getElementById('mainApp').classList.add('hidden');
    }

    showLoginPage() {
        document.getElementById('landingPage').classList.add('hidden');
        document.getElementById('loginPage').classList.remove('hidden');
        document.getElementById('mainApp').classList.add('hidden');
        
        // Focus on first input with animation
        setTimeout(() => {
            const firstInput = document.getElementById('customerId');
            if (firstInput) {
                firstInput.focus();
            }
        }, 300);
    }

    showMainApp() {
        document.getElementById('landingPage').classList.add('hidden');
        document.getElementById('loginPage').classList.add('hidden');
        document.getElementById('mainApp').classList.remove('hidden');
        this.loadDashboard();
        this.populateBeneficiaries();
    }

    handleLogin() {
        const customerId = document.getElementById('customerId').value;
        const password = document.getElementById('password').value;

        if (!customerId || !password) {
            this.showToast('Please fill in all fields', 'error');
            return;
        }

        // Show loading
        this.showLoading();

        // Simulate API call
        setTimeout(() => {
            this.hideLoading();
            
            if (customerId.length >= 3 && password.length >= 3) {
                this.currentUser = this.mockData.userInfo;
                this.showToast('Login successful! Welcome back.', 'success');
                
                setTimeout(() => {
                    this.showMainApp();
                }, 1000);
            } else {
                this.showToast('Invalid credentials. Please try again.', 'error');
            }
        }, 2000);
    }

    logout() {
        this.showLoading('Logging out...');
        
        setTimeout(() => {
            this.hideLoading();
            this.currentUser = null;
            this.showToast('Logged out successfully', 'info');
            
            setTimeout(() => {
                this.showLandingPage();
            }, 1000);
        }, 1500);
    }

    showSection(sectionName) {
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        document.querySelector(`[onclick="showSection('${sectionName}')"]`)?.parentElement.classList.add('active');

        // Update breadcrumb
        const breadcrumb = document.querySelector('.breadcrumb-item');
        if (breadcrumb) {
            breadcrumb.textContent = this.getSectionTitle(sectionName);
        }

        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });

        // Show target section with animation
        const targetSection = document.getElementById(sectionName + 'Section');
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionName;

            // Load section-specific content
            switch (sectionName) {
                case 'dashboard':
                    this.loadDashboard();
                    break;
                case 'sendMoney':
                    this.loadSendMoney();
                    break;
                case 'receiveMoney':
                    this.loadReceiveMoney();
                    break;
                case 'transactions':
                    this.loadTransactions();
                    break;
                case 'accounts':
                    this.loadAccounts();
                    break;
            }
        }

        // Close sidebar on mobile
        if (window.innerWidth <= 768) {
            this.closeSidebar();
        }
    }

    getSectionTitle(sectionName) {
        const titles = {
            dashboard: 'Dashboard',
            sendMoney: 'Send Money',
            receiveMoney: 'Receive Money',
            transactions: 'Transaction History',
            accounts: 'My Accounts',
            settings: 'Account Settings'
        };
        return titles[sectionName] || 'Dashboard';
    }

    loadDashboard() {
        this.updateBalance();
        this.loadRecentTransactions();
        this.loadPendingTransfers();
    }

    updateBalance() {
        const balanceElement = document.getElementById('balanceAmount');
        if (balanceElement && this.currentUser) {
            const formatted = this.formatAmount(this.currentUser.accountBalance);
            this.animateValue(balanceElement, 0, this.currentUser.accountBalance, 2000);
        }
    }

    animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const current = Math.floor(progress * (end - start) + start);
            element.textContent = this.formatAmount(current);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    loadRecentTransactions() {
        const container = document.getElementById('recentTransactionsList');
        if (!container) return;

        const recentTransactions = this.mockData.transactions.slice(0, 5);
        container.innerHTML = '';

        recentTransactions.forEach((transaction, index) => {
            const item = this.createTransactionItem(transaction);
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            container.appendChild(item);

            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    loadPendingTransfers() {
        const container = document.getElementById('pendingTransfersList');
        if (!container) return;

        container.innerHTML = '';

        this.mockData.pendingTransfers.forEach((transfer, index) => {
            const item = this.createPendingTransferItem(transfer);
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            container.appendChild(item);

            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    loadSendMoney() {
        this.populateBeneficiaries();
    }

    populateBeneficiaries() {
        const select = document.getElementById('beneficiarySelect');
        if (!select) return;

        select.innerHTML = '<option value="">Choose a beneficiary</option>';

        this.mockData.beneficiaries.forEach(beneficiary => {
            const option = document.createElement('option');
            option.value = beneficiary.name;
            option.textContent = `${beneficiary.name} - ${beneficiary.upi}`;
            select.appendChild(option);
        });
    }

    handleSendMoney() {
        const beneficiary = document.getElementById('beneficiarySelect').value;
        const amount = parseFloat(document.getElementById('sendAmount').value);
        const description = document.getElementById('sendDescription').value;
        const transferMode = document.querySelector('input[name="transferMode"]:checked').value;

        if (!beneficiary || !amount || amount <= 0) {
            this.showToast('Please fill in all required fields', 'error');
            return;
        }

        if (amount > this.currentUser.accountBalance) {
            this.showToast('Insufficient balance', 'error');
            return;
        }

        // Show confirmation modal
        this.showTransferModal({
            beneficiary,
            amount,
            description,
            transferMode
        });
    }

    showTransferModal(transferData) {
        const modal = document.getElementById('transferModal');
        const modalBody = document.getElementById('transferModalBody');

        const beneficiaryData = this.mockData.beneficiaries.find(b => b.name === transferData.beneficiary);

        modalBody.innerHTML = `
            <div class="transfer-summary">
                <div class="summary-item">
                    <label>To:</label>
                    <div class="beneficiary-info">
                        <strong>${beneficiaryData.name}</strong>
                        <span>${beneficiaryData.upi}</span>
                    </div>
                </div>
                <div class="summary-item">
                    <label>Amount:</label>
                    <span class="amount-display">₹${this.formatAmount(transferData.amount)}</span>
                </div>
                <div class="summary-item">
                    <label>Description:</label>
                    <span>${transferData.description || 'No description'}</span>
                </div>
                <div class="summary-item">
                    <label>Transfer Mode:</label>
                    <span>${transferData.transferMode}</span>
                </div>
            </div>
        `;

        // Store transfer data for confirmation
        this.pendingTransfer = transferData;

        modal.classList.remove('hidden');
    }

    confirmTransfer() {
        if (!this.pendingTransfer) return;

        this.closeModal('transferModal');
        this.showLoading('Processing transfer...');

        setTimeout(() => {
            // Update balance
            this.currentUser.accountBalance -= this.pendingTransfer.amount;
            
            // Add transaction
            const newTransaction = {
                id: `T${Date.now()}`,
                date: new Date().toLocaleDateString('en-GB'),
                description: `Transfer to ${this.pendingTransfer.beneficiary}`,
                amount: -this.pendingTransfer.amount,
                status: 'Completed',
                type: 'debit',
                method: this.pendingTransfer.transferMode
            };

            this.mockData.transactions.unshift(newTransaction);

            this.hideLoading();
            this.showToast('Transfer completed successfully!', 'success');
            
            // Reset form
            document.getElementById('sendMoneyForm').reset();
            
            // Update dashboard if on dashboard
            if (this.currentSection === 'dashboard') {
                this.loadDashboard();
            }

            this.pendingTransfer = null;
        }, 3000);
    }

    loadReceiveMoney() {
        const container = document.getElementById('fullPendingList');
        if (!container) return;

        container.innerHTML = '';

        if (this.mockData.pendingTransfers.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-inbox"></i>
                    <h3>No Pending Transfers</h3>
                    <p>You don't have any pending money requests at the moment.</p>
                </div>
            `;
            return;
        }

        this.mockData.pendingTransfers.forEach((transfer, index) => {
            const item = this.createFullPendingTransferItem(transfer);
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            container.appendChild(item);

            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    loadTransactions() {
        this.filterTransactions();
    }

    filterTransactions() {
        const searchTerm = document.getElementById('transactionSearch')?.value.toLowerCase() || '';
        const filter = document.getElementById('transactionFilter')?.value || 'all';
        const container = document.getElementById('transactionHistory');
        
        if (!container) return;

        let filteredTransactions = this.mockData.transactions;

        // Apply search filter
        if (searchTerm) {
            filteredTransactions = filteredTransactions.filter(transaction =>
                transaction.description.toLowerCase().includes(searchTerm) ||
                transaction.method.toLowerCase().includes(searchTerm)
            );
        }

        // Apply type filter
        if (filter !== 'all') {
            if (filter === 'pending') {
                filteredTransactions = filteredTransactions.filter(t => t.status === 'Pending');
            } else {
                filteredTransactions = filteredTransactions.filter(t => t.type === filter);
            }
        }

        container.innerHTML = '';

        if (filteredTransactions.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-search"></i>
                    <h3>No Transactions Found</h3>
                    <p>Try adjusting your search or filter criteria.</p>
                </div>
            `;
            return;
        }

        filteredTransactions.forEach((transaction, index) => {
            const item = this.createTransactionItem(transaction, true);
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            container.appendChild(item);

            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }

    loadAccounts() {
        const container = document.getElementById('accountsGrid');
        if (!container) return;

        container.innerHTML = '';

        this.mockData.bankAccounts.forEach((account, index) => {
            const accountCard = this.createAccountCard(account);
            accountCard.style.opacity = '0';
            accountCard.style.transform = 'translateY(20px)';
            container.appendChild(accountCard);

            setTimeout(() => {
                accountCard.style.opacity = '1';
                accountCard.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    createTransactionItem(transaction, showStatus = false) {
        const item = document.createElement('div');
        item.className = 'transaction-item';
        item.style.transition = 'all 0.6s ease-out';

        const isCredit = transaction.type === 'credit';
        const iconClass = isCredit ? 'fa-arrow-down' : 'fa-arrow-up';
        const amountClass = isCredit ? 'credit' : 'debit';
        const sign = isCredit ? '+' : '-';

        item.innerHTML = `
            <div class="transaction-icon ${transaction.type}">
                <i class="fas ${iconClass}"></i>
            </div>
            <div class="transaction-info">
                <div class="transaction-desc">${transaction.description}</div>
                <div class="transaction-date">${transaction.date} • ${transaction.method}</div>
                ${showStatus ? `<div class="transaction-status status--${transaction.status.toLowerCase()}">${transaction.status}</div>` : ''}
            </div>
            <div class="transaction-amount ${amountClass}">
                ${sign}₹${this.formatAmount(Math.abs(transaction.amount))}
            </div>
        `;

        return item;
    }

    createPendingTransferItem(transfer) {
        const item = document.createElement('div');
        item.className = 'pending-transfer-item';
        item.style.transition = 'all 0.6s ease-out';

        item.innerHTML = `
            <div class="transfer-info">
                <div class="transfer-from">
                    <strong>${transfer.from}</strong>
                    <span>${transfer.fromUPI}</span>
                </div>
                <div class="transfer-desc">${transfer.description}</div>
                <div class="transfer-time">${transfer.date} at ${transfer.time}</div>
            </div>
            <div class="transfer-amount">₹${this.formatAmount(transfer.amount)}</div>
        `;

        return item;
    }

    createFullPendingTransferItem(transfer) {
        const item = document.createElement('div');
        item.className = 'full-pending-item';
        item.style.transition = 'all 0.6s ease-out';

        item.innerHTML = `
            <div class="pending-card">
                <div class="pending-header">
                    <div class="sender-info">
                        <div class="sender-avatar">
                            <i class="fas fa-user"></i>
                        </div>
                        <div class="sender-details">
                            <strong>${transfer.from}</strong>
                            <span>${transfer.fromUPI}</span>
                        </div>
                    </div>
                    <div class="pending-amount">₹${this.formatAmount(transfer.amount)}</div>
                </div>
                <div class="pending-body">
                    <p class="transfer-desc">${transfer.description}</p>
                    <div class="transfer-meta">
                        <span><i class="fas fa-calendar"></i> ${transfer.date}</span>
                        <span><i class="fas fa-clock"></i> ${transfer.time}</span>
                    </div>
                </div>
                <div class="pending-actions">
                    <button class="btn btn--outline" onclick="app.declineTransfer('${transfer.id}')">
                        <i class="fas fa-times"></i> Decline
                    </button>
                    <button class="btn btn--primary" onclick="app.acceptTransfer('${transfer.id}')">
                        <i class="fas fa-check"></i> Accept
                    </button>
                </div>
            </div>
        `;

        return item;
    }

    createAccountCard(account) {
        const card = document.createElement('div');
        card.className = 'account-card';
        card.style.transition = 'all 0.6s ease-out';

        const typeColor = account.type === 'Savings' ? 'success' : 
                         account.type === 'FD' ? 'warning' : 'info';

        card.innerHTML = `
            <div class="account-header">
                <div class="account-type">
                    <i class="fas fa-university"></i>
                    <span class="status status--${typeColor}">${account.type}</span>
                </div>
            </div>
            <div class="account-body">
                <h3 class="account-name">${account.name}</h3>
                <div class="account-number">${account.number}</div>
                <div class="account-balance">
                    <span class="balance-label">Balance</span>
                    <span class="balance-amount">₹${this.formatAmount(account.balance)}</span>
                </div>
            </div>
        `;

        return card;
    }

    acceptTransfer(transferId) {
        this.showLoading('Processing transfer...');

        setTimeout(() => {
            const transfer = this.mockData.pendingTransfers.find(t => t.id === transferId);
            if (transfer) {
                // Update balance
                this.currentUser.accountBalance += transfer.amount;
                
                // Add transaction
                const newTransaction = {
                    id: `T${Date.now()}`,
                    date: new Date().toLocaleDateString('en-GB'),
                    description: `Received from ${transfer.from}`,
                    amount: transfer.amount,
                    status: 'Completed',
                    type: 'credit',
                    method: 'UPI'
                };

                this.mockData.transactions.unshift(newTransaction);

                // Remove from pending
                this.mockData.pendingTransfers = this.mockData.pendingTransfers.filter(t => t.id !== transferId);

                this.hideLoading();
                this.showToast('Transfer accepted successfully!', 'success');
                this.loadReceiveMoney();
                
                if (this.currentSection === 'dashboard') {
                    this.loadDashboard();
                }
            }
        }, 2000);
    }

    declineTransfer(transferId) {
        this.showLoading('Declining transfer...');

        setTimeout(() => {
            this.mockData.pendingTransfers = this.mockData.pendingTransfers.filter(t => t.id !== transferId);
            
            this.hideLoading();
            this.showToast('Transfer declined', 'info');
            this.loadReceiveMoney();
            
            if (this.currentSection === 'dashboard') {
                this.loadDashboard();
            }
        }, 1500);
    }

    toggleSidebar() {
        const sidebar = document.querySelector('.sidebar');
        this.sidebarOpen = !this.sidebarOpen;
        
        if (this.sidebarOpen) {
            sidebar.classList.add('open');
        } else {
            sidebar.classList.remove('open');
        }
    }

    closeSidebar() {
        const sidebar = document.querySelector('.sidebar');
        sidebar.classList.remove('open');
        this.sidebarOpen = false;
    }

    togglePassword() {
        const passwordField = document.getElementById('password');
        const toggleBtn = document.querySelector('.password-toggle i');
        
        if (passwordField.type === 'password') {
            passwordField.type = 'text';
            toggleBtn.className = 'fas fa-eye-slash';
        } else {
            passwordField.type = 'password';
            toggleBtn.className = 'fas fa-eye';
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        modal.classList.add('hidden');
    }

    showLoading(message = 'Processing...') {
        const overlay = document.getElementById('loadingOverlay');
        const loadingText = overlay.querySelector('.loading-spinner span');
        loadingText.textContent = message;
        overlay.classList.remove('hidden');
    }

    hideLoading() {
        const overlay = document.getElementById('loadingOverlay');
        overlay.classList.add('hidden');
    }

    showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const icon = type === 'success' ? 'fa-check-circle' :
                    type === 'error' ? 'fa-exclamation-circle' :
                    type === 'warning' ? 'fa-exclamation-triangle' :
                    'fa-info-circle';

        toast.innerHTML = `
            <i class="fas ${icon}"></i>
            <span>${message}</span>
        `;

        container.appendChild(toast);

        // Auto remove after 5 seconds
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 5000);
    }

    formatAmount(amount) {
        return new Intl.NumberFormat('en-IN').format(amount);
    }
}

// Global functions for onclick handlers
function showLoginPage() {
    app.showLoginPage();
}

function showLandingPage() {
    app.showLandingPage();
}

function showSection(section) {
    app.showSection(section);
}

function toggleSidebar() {
    app.toggleSidebar();
}

function logout() {
    app.logout();
}

function togglePassword() {
    app.togglePassword();
}

function closeModal(modalId) {
    app.closeModal(modalId);
}

function confirmTransfer() {
    app.confirmTransfer();
}

// Initialize the application
const app = new HDFCNetBanking();

// Add some additional CSS for the newly created elements
const additionalStyles = `
<style>
.transfer-summary {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.summary-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem 0;
    border-bottom: 1px solid rgba(0, 76, 143, 0.1);
}

.summary-item:last-child {
    border-bottom: none;
}

.summary-item label {
    font-weight: 600;
    color: var(--hdfc-blue);
}

.beneficiary-info {
    text-align: right;
}

.beneficiary-info strong {
    display: block;
    color: var(--hdfc-blue);
}

.beneficiary-info span {
    color: rgba(0, 76, 143, 0.7);
    font-size: 0.9rem;
}

.amount-display {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--hdfc-red);
}

.empty-state {
    text-align: center;
    padding: 4rem 2rem;
    color: rgba(0, 76, 143, 0.6);
}

.empty-state i {
    font-size: 4rem;
    margin-bottom: 1rem;
    opacity: 0.5;
}

.empty-state h3 {
    margin-bottom: 0.5rem;
    color: var(--hdfc-blue);
}

.transaction-status {
    margin-top: 0.5rem;
    font-size: 0.8rem;
}

.status--completed {
    background-color: rgba(34, 197, 94, 0.1);
    color: #22c55e;
}

.status--pending {
    background-color: rgba(245, 158, 11, 0.1);
    color: #f59e0b;
}

.pending-transfer-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    margin-bottom: 0.5rem;
    border-radius: 0.75rem;
    background: rgba(0, 76, 143, 0.05);
    transition: all 0.3s ease;
}

.pending-transfer-item:hover {
    background: rgba(0, 76, 143, 0.1);
}

.transfer-info {
    flex: 1;
}

.transfer-from strong {
    display: block;
    color: var(--hdfc-blue);
    margin-bottom: 0.25rem;
}

.transfer-from span {
    font-size: 0.85rem;
    color: rgba(0, 76, 143, 0.6);
}

.transfer-desc {
    margin: 0.25rem 0;
    color: var(--hdfc-blue);
}

.transfer-time {
    font-size: 0.8rem;
    color: rgba(0, 76, 143, 0.5);
}

.transfer-amount {
    font-weight: 700;
    color: #22c55e;
    font-size: 1.1rem;
}

.full-pending-item {
    margin-bottom: 1.5rem;
}

.pending-card {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(10px);
    border-radius: 1rem;
    padding: 1.5rem;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    border: 1px solid rgba(0, 76, 143, 0.1);
}

.pending-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
}

.sender-info {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.sender-avatar {
    width: 50px;
    height: 50px;
    background: var(--gradient-primary);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
}

.sender-details strong {
    display: block;
    color: var(--hdfc-blue);
    margin-bottom: 0.25rem;
}

.sender-details span {
    color: rgba(0, 76, 143, 0.6);
    font-size: 0.9rem;
}

.pending-amount {
    font-size: 1.5rem;
    font-weight: 700;
    color: #22c55e;
}

.pending-body {
    margin-bottom: 1.5rem;
}

.transfer-meta {
    display: flex;
    gap: 1rem;
    margin-top: 0.5rem;
}

.transfer-meta span {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    font-size: 0.85rem;
    color: rgba(0, 76, 143, 0.6);
}

.pending-actions {
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
}

.account-card {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(10px);
    border-radius: 1.5rem;
    padding: 2rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    border: 1px solid rgba(0, 76, 143, 0.1);
    transition: all 0.3s ease;
}

.account-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
}

.account-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
}

.account-type {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.account-type i {
    color: var(--hdfc-red);
    font-size: 1.5rem;
}

.account-name {
    color: var(--hdfc-blue);
    margin-bottom: 1rem;
    font-size: 1.25rem;
}

.account-number {
    color: rgba(0, 76, 143, 0.7);
    font-family: 'Courier New', monospace;
    margin-bottom: 1.5rem;
}

.account-balance {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.balance-label {
    color: rgba(0, 76, 143, 0.6);
    font-weight: 600;
}

.balance-amount {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--hdfc-blue);
}

.accounts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 2rem;
}

@media (max-width: 768px) {
    .accounts-grid {
        grid-template-columns: 1fr;
    }
    
    .pending-actions {
        flex-direction: column;
    }
    
    .sender-info {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
    }
    
    .pending-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
    }
    
    .summary-item {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
    }
}
</style>
`;

// Inject additional styles
document.head.insertAdjacentHTML('beforeend', additionalStyles);