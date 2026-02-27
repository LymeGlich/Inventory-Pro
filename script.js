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
        about: 'حول المشروع',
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
        edit: 'تعديل',
        update_product: 'تحديث المنتج',
        graduation_project: 'مشروع التخرج',
        supervised_by: 'تحت إشراف',
        student_name: 'اسم الطالبة'
    }
};

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    document.body.classList.toggle('rtl', currentLang === 'ar');
    document.getElementById('lang-toggle').innerText = currentLang === 'en' ? 'AR' : 'EN';
    
    // Update Sidebar
    const navLinks = document.querySelectorAll('.sidebar .nav-link');
    navLinks[0].innerHTML = `<i class="bi bi-speedometer2 ${currentLang === 'ar' ? 'ms-2' : 'me-2'}"></i> <span>${translations[currentLang].dashboard}</span>`;
    navLinks[1].innerHTML = `<i class="bi bi-box-seam ${currentLang === 'ar' ? 'ms-2' : 'me-2'}"></i> <span>${translations[currentLang].products}</span>`;
    navLinks[2].innerHTML = `<i class="bi bi-file-earmark-text ${currentLang === 'ar' ? 'ms-2' : 'me-2'}"></i> <span>${translations[currentLang].invoices}</span>`;
    navLinks[3].innerHTML = `<i class="bi bi-graph-up ${currentLang === 'ar' ? 'ms-2' : 'me-2'}"></i> <span>${translations[currentLang].reports}</span>`;
    navLinks[4].innerHTML = `<i class="bi bi-info-circle ${currentLang === 'ar' ? 'ms-2' : 'me-2'}"></i> <span>${translations[currentLang].about}</span>`;

    // Update Titles
    document.querySelector('#page-dashboard h1').innerText = translations[currentLang].dashboard;
    document.querySelector('#page-products h1').innerText = translations[currentLang].products;
    document.querySelector('#page-invoices h1').innerText = translations[currentLang].invoices;
    document.querySelector('#page-reports h1').innerText = translations[currentLang].reports;
    document.querySelector('#page-about h1').innerText = translations[currentLang].about;

    // About Section Arabic
    if (currentLang === 'ar') {
        document.querySelector('#page-about h3').innerText = 'مشروع التخرج';
        document.querySelectorAll('#page-about .text-muted.small.text-uppercase').forEach((el, i) => {
            if (i === 0) el.innerText = 'اسم المشروع';
            if (i === 1) el.innerText = 'اسم الطالبة';
            if (i === 2) el.innerText = 'تحت إشراف';
        });
        document.querySelector('#page-about p.text-muted').innerText = 'تم تطوير هذا المشروع كجزء من متطلبات التخرج، مع التركيز على تقنيات الويب الحديثة لحل تحديات الأعمال الواقعية في تتبع المخزون والمبيعات.';
    } else {
        document.querySelector('#page-about h3').innerText = 'Graduation Project';
        document.querySelectorAll('#page-about .text-muted.small.text-uppercase').forEach((el, i) => {
            if (i === 0) el.innerText = 'Project Name';
            if (i === 1) el.innerText = 'Student Name';
            if (i === 2) el.innerText = 'Supervised By';
        });
        document.querySelector('#page-about p.text-muted').innerText = 'This project was developed as part of the graduation requirements, focusing on modern web technologies to solve real-world business challenges in inventory and sales tracking.';
    }

    // Update Stats Labels
    document.querySelectorAll('.card-subtitle').forEach((el, i) => {
        if (i === 0) el.innerText = translations[currentLang].total_products;
        if (i === 1) el.innerText = translations[currentLang].low_stock;
        if (i === 2) el.innerText = translations[currentLang].total_sales;
    });

    document.querySelector('.card-header h5').innerText = translations[currentLang].recent_activity;
    document.querySelector('#page-products .btn-primary').innerHTML = `<i class="bi bi-plus-lg"></i> ${translations[currentLang].add_product}`;
    document.querySelector('#page-invoices .btn-primary').innerHTML = `<i class="bi bi-plus-lg"></i> ${translations[currentLang].create_invoice}`;

    fetchData(); // Refresh dynamic content
}

function openEditModal(id, name, price, stock, threshold) {
    const modal = new bootstrap.Modal(document.getElementById('editProductModal'));
    const form = document.getElementById('editProductForm');
    form.elements['id'].value = id;
    form.elements['name'].value = name;
    form.elements['price'].value = price;
    form.elements['stock_quantity'].value = stock;
    form.elements['low_stock_threshold'].value = threshold;
    modal.show();
}

document.getElementById('editProductForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    try {
        const response = await fetch('/api/products.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (response.ok) {
            bootstrap.Modal.getInstance(document.getElementById('editProductModal')).hide();
            fetchData();
        }
    } catch (err) {
        alert('Error updating product');
    }
});

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('show');
}

function showPage(pageId) {
    // Update Sidebar
    document.querySelectorAll('.sidebar .nav-link').forEach(link => {
        link.classList.remove('active', 'bg-primary', 'text-white');
        link.classList.add('text-dark');
        if (link.querySelector('span').innerText.toLowerCase().includes(pageId)) {
            link.classList.add('active');
            link.classList.remove('text-dark');
        }
    });

    // Close sidebar on mobile after selection
    if (window.innerWidth <= 768) {
        document.getElementById('sidebar').classList.remove('show');
    }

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

    // Poplate Invoice Product Select
    const productSelects = document.querySelectorAll('.product-select');
    productSelects.forEach(select => {
        const currentValue = select.value;
        select.innerHTML = '<option value="">Select Product</option>' + 
            products.map(p => `<option value="${p.id}" data-price="${p.price}">${p.name} ($${p.price})</option>`).join('');
        if (currentValue) select.value = currentValue;
    });
}

function addInvoiceItemRow() {
    const container = document.getElementById('invoice-items-container');
    const row = container.querySelector('.item-row').cloneNode(true);
    row.querySelectorAll('input').forEach(input => input.value = '');
    row.querySelector('.remove-item').style.display = 'block';
    container.appendChild(row);
    
    row.querySelector('.remove-item').addEventListener('click', () => {
        row.remove();
        calculateInvoiceTotal();
    });
    
    row.querySelector('.product-select').addEventListener('change', (e) => {
        const price = e.target.selectedOptions[0].dataset.price;
        row.querySelector('input[name="unit_price[]"]').value = price || '';
        calculateInvoiceTotal();
    });

    row.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', calculateInvoiceTotal);
    });
}

function calculateInvoiceTotal() {
    let total = 0;
    document.querySelectorAll('.item-row').forEach(row => {
        const qty = parseFloat(row.querySelector('input[name="quantity[]"]').value) || 0;
        const price = parseFloat(row.querySelector('input[name="unit_price[]"]').value) || 0;
        total += qty * price;
    });
    document.getElementById('invoice-total').innerText = total.toFixed(2);
}

document.getElementById('addInvoiceForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const type = formData.get('type');
    const productIds = formData.getAll('product_id[]');
    const quantities = formData.getAll('quantity[]');
    const unitPrices = formData.getAll('unit_price[]');
    
    const items = productIds.map((id, i) => ({
        product_id: parseInt(id),
        quantity: parseInt(quantities[i]),
        unit_price: parseFloat(unitPrices[i])
    })).filter(item => item.product_id && item.quantity > 0);

    const total_amount = items.reduce((sum, item) => sum + (item.quantity * item.unit_price), 0);

    try {
        const response = await fetch('/api/invoices.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type, total_amount, items })
        });
        if (response.ok) {
            bootstrap.Modal.getInstance(document.getElementById('addInvoiceModal')).hide();
            e.target.reset();
            document.getElementById('invoice-items-container').innerHTML = ''; // Reset rows
            addInvoiceItemRow(); // Add one initial row
            fetchData();
        }
    } catch (err) {
        alert('Error saving invoice');
    }
});

async function generatePDF() {
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = 'Generating...';
    btn.disabled = true;

    try {
        const response = await fetch('/api/generate_report.php', { method: 'POST' });
        const result = await response.json();
        if (result.success) {
            window.location.href = result.path;
        } else {
            alert('Error generating report: ' + result.error);
        }
    } catch (err) {
        alert('Failed to connect to server');
    } finally {
        btn.innerText = originalText;
        btn.disabled = false;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    showPage('dashboard');
    // Initialize first row events
    document.querySelector('.product-select')?.addEventListener('change', (e) => {
        const row = e.target.closest('.item-row');
        const price = e.target.selectedOptions[0].dataset.price;
        row.querySelector('input[name="unit_price[]"]').value = price || '';
        calculateInvoiceTotal();
    });
    document.querySelectorAll('.item-row input').forEach(input => {
        input.addEventListener('input', calculateInvoiceTotal);
    });
});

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
            <td><button class="btn btn-sm btn-outline-secondary" onclick="openEditModal(${p.id}, '${p.name}', ${p.price}, ${p.stock_quantity}, ${p.low_stock_threshold})">${translations[currentLang].edit}</button></td>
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