<?php
date_default_timezone_set('Europe/Chisinau');

$total = 10;
$score = 0;

for ($i = 1; $i <= $total; $i++) {
    if (isset($_POST["q$i"])) {
        $score += intval($_POST["q$i"]);
    }
}

$percent = intval(($score / $total) * 100);

if ($percent == 100) {
    $message = "Идеально! Вы эксперт по Китаю!";
} elseif ($percent >= 70) {
    $message = "Очень хороший результат!";
} elseif ($percent >= 40) {
    $message = "Неплохо, но стоит повторить материал.";
} else {
    $message = "Попробуйте ещё раз.";
}

$file = fopen("results.txt", "a");
fwrite($file, date("Y-m-d H:i:s") . " | score: $score/$total\n");
fclose($file);
?>

<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<title>Результат теста</title>
<link rel="stylesheet" href="../style.css">
</head>

<body class="index">

<div class="page">

<div class="header">
<img src="../images/china_flag.jpg" alt="Флаг Китая">
<img src="../images/china_main.jpg" alt="Китай">
</div>

<div class="main">

<div class="menu">
<h3>Содержание</h3>
<ul>
<li><a href="../index.html">Главная</a></li>
<li><a href="../history.html">История</a></li>
<li><a href="../culture.html">Культура</a></li>
<li><a href="../economy.html">Экономика</a></li>
<li><a href="../map.html">Карта Китая</a></li>
<li><a href="../test.html">Тест</a></li>
</ul>
</div>

<div class="content" style="max-width:600px; margin:0 auto; text-align:center;">

    <h2>Результат теста</h2>

    <p class="visible" style="margin:10px 0;">
        Правильных ответов: <?php echo $score; ?> из 10
    </p>
    <p class="visible" style="margin:10px 0;">
        Процент: <?php echo $percent; ?>%
    </p>

    <h3 class="animate" style="margin:20px 0;">
        <?php echo $message; ?>
    </h3>

    <div style="margin-top:20px;">
        <a href="../test.html">
            <button>Пройти тест снова</button>
        </a>
    </div>

</div>

</div>

</div>

</body>
</html>
