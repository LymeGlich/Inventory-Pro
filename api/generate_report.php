<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $output = [];
    $retval = 0;
    exec('python3 reports/generate_pdf.py 2>&1', $output, $retval);
    
    if ($retval === 0) {
        echo json_encode(['success' => true, 'path' => '/public/reports/sales_analysis.pdf']);
    } else {
        echo json_encode(['success' => false, 'error' => implode("\n", $output)]);
    }
} else {
    echo json_encode(['error' => 'Method not allowed']);
}
?>