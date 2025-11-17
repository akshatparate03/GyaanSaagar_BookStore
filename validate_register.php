<?php
// validate_register.php - Registration Validation Script

header('Content-Type: application/json');

// Get POST data
$email = $_POST['email'] ?? '';
$fullname = $_POST['fullname'] ?? '';
$password = $_POST['password'] ?? '';

$errors = [];

// Email validation - Gmail only
if (empty($email)) {
    $errors['email'] = "Email is required";
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = "Invalid email format";
} elseif (!preg_match('/^[a-zA-Z0-9._-]+@gmail\.com$/', $email)) {
    $errors['email'] = "Please enter a valid Gmail address";
}

// Full Name validation - Only alphabets and spaces
if (empty($fullname)) {
    $errors['fullname'] = "Full name is required";
} elseif (!preg_match('/^[a-zA-Z\s]+$/', $fullname)) {
    $errors['fullname'] = "Full name must contain only letters and spaces";
}

// Password validation
if (empty($password)) {
    $errors['password'] = "Password is required";
} else {
    // Check password rules
    if (strlen($password) < 8) {
        $errors['password'] = "Password must be at least 8 characters";
    } elseif (!preg_match('/[a-z]/', $password)) {
        $errors['password'] = "Password must contain at least one lowercase letter";
    } elseif (!preg_match('/[A-Z]/', $password)) {
        $errors['password'] = "Password must contain at least one uppercase letter";
    } elseif (!preg_match('/[0-9]/', $password)) {
        $errors['password'] = "Password must contain at least one number";
    } elseif (!preg_match('/[!@#$%^&*()_+\-=\[\]{};:\'"\\|,.<>\/?]/', $password)) {
        $errors['password'] = "Password must contain at least one special character";
    }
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