<?php
/**
 * Get Screenshots from Server
 * Returns JSON with saved screenshot paths
 */

header('Content-Type: application/json');

// File to store screenshot mappings
$dataFile = __DIR__ . '/screenshot_data.json';

// Check if data file exists
if (!file_exists($dataFile)) {
    echo json_encode([
        'success' => true,
        'screenshots' => []
    ]);
    exit;
}

// Read screenshot data
$data = json_decode(file_get_contents($dataFile), true);

if ($data === null) {
    echo json_encode([
        'success' => false,
        'message' => 'Failed to read screenshot data'
    ]);
    exit;
}

// Return screenshot paths
echo json_encode([
    'success' => true,
    'screenshots' => $data
]);
