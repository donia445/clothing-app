<?php
$host = "localhost";
$user = "root"; // اسم المستخدم في MySQL
$pass = ""; // كلمة المرور (عادة فارغة في XAMPP)
$db = "shop_db";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("فشل الاتصال بقاعدة البيانات: " . $conn->connect_error);
}
?>