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
        if (isset($input['id'])) {
            // Update
            $stmt = $pdo->prepare("UPDATE products SET name = ?, price = ?, stock_quantity = ?, low_stock_threshold = ? WHERE id = ?");
            $stmt->execute([$input['name'], $input['price'], $input['stock_quantity'], $input['low_stock_threshold'], $input['id']]);
        } else {
            // Insert
            $stmt = $pdo->prepare("INSERT INTO products (name, price, stock_quantity, low_stock_threshold) VALUES (?, ?, ?, ?)");
            $stmt->execute([$input['name'], $input['price'], $input['stock_quantity'], $input['low_stock_threshold']]);
        }
        echo json_encode(['success' => true]);
    } else {
        $stmt = $pdo->query("SELECT * FROM products ORDER BY id DESC");
        echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
?>