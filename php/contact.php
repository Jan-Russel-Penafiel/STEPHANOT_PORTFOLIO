<?php
/**
 * Contact Form Processing Script
 * Handles form submission from the E-Portfolio contact form
 * 
 * Author: Stephany R. Artieda
 * Course: BSCPE-3B
 * Subject: Elective 1 - Scripting Languages
 */

// Load Composer's autoloader from the php directory
require __DIR__ . '/vendor/autoload.php';

// Import PHPMailer classes at the top of the file
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

// Initialize variables
$name = $email = $subject = $message = "";
$nameErr = $emailErr = $subjectErr = $messageErr = "";
$success = false;
$errors = array();

// Check if form was submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // Validate Name
    if (empty($_POST["name"])) {
        $nameErr = "Name is required";
        $errors[] = $nameErr;
    } else {
        $name = sanitize_input($_POST["name"]);
        if (strlen($name) < 2) {
            $nameErr = "Name must be at least 2 characters";
            $errors[] = $nameErr;
        } elseif (!preg_match("/^[a-zA-Z-'.\s\p{L}]*$/u", $name)) {
            $nameErr = "Only letters, spaces, and common punctuation allowed";
            $errors[] = $nameErr;
        }
    }
    
    // Validate Email
    if (empty($_POST["email"])) {
        $emailErr = "Email is required";
        $errors[] = $emailErr;
    } else {
        $email = sanitize_input($_POST["email"]);
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $emailErr = "Invalid email format";
            $errors[] = $emailErr;
        }
    }
    
    // Validate Subject
    if (empty($_POST["subject"])) {
        $subjectErr = "Subject is required";
        $errors[] = $subjectErr;
    } else {
        $subject = sanitize_input($_POST["subject"]);
        if (strlen($subject) < 3) {
            $subjectErr = "Subject must be at least 3 characters";
            $errors[] = $subjectErr;
        }
    }
    
    // Validate Message
    if (empty($_POST["message"])) {
        $messageErr = "Message is required";
        $errors[] = $messageErr;
    } else {
        $message = sanitize_input($_POST["message"]);
        if (strlen($message) < 10) {
            $messageErr = "Message must be at least 10 characters";
            $errors[] = $messageErr;
        }
    }
    
    // If no errors, process the form
    if (empty($errors)) {
        // Save to file (since we don't have database configured)
        $success = save_to_file($name, $email, $subject, $message);
        
        // Send email notification using PHPMailer
        send_email($name, $email, $subject, $message);
    }
}

/**
 * Sanitize user input to prevent XSS attacks
 */
function sanitize_input($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}

/**
 * Save form data to a text file
 */
function save_to_file($name, $email, $subject, $message) {
    $filename = "contact_submissions.txt";
    $timestamp = date("Y-m-d H:i:s");
    
    $content = "===== New Contact Form Submission =====\n";
    $content .= "Date: " . $timestamp . "\n";
    $content .= "Name: " . $name . "\n";
    $content .= "Email: " . $email . "\n";
    $content .= "Subject: " . $subject . "\n";
    $content .= "Message: " . $message . "\n";
    $content .= "=======================================\n\n";
    
    // Append to file
    if (file_put_contents($filename, $content, FILE_APPEND | LOCK_EX)) {
        return true;
    } else {
        return false;
    }
}

/**
 * Send email using PHPMailer
 */
function send_email($name, $email, $subject, $message) {
    // Create PHPMailer instance
    $mail = new PHPMailer(true);
    
    try {
        // Server settings
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com'; // Set the SMTP server to send through
        $mail->SMTPAuth   = true;
        $mail->Username   = 'vmctaccollege@gmail.com'; // SMTP username (change this)
        $mail->Password   = 'tqqs fkkh lbuz jbeg';     // SMTP password (use App Password for Gmail)
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;
        
        // Recipients
        $mail->setFrom($email, $name);
        $mail->addAddress('stephanyartieda@sksu.edu.ph', 'Stephany R. Artieda');
        $mail->addReplyTo($email, $name);
        
        // Content
        $mail->isHTML(true);
        $mail->Subject = 'E-Portfolio Contact: ' . $subject;
        
        // HTML email body
        $mail->Body = '
        <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background: #667eea; color: white; padding: 20px; border-radius: 5px 5px 0 0; }
                .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
                .field { margin-bottom: 15px; }
                .label { font-weight: bold; color: #667eea; }
                .value { margin-top: 5px; }
                .footer { background: #333; color: white; padding: 15px; text-align: center; border-radius: 0 0 5px 5px; font-size: 12px; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h2>New Contact Form Submission</h2>
                    <p>You have received a new message from your E-Portfolio contact form.</p>
                </div>
                <div class="content">
                    <div class="field">
                        <div class="label">From:</div>
                        <div class="value">' . htmlspecialchars($name) . '</div>
                    </div>
                    <div class="field">
                        <div class="label">Email:</div>
                        <div class="value">' . htmlspecialchars($email) . '</div>
                    </div>
                    <div class="field">
                        <div class="label">Subject:</div>
                        <div class="value">' . htmlspecialchars($subject) . '</div>
                    </div>
                    <div class="field">
                        <div class="label">Message:</div>
                        <div class="value">' . nl2br(htmlspecialchars($message)) . '</div>
                    </div>
                </div>
                <div class="footer">
                    <p>This email was sent from your E-Portfolio contact form</p>
                </div>
            </div>
        </body>
        </html>
        ';
        
        // Plain text alternative
        $mail->AltBody = "New Contact Form Submission\n\n" .
                        "From: " . $name . "\n" .
                        "Email: " . $email . "\n" .
                        "Subject: " . $subject . "\n\n" .
                        "Message:\n" . $message . "\n\n" .
                        "Date: " . date("F j, Y, g:i a");
        
        $mail->send();
        return true;
    } catch (Exception $e) {
        error_log("Email could not be sent. Mailer Error: {$mail->ErrorInfo}");
        return false;
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Form Result | Stephany R. Artieda</title>
    <link rel="stylesheet" href="../css/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        .result-container {
            max-width: 600px;
            margin: 100px auto;
            padding: 40px;
            background: var(--bg-white);
            border-radius: 15px;
            box-shadow: var(--shadow-lg);
            text-align: center;
        }
        
        .success-message {
            background: #d1fae5;
            color: #065f46;
            padding: 20px;
            border-radius: 10px;
            border-left: 5px solid #10b981;
            margin: 20px 0;
        }
        
        .error-message {
            background: #fee2e2;
            color: #991b1b;
            padding: 20px;
            border-radius: 10px;
            border-left: 5px solid #ef4444;
            margin: 20px 0;
        }
        
        .icon {
            font-size: 4rem;
            margin-bottom: 20px;
        }
        
        .success-icon {
            color: #10b981;
        }
        
        .error-icon {
            color: #ef4444;
        }
        
        .submitted-data {
            background: var(--bg-light);
            padding: 20px;
            border-radius: 10px;
            margin: 20px 0;
            text-align: left;
        }
        
        .submitted-data h3 {
            margin-bottom: 15px;
            color: var(--text-dark);
        }
        
        .data-row {
            padding: 10px 0;
            border-bottom: 1px solid var(--border-color);
        }
        
        .data-row:last-child {
            border-bottom: none;
        }
        
        .data-label {
            font-weight: 600;
            color: var(--text-dark);
        }
        
        .data-value {
            color: var(--text-light);
            margin-top: 5px;
        }
        
        .error-list {
            text-align: left;
            margin: 15px 0;
        }
        
        .error-list li {
            margin: 5px 0;
        }
    </style>
</head>
<body>
    <div class="result-container">
        <?php if ($success && empty($errors)): ?>
            <!-- Success Message -->
            <div class="icon success-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h1>Thank You!</h1>
            <div class="success-message">
                <p><strong>Your message has been received successfully!</strong></p>
                <p>We'll get back to you as soon as possible.</p>
            </div>
            
            <div class="submitted-data">
                <h3>Submitted Information:</h3>
                <div class="data-row">
                    <div class="data-label">Name:</div>
                    <div class="data-value"><?php echo htmlspecialchars($name); ?></div>
                </div>
                <div class="data-row">
                    <div class="data-label">Email:</div>
                    <div class="data-value"><?php echo htmlspecialchars($email); ?></div>
                </div>
                <div class="data-row">
                    <div class="data-label">Subject:</div>
                    <div class="data-value"><?php echo htmlspecialchars($subject); ?></div>
                </div>
                <div class="data-row">
                    <div class="data-label">Message:</div>
                    <div class="data-value"><?php echo nl2br(htmlspecialchars($message)); ?></div>
                </div>
            </div>
            
        <?php elseif (!empty($errors)): ?>
            <!-- Error Message -->
            <div class="icon error-icon">
                <i class="fas fa-exclamation-circle"></i>
            </div>
            <h1>Oops! Something Went Wrong</h1>
            <div class="error-message">
                <p><strong>Please fix the following errors:</strong></p>
                <ul class="error-list">
                    <?php foreach ($errors as $error): ?>
                        <li><?php echo $error; ?></li>
                    <?php endforeach; ?>
                </ul>
            </div>
            
        <?php else: ?>
            <!-- No Form Submission -->
            <div class="icon error-icon">
                <i class="fas fa-info-circle"></i>
            </div>
            <h1>No Form Data</h1>
            <div class="error-message">
                <p>No form data was submitted. Please use the contact form to send a message.</p>
            </div>
        <?php endif; ?>
        
        <a href="../index.html#contact" class="btn btn-primary" style="margin-top: 20px; display: inline-block;">
            <i class="fas fa-arrow-left"></i> Back to Contact Form
        </a>
        
        <a href="../index.html" class="btn btn-secondary" style="margin-top: 20px; display: inline-block;">
            <i class="fas fa-home"></i> Back to Home
        </a>
    </div>
    
    <script>
        // Console log for debugging
        console.log('%c Contact Form Processing ', 
            'background: #667eea; color: white; font-size: 14px; padding: 5px; border-radius: 3px;');
        
        <?php if ($success): ?>
        console.log('%c Form submitted successfully! ', 
            'background: #10b981; color: white; font-size: 12px; padding: 5px;');
        <?php endif; ?>
    </script>
</body>
</html>
