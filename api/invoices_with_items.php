<?php
header('Content-Type: application/json');
$host = getenv('PGHOST');
$port = getenv('PGPORT');
$dbname = getenv('PGDATABASE');
$user = getenv('PGUSER');
$password = getenv('PGPASSWORD');

try {
    $dsn = "pgsql:host=$host;port=$port;dbname=$dbname;user=$user;password=$password";
    $pdo = new PDO($dsn);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $stmt = $pdo->query("SELECT i.*, 
                        (SELECT json_agg(json_build_object('name', p.name, 'quantity', ii.quantity, 'unit_price', ii.unit_price))
                         FROM invoice_items ii 
                         JOIN products p ON ii.product_id = p.id 
                         WHERE ii.invoice_id = i.id) as items
                        FROM invoices i 
                        ORDER BY i.invoice_date DESC");
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
} catch (PDOException $e) {
    echo json_encode(['error' => $e->getMessage()]);
}
?>