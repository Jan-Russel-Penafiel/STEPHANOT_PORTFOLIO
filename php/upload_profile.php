<?php
/**
 * Upload Profile Picture
 * Handles profile picture uploads and saves to server
 */

header('Content-Type: application/json');

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['profile'])) {
    $location = isset($_POST['location']) ? $_POST['location'] : '';
    
    $file = $_FILES['profile'];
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
    
    // Generate filename - keep as profile.jpg to replace existing
    $extension = pathinfo($file['name'], PATHINFO_EXTENSION);
    $filename = 'profile.' . $extension;
    $targetPath = $uploadDir . $filename;
    
    // Backup old profile picture if exists
    if (file_exists($targetPath)) {
        $backupPath = $uploadDir . 'profile_backup_' . date('Y-m-d_H-i-s') . '.' . $extension;
        copy($targetPath, $backupPath);
    }
    
    // Move uploaded file
    if (move_uploaded_file($file['tmp_name'], $targetPath)) {
        // Save profile picture path to JSON file for persistence
        $dataFile = __DIR__ . '/profile_data.json';
        $profileData = [
            'profilePath' => 'images/' . $filename,
            'uploadedAt' => date('Y-m-d H:i:s'),
            'location' => $location
        ];
        
        file_put_contents($dataFile, json_encode($profileData, JSON_PRETTY_PRINT));
        
        echo json_encode([
            'success' => true, 
            'message' => 'Profile picture uploaded successfully',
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
