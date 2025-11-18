document.addEventListener('DOMContentLoaded', function() {
    // Правильные ответы
    const correctAnswers = {
        1: "ой у лузі червона калина",
        2: "стефанія", 
        3: "маніфест"
    };
    
    // Массив для отслеживания правильных ответов
    const correctAnswersGiven = [false, false, false];
    
    // Получаем все кнопки проверки
    const checkButtons = document.querySelectorAll('.check-btn');
    
    // Добавляем обработчики событий для кнопок
    checkButtons.forEach(button => {
        button.addEventListener('click', function() {
            const videoNumber = this.getAttribute('data-video');
            checkAnswer(videoNumber);
        });
    });
    
    // Функция для проверки ответа
    function checkAnswer(videoNumber) {
        const answerInput = document.getElementById(`answer${videoNumber}`);
        const resultDiv = document.getElementById(`result${videoNumber}`);
        const userAnswer = answerInput.value.trim().toLowerCase();
        
        if (userAnswer === '') {
            resultDiv.textContent = 'Будь ласка, введіть назву пісні';
            resultDiv.className = 'result incorrect';
            return;
        }
        
        // Проверяем ответ с учетом возможных вариантов написания
        if (isAnswerCorrect(userAnswer, correctAnswers[videoNumber])) {
            resultDiv.textContent = 'Правильно! Це ' + getSongName(correctAnswers[videoNumber]);
            resultDiv.className = 'result correct';
            resultDiv.classList.add('success-animation');
            correctAnswersGiven[videoNumber - 1] = true;
            answerInput.disabled = true;
            const checkBtn = document.querySelector(`[data-video="${videoNumber}"]`);
            checkBtn.disabled = true;
            checkBtn.textContent = 'Відповідь прийнято!';
            
            // Убираем анимацию после завершения
            setTimeout(() => {
                resultDiv.classList.remove('success-animation');
            }, 600);
            
        } else {
            resultDiv.textContent = 'Неправильно. Спробуйте ще раз.';
            resultDiv.className = 'result incorrect';
        }
        
        // Проверяем, все ли ответы правильные
        checkAllAnswers();
    }
    
    // Функция для проверки правильности ответа с учетом вариантов
    function isAnswerCorrect(userAnswer, correctAnswer) {
        // Для "Ой у лузі червона калина" принимаем разные варианты
        if (correctAnswer === "ой у лузі червона калина") {
            const acceptedAnswers = [
                "ой у лузі червона калина",
                "червона калина",
                "ой у лузі",
                "в лузі червона калина",
                "ой у лузі червона калина похилилася",
                "червона калина похилилася"
            ];
            return acceptedAnswers.some(answer => userAnswer.includes(answer));
        }
        
        // Для Стефанії
        if (correctAnswer === "стефанія") {
            const acceptedAnswers = [
                "стефанія",
                "stefania",
                "стефанія калуш"
            ];
            return acceptedAnswers.some(answer => userAnswer.includes(answer));
        }
        
        // Для Маніфесту
        if (correctAnswer === "маніфест") {
            const acceptedAnswers = [
                "маніфест",
                "manifest",
                "маніфест тінь сонця",
                "маніфест тінь сонця",
                "тін сонця маніфест",
                "тін сонця manifest"
            ];
            return acceptedAnswers.some(answer => userAnswer.includes(answer));
        }
        
        return userAnswer === correctAnswer;
    }
    
    // Функция для получения правильного названия песни
    function getSongName(key) {
        const songNames = {
            "ой у лузі червона калина": "«Ой у лузі червона калина»",
            "стефанія": "«Стефанія» гурту Kalush",
            "маніфест": "«Маніфест» гурту Тінь Сонця"
        };
        return songNames[key];
    }
    
    // Функция для проверки всех ответов
    function checkAllAnswers() {
        const allCorrect = correctAnswersGiven.every(answer => answer === true);
        
        if (allCorrect) {
            const videoReward = document.getElementById('videoReward');
            
            // Показываем видео-награду
            videoReward.classList.add('reward-revealed');
            
            // Добавляем анимацию появления
            setTimeout(() => {
                videoReward.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    videoReward.style.transform = 'scale(1)';
                }, 300);
            }, 100);
            
            // Прокручиваем страницу к награде
            setTimeout(() => {
                videoReward.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                });
            }, 500);
            
            // Запускаем праздничную анимацию
            celebrateSuccess();
        }
    }
    
    // Функция для праздничной анимации
    function celebrateSuccess() {
        const header = document.querySelector('header');
        header.style.background = 'linear-gradient(to right, #27ae60, #2ecc71)';
        
        // Добавляем конфетти-эффект
        setTimeout(() => {
            header.style.background = 'linear-gradient(to right, #e74c3c, #c0392b)';
        }, 2000);
    }
    
    // Добавляем возможность проверки по нажатию Enter
    document.querySelectorAll('input[type="text"]').forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const videoNumber = this.id.replace('answer', '');
                document.querySelector(`[data-video="${videoNumber}"]`).click();
            }
        });
    });
    
    // Добавляем интерактивность для полей ввода
    document.querySelectorAll('input[type="text"]').forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.parentElement.style.borderColor = '#3498db';
            this.parentElement.parentElement.style.transform = 'translateY(-3px)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.parentElement.style.borderColor = 'transparent';
            this.parentElement.parentElement.style.transform = 'translateY(0)';
        });
    });
});