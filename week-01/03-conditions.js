// E-book tasks
//Conditions

//4
let result;

if (a + b < 4) {
    result = 'Мало';
} else {
    result = 'Много';
};

result = (a + b < 4) ? 'Мало' : 'Много';

//5
let message;

if (login == 'Сотрудник') {
    message = 'Привет';
} else if (login == 'Директор') {
    message = 'Здравствуйте';
} else if (login == '') {
    message = 'Нет логина';
} else {
    message = '';
}

message = (login === 'Сотрудник') ? 'Привет' :
    (login === 'Директор') ? 'Здравствуйте' :
        (login === '') ? 'Нет логина' :
            '';

//Logical operators
//7
let age = 60;
if (age >= 14 && age <= 90) {
    console.log('OK')
};

//8
if (!(age >= 14 && age <= 90)) {
    console.log('not OK')
};
if (age < 14 || age > 90) {
    console.log('not OK')
};

//9
if (-1 || 0) alert('first'); // if true; alert +
if (-1 && 0) alert('second'); // if false; alert -
if (null || -1 && 1) alert('third'); // if true - true; alert +

//10
let login = prompt('Enter login', '');

if (login === 'Admin') {

    let password = prompt('Enter password', '');

    if (password === 'Chef') {
        alert('Hello!');
    } else if (password === '' || password === null) {
        alert('Canceled');
    } else {
        alert('Wrong password');
    }

} else if (login === '' || login === null) {
    alert('Canceled');
} else {
    alert("I don't know you");
}

//??
//3
let num1 = 10,
    num2 = 20,
    resultNum;

if (result === null || result === undefined) {
    if (num1 !== null && num1 !== undefined) {
        result = num1;
    } else {
        result = num2;
    }
}
resultNum ??= num1 ?? num2;

//AI tasks

//1

0 == false; // нестрогое сравнение, false приводится к 0, результат true
0 === false; // строгое стравнение, разные типы, так что false
"" == 0; // true, тк пустая строка приведётся к 0
null == undefined; // true, равны друг другу при нестрогом сравнении (особенность JS)
null === undefined; // false, тк сравниваются разные типы
//=== используется, потому что не делает скрытых преобразований 

//2
console.log("2" > "12"); // true, тк сравниваются строки 
console.log(2 > "12"); // false, здесь 12 приведётся к числу

//3

let score = prompt('Enter score', '');

if (90 <= score) {
    console.log('Great')
} else if (75 <= score) {
    console.log('Good')
} else if (60 <= score) {
    console.log('OK')
} else {
    console.log('Not passed')
};

let scoreResult = (score >= 90) ? 'Great' :
    (75 <= score) ? 'Good' :
        (60 <= score) ? 'OK' :
            'Not passed';

console.log(scoreResult);


//4 

/* 1) 14, false, false - 100%; 2) 15, false, false - No ref; 3) 10, false, true - 50%;
4) 5, true, false - No ref; 5) 14, false, true - 50%; 6) 30, false, true - No ref */
const daysSincePurchase = 10;
const isSubscription = false;
const wasUsed = true;

if (daysSincePurchase <= 14 && !isSubscription) {
    if (!wasUsed) {
        console.log('100% refund')
    } else {
        console.log('50% refund')
    }
} else {
    console.log('No refund')
};

// 5

console.log(null || "default"); // default
console.log(0 || 5); // 5
console.log(0 ?? 5); // 0
console.log("" ?? "x"); // ''
console.log(undefined ?? "x"); // x
/* || возвращает первое истинное значение, 
?? возвращает первое определённое значение (всё, что не null / undefined) */