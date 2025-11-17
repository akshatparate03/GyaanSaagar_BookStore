<?php
// ---- Database Connection ----
$con = mysqli_connect("localhost", "root", "", "gyaansaagar");

if (!$con) {
    die("Connection Failed: " . mysqli_connect_error());
}

// ---- Fetch Data ----
$result = mysqli_query($con, "SELECT * FROM users");
?>

<html>
<body>
<h3>Users Table</h3>

<table border="1" cellpadding="5">
<tr>
    <th>ID</th><th>Name</th><th>Email</th><th>Password</th>
</tr>

<?php
while ($row = mysqli_fetch_assoc($result)) {
    echo "<tr>
            <td>{$row['id']}</td>
            <td>{$row['name']}</td>
            <td>{$row['email']}</td>
            <td>{$row['password']}</td>
          </tr>";
}
?>

</table>

</body>
</html>

<?php mysqli_close($con); ?>
