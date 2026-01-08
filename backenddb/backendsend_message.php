<?php
if($_SERVER['REQUEST_METHOD'] == "POST") {
    $name = $_POST['name'];
    $email = $_POST['email'];
    $message = $_POST['message'];

    // تخزين الرسالة في ملف أو قاعدة بيانات
    $file = fopen("messages.txt", "a");
    fwrite($file, "الاسم: $name\nالبريد: $email\nالرسالة: $message\n-------------------\n");
    fclose($file);

    echo "<p>تم إرسال الرسالة بنجاح!</p>";
    echo "<a href='../contact.html'>عودة للنموذج</a>";
}
?>
