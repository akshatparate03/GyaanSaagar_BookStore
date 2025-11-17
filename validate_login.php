<?php
// validate_login.php - Login Validation Script

header('Content-Type: application/json');

// Get POST data
$email = $_POST['email'] ?? '';
$password = $_POST['password'] ?? '';

$errors = [];

// Email validation
if (empty($email)) {
    $errors['email'] = "Email is required";
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = "Invalid email format";
}

// Password validation
if (empty($password)) {
    $errors['password'] = "Password is required";
} elseif (strlen($password) < 8) {
    $errors['password'] = "Password must be at least 8 characters";
}

// Return response
if (empty($errors)) {
    echo json_encode([
        'success' => true,
        'message' => 'Validation successful'
    ]);
} else {
    echo json_encode([
        'success' => false,
        'errors' => $errors
    ]);
}
?>