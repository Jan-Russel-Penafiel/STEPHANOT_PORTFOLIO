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
    
    // Apply content changes using DOMDocument for accurate replacement
    $dom = new DOMDocument();
    libxml_use_internal_errors(true);
    @$dom->loadHTML(mb_convert_encoding($html, 'HTML-ENTITIES', 'UTF-8'), LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD);
    libxml_clear_errors();
    
    $xpath = new DOMXPath($dom);
    
    foreach ($changes as $change) {
        $editId = $change['editId'];
        $newContent = $change['content'];
        
        // Find the element with this data-edit-id - escape for XPath
        $escapedId = str_replace("'", "\\'", $editId);
        $nodes = $xpath->query("//*[@data-edit-id='" . $escapedId . "']");
        
        if ($nodes->length > 0) {
            /** @var DOMElement $node */
            $node = $nodes->item(0);
            
            // CRITICAL: Remove ALL existing child nodes first to prevent duplication
            while ($node->hasChildNodes()) {
                $node->removeChild($node->firstChild);
            }
            
            // Create a document fragment to hold the new content
            $fragment = $dom->createDocumentFragment();
            
            // Append the raw HTML - fragment will parse it correctly
            $success = @$fragment->appendXML(mb_convert_encoding($newContent, 'HTML-ENTITIES', 'UTF-8'));
            
            if ($success) {
                // Successfully parsed as XML/HTML, append the fragment
                $node->appendChild($fragment);
            } else {
                // Fallback: treat as plain text or try alternative parsing
                libxml_use_internal_errors(true);
                $tempDoc = new DOMDocument();
                $wrapped = '<?xml encoding="UTF-8"><div>' . $newContent . '</div>';
                @$tempDoc->loadHTML($wrapped, LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD);
                libxml_clear_errors();
                
                $tempDiv = $tempDoc->getElementsByTagName('div')->item(0);
                if ($tempDiv && $tempDiv->hasChildNodes()) {
                    foreach ($tempDiv->childNodes as $childNode) {
                        $importedNode = $dom->importNode($childNode, true);
                        $node->appendChild($importedNode);
                    }
                }
            }
        }
    }
    
    $newHtml = $dom->saveHTML();
    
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
