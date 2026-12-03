//E-book tasks
//4
for (let i = 2; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
};

//5
let i = 0;
while (i < 3) {
    console.log(`number ${i}!`);
    i++;
}

//6
let value;
do {
value = prompt('Enter number greater than 100', 0);
} while (value <= 100 && value);

//7

Loop1: for (let i = 2; i <= 10; i++) {
    for (let j = (i - 1); j >= 2; j--) {
        if (i % j === 0) continue Loop1;
    };
    console.log (i);
};

Loop2: for (let i = 2; i <= 10; i++) {
    for (let j = 2; j < i; j++) {
        if (i % j === 0) continue Loop2;
    };
    console.log (i);
};

//Switch
//1
let browser;
if (browser === 'Edge') {
    alert( "You've got the Edge!" );
} else if (browser === 'Chrome' 
    || browser === 'Firefox' 
    || browser === 'Safari' 
    || browser === 'Opera') {
    alert( 'Okay we support these browsers too' );
} else {
    alert( 'We hope that this page looks ok!' );
}

//2

const number = +prompt('Введите число между 0 и 3', '');
switch(number) {
    case 0: 
    alert('Вы ввели число 0');
    break;

    case 1: 
    alert('Вы ввели число 1');
    break;

    case 2: 
    case 3: 
    alert('Вы ввели число 2, а может и 3');
    break;
}

//  AI tasks
//1. Выведи числа от 1 до 10, потом от 10 до 1, потом чётные числа от 2 до 20.

for (let i = 1; i <= 10; i++) {
    console.log(i)
}

for (let i = 10; i >= 1; i--) {
    console.log(i)
}

for (let i = 2; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i)
    }
}

//2. Посчитай сумму чисел от 1 до 100 циклом (проверь результатом: должно получиться 5050).

let sum2 = 0;
for (let i = 1; i <= 100; i++) {
    sum2 += i;
}
console.log(sum2);

//3. Выведи таблицу умножения на 7 в формате 7 x 3 = 21 для множителей от 1 до 10.

for (let i = 1; i <= 10; i++) {
    let result = 7 * i;
    console.log(`7 x ${i} = ${result}`)
}

/*4. Выведи в консоль «лесенку»:
*
**
***
****
***** */

let result3 = '';
for (let i = 1; i <= 5; i++) {
    result3 += '*';
  console.log(result3);
}

/*5. Используй break и continue: перебирай числа от 1 до 20, пропускай кратные 3 и остановись, 
когда встретишь число больше 15 */

for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0) continue;
    if (i > 15) break;
    console.log(i);
}

