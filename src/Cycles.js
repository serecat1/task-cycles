// src/Cycles.js

function rangeSum(a, b) {
    // Приводим аргументы к порядку от меньшего к большему
    const start = Math.min(a, b);
    const end = Math.max(a, b);
    let sum = 0;

    for (let i = start; i <= end; i++) {
        if (i % 2 === 0) {
            sum += i;
        }
    }

    return sum;
}

function iterationCount(n) {
    let count = 0;

    // Деление выполняется, пока текущее значение больше 0.1
    while (n > 0.1) {
        n /= 2;
        count++;
    }

    return count;
}

function symbolsReplace(str) {
    const chars = str.split('');
    let i = 0;

    // Защита от пустой строки (do...while выполнится минимум 1 раз)
    if (chars.length === 0) return str;

    do {
        // Каждый третий символ (индексы 2, 5, 8...) заменяем на '_'
        if ((i + 1) % 3 === 0) {
            chars[i] = '_';
        }
        i++;
    } while (i < chars.length);

    return chars.join('');
}

// Экспорт функций (адаптируйте под ваш сборщик/модульную систему при необходимости)
export { rangeSum, iterationCount, symbolsReplace };
