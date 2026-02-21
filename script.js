async function fetchData() {
    await Promise.all([fetchProducts(), fetchInvoices()]);
}

async function fetchProducts() {
    try {
        const response = await fetch('/api/products.php');
        const products = await response.json();
        const listDiv = document.getElementById('product-list');
        
        if (products.error) {
            listDiv.innerHTML = `<div class="alert alert-danger">${products.error}</div>`;
            return;
        }

        if (products.length === 0) {
            listDiv.innerHTML = '<p class="text-muted">No products found. Add some to get started!</p>';
            return;
        }

        let html = '<table class="table table-hover"><thead><tr><th>Name</th><th>Price</th><th>Stock</th><th>Status</th></tr></thead><tbody>';
        products.forEach(p => {
            const stock = parseInt(p.stock_quantity);
            const threshold = parseInt(p.low_stock_threshold);
            const status = stock <= threshold ? '<span class="badge bg-danger">Low Stock</span>' : '<span class="badge bg-success">In Stock</span>';
            html += `<tr><td>${p.name}</td><td>$${p.price}</td><td>${stock}</td><td>${status}</td></tr>`;
        });
        html += '</tbody></table>';
        listDiv.innerHTML = html;
    } catch (err) {
        document.getElementById('product-list').innerHTML = '<p class="text-danger">Error loading products.</p>';
    }
}

async function fetchInvoices() {
    try {
        const response = await fetch('/api/invoices.php');
        const invoices = await response.json();
        const listDiv = document.getElementById('invoice-list');
        
        if (invoices.error) {
            listDiv.innerHTML = `<p class="text-danger">${invoices.error}</p>`;
            return;
        }

        if (invoices.length === 0) {
            listDiv.innerHTML = '<p class="text-muted">No invoices recorded yet.</p>';
            return;
        }

        let html = '<table class="table table-sm"><thead><tr><th>Date</th><th>Type</th><th>Total</th></tr></thead><tbody>';
        invoices.forEach(inv => {
            const badgeClass = inv.type === 'sales' ? 'bg-info' : 'bg-warning text-dark';
            html += `<tr><td>${new Date(inv.invoice_date).toLocaleDateString()}</td><td><span class="badge ${badgeClass}">${inv.type}</span></td><td>$${inv.total_amount}</td></tr>`;
        });
        html += '</tbody></table>';
        listDiv.innerHTML = html;
    } catch (err) {
        document.getElementById('invoice-list').innerHTML = '<p class="text-danger">Error loading invoices.</p>';
    }
}

document.getElementById('addProductForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    try {
        const response = await fetch('/api/products.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (response.ok) {
            bootstrap.Modal.getInstance(document.getElementById('addProductModal')).hide();
            e.target.reset();
            fetchProducts();
        }
    } catch (err) {
        alert('Failed to save product');
    }
});

document.addEventListener('DOMContentLoaded', fetchData);