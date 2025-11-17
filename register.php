<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $con = mysqli_connect("localhost", "root", "", "gyaansaagar");

    if (!$con) die("Connection Failed");

    $name  = $_POST['name'];
    $email = $_POST['email'];
    $pass  = $_POST['password'];
    $mob   = $_POST['mobile'];

    $q = "INSERT INTO users(name,email,password,mobile) VALUES('$name','$email','$pass','$mob')";
    
    if (mysqli_query($con, $q))
        echo "Registration Successful!";
    else
        echo "Error: " . mysqli_error($con);

    mysqli_close($con);
}
?>

<html>
<body>
<h3>User Registration</h3>

<form method="post">
    <input type="text" name="name" placeholder="Name" required><br><br>
    <input type="email" name="email" placeholder="Email" required><br><br>
    <input type="password" name="password" placeholder="Password" required><br><br>
    <input type="text" name="mobile" placeholder="Mobile No." required><br><br>
    <button type="submit">Register</button>
</form>

</body>
</html>
