<?php
/**
 * Get Profile Picture from Server
 * Returns JSON with saved profile picture path
 */

header('Content-Type: application/json');

// File to store profile picture path
$dataFile = __DIR__ . '/profile_data.json';

// Check if data file exists
if (!file_exists($dataFile)) {
    echo json_encode([
        'success' => true,
        'profilePath' => 'images/profile.jpg' // Default profile picture
    ]);
    exit;
}

// Read profile data
$data = json_decode(file_get_contents($dataFile), true);

if ($data === null) {
    echo json_encode([
        'success' => false,
        'message' => 'Failed to read profile data'
    ]);
    exit;
}

// Return profile picture path
echo json_encode([
    'success' => true,
    'profilePath' => $data['profilePath'],
    'uploadedAt' => isset($data['uploadedAt']) ? $data['uploadedAt'] : null
]);
?>
