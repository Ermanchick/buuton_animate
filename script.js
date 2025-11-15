// === ПОЛУЧАЕМ ДОСТУП К КНОПКЕ ИЗ HTML ===
// Аналогично: Button button = FindControl("ButtonAnimate") as Button;
const button = document.getElementById('ButtonAnimate');

// === НАСТРАИВАЕМ ОБРАБОТЧИК СОБЫТИЯ КЛИКА ===
// Похоже на: button.Click += OnButtonClick;
button.addEventListener('click', function(event) {
    // event - содержит информацию о событии, как EventArgs в C#
    
    // Выводим сообщение в консоль (аналог Console.WriteLine)
    console.log('Кнопка была нажата!');
    
    // === СБРАСЫВАЕМ АНИМАЦИЮ ДЛЯ ПОВТОРНОГО ЗАПУСКА ===
    // Удаляем класс анимации (если он был добавлен ранее)
    // Похоже на: button.CssClass = button.CssClass.Replace("shake-animation", "");
    button.classList.remove('shake-animation');
    
    // === ПРИНУДИТЕЛЬНЫЙ СБРОС АНИМАЦИИ ===
    // Заставляем браузер перерисовать элемент
    // Это как вызвать button.Refresh() или button.Invalidate() в C#
    void button.offsetWidth;
    
    // === ЗАПУСКАЕМ АНИМАЦИЮ ===
    // Добавляем класс с анимацией обратно
    // Похоже на: button.CssClass += " shake-animation";
    button.classList.add('shake-animation');
    
    // === ПОДПИСЫВАЕМСЯ НА СОБЫТИЕ ЗАВЕРШЕНИЯ АНИМАЦИИ ===
    // Как в C#: button.AnimationEnd += removeAnimationClass;
    button.addEventListener('animationend', removeAnimationClass);
});

// === ДОБАВЛЯЕМ ПОДДЕРЖКУ КЛАВИАТУРЫ ===
// Обработчик нажатия клавиш (как KeyDown в WinForms)
button.addEventListener('keydown', function(event) {
    // event.key - какая клавиша нажата (аналог e.KeyCode в C#)
    
    // Проверяем нажатие Enter или Пробела
    if (event.key === 'Enter' || event.key === ' ') {
        // Отменяем стандартное поведение браузера
        // Как e.Handled = true в C# для отмены действия по умолчанию
        event.preventDefault();
        
        // Программно вызываем клик по кнопке
        // Аналогично: button.PerformClick();
        button.click();
    }
});

// === ОБРАБОТЧИК ПОЛУЧЕНИЯ ФОКУСА ===
// Похоже на: button.GotFocus += OnButtonGotFocus;
button.addEventListener('focus', function() {
    console.log('Кнопка получила фокус (можно управлять с клавиатуры)');
});

// === ОБРАБОТЧИК ПОТЕРИ ФОКУСА ===
// Похоже на: button.LostFocus += OnButtonLostFocus;
button.addEventListener('blur', function() {
    console.log('Кнопка потеряла фокус');
});

// === СООБЩЕНИЕ ПРИ ЗАГРУЗКЕ СКРИПТА ===
// Аналог: Console.WriteLine("Скрипт загружен и готов!");
console.log('Скрипт анимации кнопки успешно загружен и готов к работе!');

/*
ПЕРЕВОД ТЕРМИНОВ ДЛЯ C# РАЗРАБОТЧИКА:

DOM (Document Object Model) = Дерево элементов на странице
    Аналогично: ControlCollection в WinForms или VisualTree в WPF

element = Элемент управления (как Button, TextBox в C#)
event = Событие (как EventArgs в C#)
addEventListener = Подписка на событие (+= в C#)
removeEventListener = Отписка от события (-= в C#)
classList = Коллекция CSS-классов элемента
console.log = Вывод в консоль (Console.WriteLine)

ПРИНЦИП РАБОТЫ СКРИПТА:
1. Находим кнопку по ID (как FindControl в ASP.NET)
2. Вешаем обработчик клика (как button.Click += ...)
3. При клике: сбрасываем анимацию и запускаем заново
4. Добавляем поддержку клавиатуры (обработка Enter/Space)
5. Убираем анимацию после её завершения

ЭТО КАК ЕСЛИ БЫ В C#:
button.Click += (s, e) => {
    button.CssClass = button.CssClass.Replace("animate", "");
    button.Refresh();
    button.CssClass += " animate";
    // Ждем завершения анимации и убираем класс
};
*/