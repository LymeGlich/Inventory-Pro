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
    let html = '<table class="table table-hover"><thead><tr><th>Product</th><th>Status</th></tr></thead><tbody>';
    products.slice(0, 5).forEach(p => {
        const isLow = parseInt(p.stock_quantity) <= parseInt(p.low_stock_threshold);
        html += `<tr><td>${p.name}</td><td><span class="badge ${isLow ? 'bg-danger' : 'bg-success'}">${isLow ? 'Low Stock' : 'OK'}</span></td></tr>`;
    });
    html += '</tbody></table>';
    recentDiv.innerHTML = html;
}

function renderProducts(products) {
    const listDiv = document.getElementById('product-list');
    if (products.length === 0) {
        listDiv.innerHTML = '<p class="p-4 text-muted">No products found.</p>';
        return;
    }

    let html = '<table class="table"><thead><tr><th>Name</th><th>Price</th><th>Stock</th><th>Action</th></tr></thead><tbody>';
    products.forEach(p => {
        html += `<tr>
            <td class="fw-bold">${p.name}</td>
            <td>$${p.price}</td>
            <td><span class="badge bg-light text-dark border">${p.stock_quantity}</span></td>
            <td><button class="btn btn-sm btn-outline-secondary">Edit</button></td>
        </tr>`;
    });
    html += '</tbody></table>';
    listDiv.innerHTML = html;
}

function renderInvoices(invoices) {
    const listDiv = document.getElementById('invoice-list-full');
    if (invoices.length === 0) {
        listDiv.innerHTML = '<p class="p-4 text-muted">No invoices found.</p>';
        return;
    }

    let html = '<table class="table"><thead><tr><th>Date</th><th>Type</th><th>Total</th></tr></thead><tbody>';
    invoices.forEach(inv => {
        const isSales = inv.type === 'sales';
        html += `<tr>
            <td>${new Date(inv.invoice_date).toLocaleDateString()}</td>
            <td><span class="badge ${isSales ? 'bg-info text-dark' : 'bg-warning text-dark'}">${inv.type.toUpperCase()}</span></td>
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