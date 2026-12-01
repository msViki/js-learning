/* 1. FizzBuzz. Для чисел от 1 до 30: если число кратно 3, вывести Fizz; кратно 5, Buzz; 
кратно обоим, FizzBuzz; иначе само число. Проверка: на числе 15 должно получиться FizzBuzz, 
на 9 Fizz, на 10 Buzz, на 7 7. */
for (let i = 1; i <= 30; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log('FizzBuzz')
    }
    else if (i % 3 === 0) {
        console.log('Fizz')
    }
    else if (i % 5 === 0) {
        console.log('Buzz')
    } else {
        console.log(i);
    }
}

/* 2. Простое число. Есть const n = 29;. Определи, простое ли оно (делится только на 1 и на себя). 
Проверь на 2, 17, 29, 30, 1, 97. 
Подумай, до какого числа достаточно проверять делители (не обязательно до n). */

const n = +prompt('Введите число', '');

if (!Number.isInteger(n)) {
    console.log('Введите целое число')
} else {
    let isPrime = true;

    if (n < 2) {
        isPrime = false;
    }

    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) {
            isPrime = false;
            break;
        }
    }

   if (isPrime) {
    console.log('Простое');
   } else {
    console.log('Непростое');
   }
}

// для n = 29 можно было проверить только до 5.

/* 3. Гласные в строке. Есть const text = "Я учу JavaScript и мне нравится";. 
Посчитай количество гласных русских и английских букв. Учти заглавные. */

let text = "Я учу JavaScript и мне нравится";
let engVowels = 'aeiou';
let ruVowels = 'аеёиоуыэюя';
let engVowelsNumber = 0;
let ruVowelsNumber = 0;

text = text.toLowerCase();

//option 1
for (let i = 0; i < text.length; i++) {
    for (let j = 0; j < ruVowels.length; j++) {
        if (text[i] === ruVowels[j]) {
            ruVowelsNumber++;
        }
    }
    for (let k = 0; k < engVowels.length; k++) {
        if (text[i] === engVowels[k]) {
            engVowelsNumber++
        }
    }
}

//option 2
for (let i = 0; i < text.length; i++) {
    if (ruVowels.includes(text[i])) {
        ruVowelsNumber++
    }
    if (engVowels.includes(text[i])) {
        engVowelsNumber++
    }
}


console.log(`Русских глассных - ${ruVowelsNumber}, английских гласных - ${engVowelsNumber}, 
    всего - ${ruVowelsNumber + engVowelsNumber}`)



/* 4. Сумма цифр числа. Для const n = 12345; посчитай сумму цифр без преобразования в строку 
(подсказка: % и целочисленное деление Math.floor). Должно получиться 15.*/

let number4 = 12345;
let sum4 = 0;
while (number4 >= 1) {
    sum4 += (number4 % 10);
    number4 = Math.floor(number4 / 10)
}
console.log(sum4)

/* 5. Угадай число (по желанию). Загаданное число secret задано в коде. Перебери числа от 1 до 100 
и выведи, на какой попытке найдёшь. Затем подумай, как найти его за 7 попыток вместо 100 
(это идея бинарного поиска, реализовывать не нужно, только описать словами).*/

let secret = 50;
let count = 0;

for (let i = 1; i <= 100; i++) {
    count++
    if (secret === i) {
        console.log(`Count number - ${count}`)
        break
    }
}
// за 7 попыток - делить каждый раз на 2 части? и в какой части содержиться искать дальше 


/* 
1. Что такое falsy-значения? Перечисли все.
Интуитивно пустые. 0, undefined, NaN, false, null, ''.

2. Чем || отличается от ?? ? Добавь пример, где 0 теряется.
|| или а ?? нулевое слияние. || ищет первое истинное значение, ?? ищет первое определённое значение
(не null и undefined). 0 потеряется в ИЛИ тк он сочтёт его за ложное значение.
const price = 0;
console.log(price || 100);
console.log(price ?? 100); 
Цена может быть 0 (бесплатно), так что 0 надо учитывать здесь.

3. Когда for удобнее while и наоборот?
Когда есть только условие и неизвестно количество шагов, while, 
а когда есть ещё и начальное значение и количество шагов, то for

4. Что будет, если забыть изменить условие цикла? Как остановить программу в терминале
Control + C. А если в самом коде, то break
*/