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

    $input = json_decode(file_get_contents('php://input'), true);

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $pdo->beginTransaction();
        
        $stmt = $pdo->prepare("INSERT INTO invoices (type, total_amount) VALUES (?, ?)");
        $stmt->execute([$input['type'], $input['total_amount']]);
        $invoiceId = $pdo->lastInsertId();

        $itemStmt = $pdo->prepare("INSERT INTO invoice_items (invoice_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)");
        $stockStmt = $pdo->prepare("UPDATE products SET stock_quantity = stock_quantity + ? WHERE id = ?");

        foreach ($input['items'] as $item) {
            $prodId = intval($item['product_id']);
            $qty = intval($item['quantity']);
            $price = floatval($item['unit_price']);
            
            $itemStmt->execute([$invoiceId, $prodId, $qty, $price]);
            $stockAdjustment = ($input['type'] === 'sales') ? -$qty : $qty;
            $stockStmt->execute([$stockAdjustment, $prodId]);
        }

        $pdo->commit();
        echo json_encode(['success' => true]);
    } else {
        $stmt = $pdo->query("SELECT * FROM invoices ORDER BY invoice_date DESC");
        echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    }
} catch (PDOException $e) {
    if (isset($pdo)) $pdo->rollBack();
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
?>