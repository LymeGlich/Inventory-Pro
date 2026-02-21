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

document.addEventListener('DOMContentLoaded', fetchProducts);