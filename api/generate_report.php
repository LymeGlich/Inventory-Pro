<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $output = [];
    $retval = 0;
    $path = dirname(__DIR__) . '/reports/generate_pdf.py';
    exec("python3 $path 2>&1", $output, $retval);
    
    if ($retval === 0) {
        // Ensure file is readable
        chmod(dirname(__DIR__) . '/public/reports/sales_analysis.pdf', 0644);
        echo json_encode(['success' => true, 'path' => '/public/reports/sales_analysis.pdf']);
    } else {
        echo json_encode(['success' => false, 'error' => implode("\n", $output)]);
    }
} else {
    echo json_encode(['error' => 'Method not allowed']);
}
?>