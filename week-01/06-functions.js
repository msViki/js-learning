//E-book tasks

//Fuction-basics
//2

function checkAge1(age) {
    return (age > 18) ? true : confirm('Родители разрешили?');
}

function checkAge2(age) {
    return (age > 18) || confirm('Родители разрешили?');
}

//3

function min(a, b) {
    return (a < b) ? a : b;
}

//4

function pow(x, n) {
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= x;
    }
    return result;
}

let x = +prompt('Число', '');
let n = +prompt('Степень', '');

if (n >= 0 && n % 1 == 0) {
    console.log(pow(x, n));
} else {
    console.log('Эта степень не поддерживается')
}

//arrow-functions

function ask(question, yes, no) {
    if (confirm(question)) yes()
    else no();
}

ask(
    "Вы согласны?",
    () => alert("Вы согласились."),
    () => alert("Вы отменили выполнение.")
)

//AI tasks 

//1
function isEven(n) {
    return n % 2 === 0;
}
console.log(isEven(0));
console.log(isEven(1));
console.log(isEven(3));
console.log(isEven(-3));
console.log(isEven(-4));

//2
function max3(a, b, c) {
    return (a > b) ?
        (a > c) ? a : c
        : (b > c) ? b : c;
}
console.log(max3(1, 2, 3));
console.log(max3(1, 4, 3));
console.log(max3(5, 4, 3));
console.log(max3(1, 6, 6));
console.log(max3(6, 6, 6));

function max3_2(a, b, c) {
    if (a >= b && a >= c) return a;
    if (b >= c) return b;
    return c;
}

//3

function capitalize1(str) {
    if (str === '') return str;

    let result = '';
    for (let i = 1; i < str.length; i++) {
        result += str[i];
    }
    return str[0].toUpperCase() + result;
}

console.log(capitalize1('вика'));
console.log(capitalize1(''));
console.log(capitalize1('о'));

function capitalize2(str) {
    if (str === '') return str;
    return str[0].toUpperCase() + str.slice(1);
}
console.log(capitalize2('вика'));
console.log(capitalize2(''));
console.log(capitalize2('о'));

//4
function celsiusToF(c) {
    return c * 9 / 5 + 32;
}
console.log(celsiusToF(0));
console.log(celsiusToF(100));
console.log(celsiusToF(-40));

//5
function reverseString(str) {
    let result = '';
    for (let i = str.length - 1; i >= 0; i--) {
        result += str[i];
    }
    return result;
}
console.log(reverseString('vika')); //akiv
console.log(reverseString('abc')); //cba
console.log(reverseString('a')); //a
console.log(reverseString('')); //''

//6
function isPalindrome(str) {
    str = str.toLowerCase();
    let result = true;
    for (let i = 0; i < str.length / 2; i++) {
        if (str[i] !== str[str.length - 1 - i]) {
            result = false;
            break;
        }
    }
    return result;
}
console.log(isPalindrome('Шалаш')); //true
console.log(isPalindrome('привет')); //false
console.log(isPalindrome('а')); //true
console.log(isPalindrome('')); //true

//7
function countWords(str) {
    if (str === '') return 0;
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (str[i] == ' ') count++
    }
    return count + 1;
}
console.log(countWords('я учу JavaScript')); //3
console.log(countWords('слово')); //1
console.log(countWords('')); //0

//8
function sumDigits(n) {
    let sum = 0;
    while (n >= 1) {
        sum += (n % 10);
        n = Math.floor(n / 10)
    }
    return sum;
}
console.log(sumDigits(12345)); //15
console.log(sumDigits(7)); //7
console.log(sumDigits(0)); //0

//9
function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log(factorial(5)); //120
console.log(factorial(0)); //1
console.log(factorial(3)); //6

//10
function isPrime(n) {
    if (!Number.isInteger(n) || n < 2) return false;
    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) return false;
    }
    return true;
}

console.log(isPrime(1)); //false
console.log(isPrime(2)); //true
console.log(isPrime(17)); //true
console.log(isPrime(30)); //false
console.log(isPrime(121)); //false
console.log(isPrime(-3)); //false

//11
function countVowels(text, vowels) {
    let count = 0;

    text = text.toLowerCase();
    for (let i = 0; i < text.length; i++) {
        if (vowels.includes(text[i])) count++;
    }
    return count;
}

const ru = countVowels("Я учу JavaScript и мне нравится", 'аеёиоуыэюя');
const eng = countVowels("Я учу JavaScript и мне нравится", 'aeiou');
console.log(`Русских - ${ru}, английских - ${eng}, всего - ${ru + eng}`); // 8, 3, 11

//12
function fizzBuzz(limit) {
    let result = '';

    for (let i = 1; i <= limit; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            result += 'FizzBuzz\n';
        }
        else if (i % 3 === 0) {
            result += 'Fizz\n';
        }
        else if (i % 5 === 0) {
            result += 'Buzz\n';
        } else {
            result += i + '\n';
        }
    }
    return result;
}

console.log(fizzBuzz(15));

//13
function refundType(daysSincePurchase, isSubscription, wasUsed) {
    let result;
    if (daysSincePurchase <= 14 && !isSubscription) {
        if (!wasUsed) {
            result = '100% refund';
        } else {
            result = '50% refund';
        }
    } else {
        result = 'No refund';
    }
    return result
}

console.log(refundType(14, false, false)); //100
console.log(refundType(15, false, false)); //no ref
console.log(refundType(10, false, true)); //50
console.log(refundType(5, true, false)); //no ref
console.log(refundType(14, false, true)); //50
console.log(refundType(30, false, true)); //no ref

test