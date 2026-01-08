<?php
session_start();
include 'db.php';

if (isset($_POST['product_id'])) {
    $product_id = $_POST['product_id'];

    if (!isset($_SESSION['cart'])) {
        $_SESSION['cart'] = array();
    }

    if (isset($_SESSION['cart'][$product_id])) {
        $_SESSION['cart'][$product_id]++;
    } else {
        $_SESSION['cart'][$product_id] = 1;
    }

    echo json_encode(['status' => 'success', 'message' => 'تمت الإضافة إلى السلة']);
} else {
    echo json_encode(['status' => 'error', 'message' => 'لم يتم تحديد المنتج']);
}
?>
