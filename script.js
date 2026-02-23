let currentLang = 'en';
const translations = {
    en: {
        dashboard: 'Dashboard',
        products: 'Products',
        invoices: 'Invoices',
        reports: 'Reports',
        total_products: 'Total Products',
        low_stock: 'Low Stock Items',
        total_sales: 'Total Sales',
        recent_activity: 'Recent Activity',
        add_product: 'Add Product',
        create_invoice: 'Create Invoice',
        inventory_report: 'Inventory Report',
        download_excel: 'Download Excel',
        sales_analysis: 'Sales Analysis (PDF)',
        coming_soon: 'Coming soon in next update.',
        name: 'Name',
        price: 'Price',
        stock: 'Stock',
        status: 'Status',
        action: 'Action',
        date: 'Date',
        type: 'Type',
        total: 'Total',
        edit: 'Edit'
    },
    ar: {
        dashboard: 'لوحة التحكم',
        products: 'المنتجات',
        invoices: 'الفواتير',
        reports: 'التقارير',
        total_products: 'إجمالي المنتجات',
        low_stock: 'عناصر منخفضة المخزون',
        total_sales: 'إجمالي المبيعات',
        recent_activity: 'النشاط الأخير',
        add_product: 'إضافة منتج',
        create_invoice: 'إنشاء فاتورة',
        inventory_report: 'تقرير المخزون',
        download_excel: 'تحميل Excel',
        sales_analysis: 'تحليل المبيعات (PDF)',
        coming_soon: 'قريباً في التحديث القادم.',
        name: 'الاسم',
        price: 'السعر',
        stock: 'المخزون',
        status: 'الحالة',
        action: 'إجراء',
        date: 'التاريخ',
        type: 'النوع',
        total: 'الإجمالي',
        edit: 'تعديل'
    }
};

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    document.body.classList.toggle('rtl', currentLang === 'ar');
    document.getElementById('lang-toggle').innerText = currentLang === 'en' ? 'AR' : 'EN';
    
    // Update Sidebar
    const navLinks = document.querySelectorAll('.sidebar .nav-link');
    navLinks[0].innerHTML = `<i class="bi bi-speedometer2 ${currentLang === 'ar' ? 'ms-2' : 'me-2'}"></i> ${translations[currentLang].dashboard}`;
    navLinks[1].innerHTML = `<i class="bi bi-box-seam ${currentLang === 'ar' ? 'ms-2' : 'me-2'}"></i> ${translations[currentLang].products}`;
    navLinks[2].innerHTML = `<i class="bi bi-file-earmark-text ${currentLang === 'ar' ? 'ms-2' : 'me-2'}"></i> ${translations[currentLang].invoices}`;
    navLinks[3].innerHTML = `<i class="bi bi-graph-up ${currentLang === 'ar' ? 'ms-2' : 'me-2'}"></i> ${translations[currentLang].reports}`;

    // Update Titles
    document.querySelector('#page-dashboard h1').innerText = translations[currentLang].dashboard;
    document.querySelector('#page-products h1').innerText = translations[currentLang].products;
    document.querySelector('#page-invoices h1').innerText = translations[currentLang].invoices;
    document.querySelector('#page-reports h1').innerText = translations[currentLang].reports;

    // Update Stats Labels
    document.querySelectorAll('.card-subtitle').forEach((el, i) => {
        if (i === 0) el.innerText = translations[currentLang].total_products;
        if (i === 1) el.innerText = translations[currentLang].low_stock;
        if (i === 2) el.innerText = translations[currentLang].total_sales;
    });

    document.querySelector('.card-header h5').innerText = translations[currentLang].recent_activity;
    document.querySelector('#page-products .btn-primary').innerHTML = `<i class="bi bi-plus-lg"></i> ${translations[currentLang].add_product}`;
    document.querySelector('#page-invoices .btn-outline-primary').innerText = translations[currentLang].create_invoice;

    // Update Report Cards
    const reportCards = document.querySelectorAll('#page-reports .card-body');
    reportCards[0].querySelector('h4').innerText = translations[currentLang].inventory_report;
    reportCards[0].querySelector('p').innerText = translations[currentLang].download_excel;
    reportCards[0].querySelector('a').innerText = translations[currentLang].download_excel;
    
    reportCards[1].querySelector('h4').innerText = translations[currentLang].sales_analysis;
    reportCards[1].querySelector('p').innerText = translations[currentLang].coming_soon;

    fetchData(); // Refresh dynamic content
}

function showPage(pageId) {
    // Update Sidebar
    document.querySelectorAll('.sidebar .nav-link').forEach(link => {
        link.classList.remove('active', 'bg-primary', 'text-white');
        link.classList.add('text-dark');
        if (link.innerText.toLowerCase().includes(pageId)) {
            link.classList.add('active');
            link.classList.remove('text-dark');
        }
    });

    // Show Content
    document.querySelectorAll('.page-content').forEach(page => {
        page.classList.add('d-none');
    });
    document.getElementById(`page-${pageId}`).classList.remove('d-none');

    // Refresh Data
    fetchData();
}

async function fetchData() {
    const [products, invoices] = await Promise.all([
        fetch('/api/products.php').then(r => r.json()),
        fetch('/api/invoices.php').then(r => r.json())
    ]);

    if (products.error || invoices.error) {
        console.error("Data fetch error", products.error, invoices.error);
        return;
    }

    updateDashboard(products, invoices);
    renderProducts(products);
    renderInvoices(invoices);
}

function updateDashboard(products, invoices) {
    const lowStockCount = products.filter(p => parseInt(p.stock_quantity) <= parseInt(p.low_stock_threshold)).length;
    const totalSales = invoices.filter(i => i.type === 'sales').reduce((sum, i) => sum + parseFloat(i.total_amount), 0);

    document.getElementById('stat-products').innerText = products.length;
    document.getElementById('stat-low-stock').innerText = lowStockCount;
    document.getElementById('stat-sales').innerText = `$${totalSales.toFixed(2)}`;

    // Dashboard Recent Table
    const recentDiv = document.getElementById('dashboard-recent');
    let html = `<table class="table table-hover"><thead><tr><th>${translations[currentLang].name}</th><th>${translations[currentLang].status}</th></tr></thead><tbody>`;
    products.slice(0, 5).forEach(p => {
        const isLow = parseInt(p.stock_quantity) <= parseInt(p.low_stock_threshold);
        const statusText = isLow ? (currentLang === 'ar' ? 'منخفض' : 'Low Stock') : (currentLang === 'ar' ? 'جيد' : 'OK');
        html += `<tr><td>${p.name}</td><td><span class="badge ${isLow ? 'bg-danger' : 'bg-success'}">${statusText}</span></td></tr>`;
    });
    html += '</tbody></table>';
    recentDiv.innerHTML = html;
}

function renderProducts(products) {
    const listDiv = document.getElementById('product-list');
    if (products.length === 0) {
        listDiv.innerHTML = `<p class="p-4 text-muted">${currentLang === 'ar' ? 'لا توجد منتجات' : 'No products found.'}</p>`;
        return;
    }

    let html = `<table class="table"><thead><tr><th>${translations[currentLang].name}</th><th>${translations[currentLang].price}</th><th>${translations[currentLang].stock}</th><th>${translations[currentLang].action}</th></tr></thead><tbody>`;
    products.forEach(p => {
        html += `<tr>
            <td class="fw-bold">${p.name}</td>
            <td>$${p.price}</td>
            <td><span class="badge bg-light text-dark border">${p.stock_quantity}</span></td>
            <td><button class="btn btn-sm btn-outline-secondary">${translations[currentLang].edit}</button></td>
        </tr>`;
    });
    html += '</tbody></table>';
    listDiv.innerHTML = html;
}

function renderInvoices(invoices) {
    const listDiv = document.getElementById('invoice-list-full');
    if (invoices.length === 0) {
        listDiv.innerHTML = `<p class="p-4 text-muted">${currentLang === 'ar' ? 'لا توجد فواتير' : 'No invoices found.'}</p>`;
        return;
    }

    let html = `<table class="table"><thead><tr><th>${translations[currentLang].date}</th><th>${translations[currentLang].type}</th><th>${translations[currentLang].total}</th></tr></thead><tbody>`;
    invoices.forEach(inv => {
        const isSales = inv.type === 'sales';
        const typeText = isSales ? (currentLang === 'ar' ? 'بيع' : 'SALES') : (currentLang === 'ar' ? 'شراء' : 'PURCHASE');
        html += `<tr>
            <td>${new Date(inv.invoice_date).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US')}</td>
            <td><span class="badge ${isSales ? 'bg-info text-dark' : 'bg-warning text-dark'}">${typeText}</span></td>
            <td class="fw-bold">$${parseFloat(inv.total_amount).toFixed(2)}</td>
        </tr>`;
    });
    html += '</tbody></table>';
    listDiv.innerHTML = html;
}

document.getElementById('addProductForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    
    try {
        await fetch('/api/products.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        bootstrap.Modal.getInstance(document.getElementById('addProductModal')).hide();
        e.target.reset();
        fetchData();
    } catch (err) {
        alert('Error saving product');
    }
});

document.addEventListener('DOMContentLoaded', () => showPage('dashboard'));