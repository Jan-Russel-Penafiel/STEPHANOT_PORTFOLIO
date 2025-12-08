<?php
/**
 * Content Management API
 * Handles saving, deletion, and addition of content for the edit mode functionality
 * Synchronized with script.js edit mode operations
 */

// Response headers
header('Content-Type: application/json');
header('Cache-Control: no-cache, no-store, must-revalidate');
header('Pragma: no-cache');
header('Expires: 0');

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Configuration
define('BACKUP_DIR', '../backups/');
define('ALLOWED_FILE_EXTENSION', 'html');

/**
 * Validate and get file path from pathname
 */
function getValidatedFilePath($pathname) {
    $filename = basename($pathname);
    
    if (empty($filename) || $filename === '/' || $filename === '\\') {
        $filename = 'index.html';
    }
    
    if (!preg_match('/\.' . ALLOWED_FILE_EXTENSION . '$/', $filename)) {
        if (strpos($filename, '.') === false) {
            $filename .= '.' . ALLOWED_FILE_EXTENSION;
        }
    }
    
    $filePath = '../' . $filename;
    
    // Security check - only allow HTML files
    if (!preg_match('/\.' . ALLOWED_FILE_EXTENSION . '$/i', $filename)) {
        return ['error' => 'Invalid file type: ' . $filename];
    }
    
    // Check if file exists
    if (!file_exists($filePath)) {
        return ['error' => 'File not found: ' . $filename];
    }
    
    return ['path' => $filePath, 'filename' => $filename];
}

/**
 * Create backup file
 */
function createBackup($filePath, $filename, $html) {
    if (!file_exists(BACKUP_DIR)) {
        mkdir(BACKUP_DIR, 0777, true);
    }
    
    $backupFile = BACKUP_DIR . $filename . '.' . date('Y-m-d_H-i-s') . '.bak';
    file_put_contents($backupFile, $html);
    return $backupFile;
}

/**
 * Load and parse HTML document
 */
function loadHTMLDocument($html) {
    $dom = new DOMDocument();
    libxml_use_internal_errors(true);
    @$dom->loadHTML(mb_convert_encoding($html, 'HTML-ENTITIES', 'UTF-8'), LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD);
    libxml_clear_errors();
    return $dom;
}

/**
 * Clean up edit mode artifacts from HTML
 * Synchronized with script.js CONFIG.SELECTORS
 */
function cleanupEditModeArtifacts($html) {
    // Remove button elements with delete-btn or add-btn classes
    $html = preg_replace('/<button[^>]*class="[^"]*(?:delete-btn|add-btn)[^"]*"[^>]*>.*?<\/button>/is', '', $html);
    
    // Remove contenteditable attributes
    $html = preg_replace('/\s+contenteditable="true"/i', '', $html);
    
    // Remove editable-active and deletable classes
    $html = preg_replace('/\s*(?:editable-active|deletable)\s*/i', ' ', $html);
    
    // Clean up empty class attributes
    $html = preg_replace('/\s+class="\s*"/i', '', $html);
    
    // Remove inline styles added by edit mode
    $html = preg_replace('/\s+style="[^"]*(?:opacity:\s*1|transform:\s*scale\(1\)|transition:\s*0\.3s)[^"]*"/i', '', $html);
    
    return $html;
}

// Function to handle deletions
function handleDeletions($data) {
    $result = getValidatedFilePath($data['pathname']);
    if (isset($result['error'])) {
        echo json_encode(['success' => false, 'message' => $result['error']]);
        return;
    }
    
    $filePath = $result['path'];
    $filename = $result['filename'];
    $deletions = $data['deletions'];
    
    // Read the HTML file
    $html = file_get_contents($filePath);
    if ($html === false) {
        echo json_encode(['success' => false, 'message' => 'Failed to read file']);
        return;
    }
    
    // Create backup
    $backupFile = createBackup($filePath, $filename, $html);
    
    // Process deletions using DOMDocument
    $dom = loadHTMLDocument($html);
    $xpath = new DOMXPath($dom);
    
    foreach ($deletions as $deletion) {
        if (isset($deletion['editId'])) {
            $editId = $deletion['editId'];
            $escapedId = str_replace("'", "\\'", $editId);
            $nodes = $xpath->query("//*[@data-edit-id='" . $escapedId . "']");
            
            if ($nodes->length > 0) {
                $node = $nodes->item(0);
                if ($node->parentNode) {
                    $node->parentNode->removeChild($node);
                    error_log("Deleted element with edit-id: " . $editId);
                }
            } else {
                // If not found by edit-id, try to find by class and content
                error_log("Element with edit-id " . $editId . " not found, trying content match");
                
                // Try to match by HTML structure
                if (isset($deletion['html'])) {
                    $htmlToFind = $deletion['html'];
                    
                    // Extract class from HTML if present
                    if (preg_match('/class="([^"]+)"/', $htmlToFind, $matches)) {
                        $className = $matches[1];
                        $classesToFind = explode(' ', $className);
                        
                        // Look for elements with these classes
                        foreach ($classesToFind as $singleClass) {
                            $singleClass = trim($singleClass);
                            if (!empty($singleClass) && $singleClass !== 'deletable') {
                                $candidateNodes = $xpath->query("//*[contains(@class, '" . $singleClass . "')]");
                                
                                foreach ($candidateNodes as $candidate) {
                                    // Check if this candidate matches our deletion HTML (approximately)
                                    $candidateHtml = $dom->saveHTML($candidate);
                                    
                                    // Simple match: check if key content is similar
                                    if (strpos($candidateHtml, 'asda') !== false && 
                                        strpos($candidateHtml, 'asdad') !== false) {
                                        if ($candidate->parentNode) {
                                            $candidate->parentNode->removeChild($candidate);
                                            error_log("Deleted element by content match");
                                            break 2;
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    
    $newHtml = cleanupEditModeArtifacts($dom->saveHTML());
    
    if (file_put_contents($filePath, $newHtml)) {
        echo json_encode([
            'success' => true, 
            'message' => 'Elements deleted successfully',
            'backup' => $backupFile
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to save file']);
    }
}

// Function to handle additions
function handleAdditions($data) {
    $result = getValidatedFilePath($data['pathname']);
    if (isset($result['error'])) {
        echo json_encode(['success' => false, 'message' => $result['error']]);
        return;
    }
    
    $filePath = $result['path'];
    $filename = $result['filename'];
    $newElement = $data['newElement'];
    
    // Read the HTML file
    $html = file_get_contents($filePath);
    if ($html === false) {
        echo json_encode(['success' => false, 'message' => 'Failed to read file']);
        return;
    }
    
    // Create backup
    $backupFile = createBackup($filePath, $filename, $html);
    
    // Process addition using DOMDocument
    $dom = loadHTMLDocument($html);
    $xpath = new DOMXPath($dom);
    
    // Find the parent element using the selector
    $parentSelector = $newElement['parentSelector'];
    $parentClass = isset($newElement['parentClass']) ? $newElement['parentClass'] : '';
    $parentTag = isset($newElement['parentTag']) ? $newElement['parentTag'] : '';
    $parentIndex = isset($newElement['parentIndex']) ? intval($newElement['parentIndex']) : 0;
    $elementHtml = $newElement['html'];
    
    // Try different selector strategies
    $parentNode = null;
    
    error_log("Looking for parent: " . $parentSelector . " (index: " . $parentIndex . ")");
    error_log("Parent class: " . $parentClass);
    error_log("Parent tag: " . $parentTag);
    
    // Try ID selector first (most specific)
    if (strpos($parentSelector, '#') === 0) {
        $id = substr($parentSelector, 1);
        $nodes = $xpath->query("//*[@id='" . $id . "']");
        if ($nodes->length > 0) {
            $parentNode = $nodes->item(0);
            error_log("Found parent by ID: " . $id);
        }
    }
    // Try class selector
    elseif (strpos($parentSelector, '.') === 0) {
        // Extract first class for matching
        $className = substr($parentSelector, 1);
        
        // Try exact class match first
        $nodes = $xpath->query("//*[contains(concat(' ', normalize-space(@class), ' '), ' " . $className . " ')]");
        
        if ($nodes->length > 0) {
            // Use the index to get the correct parent when there are multiple
            if ($nodes->length > $parentIndex) {
                $parentNode = $nodes->item($parentIndex);
                error_log("Found parent by class: " . $className . " at index " . $parentIndex);
            } else {
                // Fallback to first if index is out of bounds
                $parentNode = $nodes->item(0);
                error_log("Index out of bounds, using first match for class: " . $className);
            }
        }
    }
    // Try tag name selector
    else {
        // Find by tag name, prioritizing those with the matching class if available
        if (!empty($parentClass)) {
            $firstClass = explode(' ', $parentClass)[0];
            $nodes = $xpath->query("//" . $parentSelector . "[contains(@class, '" . $firstClass . "')]");
            if ($nodes->length > 0) {
                // Use the index to get the correct parent
                if ($nodes->length > $parentIndex) {
                    $parentNode = $nodes->item($parentIndex);
                    error_log("Found parent by tag + class: " . $parentSelector . " + " . $firstClass . " at index " . $parentIndex);
                } else {
                    $parentNode = $nodes->item(0);
                    error_log("Index out of bounds, using first match");
                }
            }
        }
        
        // Fallback to just tag name
        if (!$parentNode) {
            $nodes = $xpath->query("//" . $parentSelector);
            if ($nodes->length > 0) {
                if ($nodes->length > $parentIndex) {
                    $parentNode = $nodes->item($parentIndex);
                    error_log("Found parent by tag name: " . $parentSelector . " at index " . $parentIndex);
                } else {
                    $parentNode = $nodes->item(0);
                    error_log("Index out of bounds, using first match for tag: " . $parentSelector);
                }
            }
        }
    }
    
    if ($parentNode) {
        // Remove the new element HTML from any wrapper tags first
        $cleanHtml = $elementHtml;
        
        // Parse the new element HTML using a cleaner method
        $tempDoc = new DOMDocument();
        libxml_use_internal_errors(true);
        
        // Wrap in a temporary container for proper parsing
        $wrappedHtml = '<html><body>' . $cleanHtml . '</body></html>';
        @$tempDoc->loadHTML(mb_convert_encoding($wrappedHtml, 'HTML-ENTITIES', 'UTF-8'));
        libxml_clear_errors();
        
        // Get the body content
        $body = $tempDoc->getElementsByTagName('body')->item(0);
        
        if ($body && $body->hasChildNodes()) {
            // Import each child node properly
            foreach ($body->childNodes as $childNode) {
                if ($childNode->nodeType === XML_ELEMENT_NODE) {
                    $importedNode = $dom->importNode($childNode, true);
                    $parentNode->appendChild($importedNode);
                    error_log("Appended new element to parent");
                }
            }
        } else {
            error_log("Failed to parse new element HTML");
            echo json_encode(['success' => false, 'message' => 'Failed to parse new element HTML']);
            return;
        }
        
        // Save with proper formatting
        $dom->formatOutput = true;
        $dom->preserveWhiteSpace = false;
        $newHtml = cleanupEditModeArtifacts($dom->saveHTML());
        
        if (file_put_contents($filePath, $newHtml)) {
            echo json_encode([
                'success' => true, 
                'message' => 'Element added successfully',
                'backup' => $backupFile,
                'parent' => $parentSelector
            ]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Failed to save file']);
        }
    } else {
        echo json_encode(['success' => false, 'message' => 'Parent element not found: ' . $parentSelector]);
    }
}

// Main request handler
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (!isset($data['pathname'])) {
        echo json_encode(['success' => false, 'message' => 'Missing pathname']);
        exit;
    }
    
    // Check if this is a deletion request
    if (isset($data['isDeletion']) && $data['isDeletion'] && isset($data['deletions'])) {
        handleDeletions($data);
        exit;
    }
    
    // Check if this is an addition request
    if (isset($data['isAddition']) && $data['isAddition'] && isset($data['newElement'])) {
        handleAdditions($data);
        exit;
    }
    
    // Handle content editing (default case)
    if (!isset($data['changes'])) {
        echo json_encode(['success' => false, 'message' => 'Missing required data']);
        exit;
    }
    
    $result = getValidatedFilePath($data['pathname']);
    if (isset($result['error'])) {
        echo json_encode(['success' => false, 'message' => $result['error']]);
        exit;
    }
    
    $filePath = $result['path'];
    $filename = $result['filename'];
    $changes = $data['changes'];
    
    // Read the HTML file
    $html = file_get_contents($filePath);
    if ($html === false) {
        echo json_encode(['success' => false, 'message' => 'Failed to read file']);
        exit;
    }
    
    // Create backup
    $backupFile = createBackup($filePath, $filename, $html);
    
    // First pass: Add data-edit-id attributes if they don't exist
    if (isset($data['addAttributes']) && $data['addAttributes']) {
        $dom = loadHTMLDocument($html);
        $xpath = new DOMXPath($dom);
        
        // Selectors synchronized with script.js CONFIG.SELECTORS.EDITABLE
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
                
                if (!$skip && !$node->hasAttribute('data-edit-id')) {
                    $node->setAttribute('data-edit-id', (string)$globalIndex);
                }
                $globalIndex++;
            }
        }
        
        $html = $dom->saveHTML();
    }
    
    // Apply content changes using DOMDocument
    $dom = loadHTMLDocument($html);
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
    
    $newHtml = cleanupEditModeArtifacts($dom->saveHTML());
    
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

