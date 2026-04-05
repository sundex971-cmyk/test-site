function showResult() {

    let totalQuestions = 10;
    let score = 0;

    for (let i = 1; i <= totalQuestions; i++) {
        let answers = document.getElementsByName("q" + i);
        let answered = false;

        for (let answer of answers) {
            if (answer.checked) {
                score += parseInt(answer.value);
                answered = true;
            }
        }

        if (!answered) {
            alert("Ответьте на все вопросы!");
            return;
        }
    }

    let percent = intMath.round((score / totalQuestions) * 100);
    let resultBlock = document.getElementById("result");

    let message = "";

    if (percent === 100) {
        message = "Идеально! Вы эксперт по Китаю!";
    } 
    else if (percent >= 70) {
        message = "Очень хороший результат!";
    } 
    else if (percent >= 40) {
        message = "Неплохо, но стоит повторить материал.";
    } 
    else {
        message = "Попробуйте ещё раз.";
    }

    resultBlock.innerHTML = 
        "Правильных ответов: " + score + " из 10<br>" +
        "Процент: " + percent + "%<br><br>" +
        message;

    resultBlock.classList.add("show");;
}

function resetFeedback() {
    for (let i = 1; i <= 10; i++) {

        let feedback = document.getElementById("feedback" + i);
        feedback.innerHTML = "";

        let answers = document.getElementsByName("q" + i);

        for (let ans of answers) {
            ans.disabled = false;
            ans.parentElement.classList.remove("correct", "wrong");
        }
    }
}

function validateForm() {
    let totalQuestions = 10;

    for (let i = 1; i <= totalQuestions; i++) {
        let answers = document.getElementsByName("q" + i);
        let answered = false;

        for (let answer of answers) {
            if (answer.checked) {
                answered = true;
            }
        }

        if (!answered) {
            alert("Ответьте на все вопросы перед отправкой!");
            return false;
        }
    }

    return true;
}

const explanations = {
    1: "Пекин — столица Китая.",
    2: "Население Китая около 1.4 млрд.",
    3: "Стена строилась для защиты.",
    4: "Юань — валюта Китая.",
    5: "Янцзы — самая длинная река.",
    6: "Конфуций — философ Китая.",
    7: "Китай — социалистическое государство.",
    8: "Бумага изобретена в Китае.",
    9: "Шанхай — крупнейший город.",
    10: "Китай находится в Восточной Азии."
};

function checkAnswer(q, element) {

    let feedback = document.getElementById("feedback" + q);
    let answers = document.getElementsByName("q" + q);

    // блокируем все варианты
    for (let ans of answers) {
        ans.disabled = true;
    }

    for (let ans of answers) {

        // подсветка правильного
        if (ans.value == "1") {
            ans.parentElement.classList.add("correct");
        }

        // подсветка выбранного неправильного
        if (ans === element && element.value == "0") {
            ans.parentElement.classList.add("wrong");
        }
    }

    // текст
    if (element.value == "1") {
        feedback.innerHTML = "✅ Правильно! " + explanations[q];
        feedback.style.color = "green";
    } else {
        feedback.innerHTML = "❌ Неправильно. " + explanations[q];
        feedback.style.color = "red";
    }
}