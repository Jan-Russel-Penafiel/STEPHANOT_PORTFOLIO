<?php
header('Content-Type: application/json');

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (!isset($data['pathname']) || !isset($data['changes'])) {
        echo json_encode(['success' => false, 'message' => 'Missing required data']);
        exit;
    }
    
    $pathname = $data['pathname'];
    $changes = $data['changes'];
    
    // Convert pathname to actual file path
    $filename = basename($pathname);
    if (empty($filename) || $filename === '/') {
        $filename = 'index.html';
    }
    
    $filePath = '../' . $filename;
    
    // Security check - only allow HTML files
    if (!preg_match('/\.html$/', $filename)) {
        echo json_encode(['success' => false, 'message' => 'Invalid file type']);
        exit;
    }
    
    // Check if file exists
    if (!file_exists($filePath)) {
        echo json_encode(['success' => false, 'message' => 'File not found: ' . $filename]);
        exit;
    }
    
    // Read the HTML file
    $html = file_get_contents($filePath);
    
    if ($html === false) {
        echo json_encode(['success' => false, 'message' => 'Failed to read file']);
        exit;
    }
    
    // Create backup
    $backupPath = '../backups/';
    if (!file_exists($backupPath)) {
        mkdir($backupPath, 0777, true);
    }
    
    $backupFile = $backupPath . $filename . '.' . date('Y-m-d_H-i-s') . '.bak';
    file_put_contents($backupFile, $html);
    
    // First pass: Add data-edit-id attributes if they don't exist
    if (isset($data['addAttributes']) && $data['addAttributes']) {
        $dom = new DOMDocument();
        libxml_use_internal_errors(true);
        @$dom->loadHTML(mb_convert_encoding($html, 'HTML-ENTITIES', 'UTF-8'), LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD);
        libxml_clear_errors();
        
        $xpath = new DOMXPath($dom);
        
        // Same selectors as JavaScript
        $editableSelectors = [
            '//h1', '//h2', '//h3', '//h4', '//h5', '//h6', 
            '//p', '//li', '//td'
        ];
        
        $globalIndex = 0;
        foreach ($editableSelectors as $selector) {
            $nodes = $xpath->query($selector);
            foreach ($nodes as $node) {
                /** @var DOMElement $node */
                // Skip navbar, footer, etc. (same logic as JavaScript)
                $skip = false;
                
                // Check if element or any parent has excluded classes
                /** @var DOMNode|null $currentNode */
                /** @var DOMNode|null $currentNode */
                $currentNode = $node;
                while ($currentNode !== null && $currentNode->nodeType === XML_ELEMENT_NODE) {
                    /** @var DOMElement $currentNode */
                    if ($currentNode->hasAttribute('class')) {
                        $classes = $currentNode->getAttribute('class');
                        if (strpos($classes, 'navbar') !== false || 
                            strpos($classes, 'footer') !== false || 
                            strpos($classes, 'back-to-top') !== false ||
                            strpos($classes, 'tech-tag') !== false ||
                            strpos($classes, 'dot') !== false) {
                            $skip = true;
                            break;
                        }
                    }
                    $currentNode = $currentNode->parentNode;
                }
                
                if (!$skip) {
                    if (!$node->hasAttribute('data-edit-id')) {
                        $node->setAttribute('data-edit-id', (string)$globalIndex);
                    }
                    $globalIndex++;
                }
            }
        }
        
        $html = $dom->saveHTML();
    }
    
    // Second pass: Apply content changes using regex
    $modifiedHtml = $html;
    
    foreach ($changes as $change) {
        $editId = $change['editId'];
        $newContent = $change['content'];
        
        // Pattern to find elements with the data-edit-id attribute
        $pattern = '/(<[^>]*\sdata-edit-id=["\']' . preg_quote($editId, '/') . '["\'][^>]*>)(.*?)(<\/[^>]+>)/is';
        
        if (preg_match($pattern, $modifiedHtml)) {
            // Replace the content between tags
            $modifiedHtml = preg_replace($pattern, '$1' . $newContent . '$3', $modifiedHtml, 1);
        }
    }
    
    $newHtml = $modifiedHtml;
    
    if (file_put_contents($filePath, $newHtml)) {
        echo json_encode([
            'success' => true, 
            'message' => 'Content saved successfully',
            'backup' => $backupFile
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to save file']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
?>
