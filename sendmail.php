<?php
header('Content-Type: application/json');

$to = 'Bethelhemzebenu@gmail.com';

function clean($v) {
    return trim(str_replace(["\r", "\n"], ' ', strip_tags($v ?? '')));
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request.']); exit;
}

// spam trap
if (!empty($_POST['website'])) {
    echo json_encode(['success' => true, 'message' => 'Thank you!']); exit;
}

$name    = clean($_POST['name'] ?? '');
$phone   = clean($_POST['phone'] ?? '');
$email   = clean($_POST['email'] ?? '');
$type    = clean($_POST['subject'] ?? '');
$guests  = clean($_POST['guests'] ?? '');
$date    = clean($_POST['event_date'] ?? '');
$message = trim(strip_tags($_POST['message'] ?? ''));

if (!$name || !$phone || !$type || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Please fill in all required fields correctly.']); exit;
}

$subject = "New Event Inquiry: $type - $name";

$body  = "You have a new event inquiry.\n\n";
$body .= "Name:        $name\n";
$body .= "Phone:       $phone\n";
$body .= "Email:       $email\n";
$body .= "Event Type:  $type\n";
$body .= "Guests:      " . ($guests ?: '-') . "\n";
$body .= "Event Date:  " . ($date ?: '-') . "\n\n";
$body .= "Message:\n$message\n";

// IMPORTANT: replace yourdomain.com with your real website domain
$headers  = "From: Website <no-reply@yourdomain.com>\r\n";
$headers .= "Reply-To: $name <$email>\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

if (mail($to, $subject, $body, $headers)) {
    echo json_encode(['success' => true, 'message' => 'Thank you! We received your inquiry and will contact you soon.']);
} else {
    echo json_encode(['success' => false, 'message' => 'Sorry, we could not send your message. Please try again later.']);
}