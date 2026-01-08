<?php
session_start();
include 'db.php';
?>

<!DOCTYPE html>
<html lang="ar">
<head>
    <meta charset="UTF-8">
    <title>السلة</title>
    <link rel="stylesheet" href="../css/style.css">
</head>
<body>
    <h1>سلة مشترياتك</h1>
    <?php
    if(isset($_SESSION['cart']) && !empty($_SESSION['cart'])) {
        echo "<ul>";
        foreach($_SESSION['cart'] as $product_id => $quantity) {
            echo "<li>المنتج رقم $product_id - الكمية: $quantity</li>";
        }
        echo "</ul>";
    } else {
        echo "<p>السلة فارغة</p>";
    }
    ?>
    <a href="../index.html">العودة للمتجر</a>
</body>
</html>