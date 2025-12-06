<?php
header('Content-Type: application/json');

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['screenshot'])) {
    $projectId = isset($_POST['projectId']) ? $_POST['projectId'] : '';
    
    if (empty($projectId)) {
        echo json_encode(['success' => false, 'message' => 'Project ID is required']);
        exit;
    }
    
    $file = $_FILES['screenshot'];
    $uploadDir = '../images/';
    
    // Create images directory if it doesn't exist
    if (!file_exists($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }
    
    // Validate file
    $allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!in_array($file['type'], $allowedTypes)) {
        echo json_encode(['success' => false, 'message' => 'Invalid file type. Only images allowed.']);
        exit;
    }
    
    // Check file size (max 5MB)
    if ($file['size'] > 5 * 1024 * 1024) {
        echo json_encode(['success' => false, 'message' => 'File size too large. Max 5MB.']);
        exit;
    }
    
    // Generate filename
    $extension = pathinfo($file['name'], PATHINFO_EXTENSION);
    $filename = 'screenshot-' . $projectId . '.' . $extension;
    $targetPath = $uploadDir . $filename;
    
    // Move uploaded file
    if (move_uploaded_file($file['tmp_name'], $targetPath)) {
        // Save screenshot path to JSON file for persistence
        $dataFile = __DIR__ . '/screenshot_data.json';
        $screenshotData = [];
        
        // Load existing data if file exists
        if (file_exists($dataFile)) {
            $existing = file_get_contents($dataFile);
            $screenshotData = json_decode($existing, true) ?: [];
        }
        
        // Update with new screenshot path
        $screenshotData[$projectId] = 'images/' . $filename;
        
        // Save to file
        file_put_contents($dataFile, json_encode($screenshotData, JSON_PRETTY_PRINT));
        
        echo json_encode([
            'success' => true, 
            'message' => 'Screenshot uploaded successfully',
            'filename' => $filename,
            'path' => 'images/' . $filename
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to upload file']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'No file uploaded']);
}
?>
