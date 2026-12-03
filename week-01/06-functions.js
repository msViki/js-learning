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
    let result = x ** n;
    return result;
}

let x = +prompt('Число','');
let n = +prompt('Степень', '');

if (n >= 1 && n % 1 == 0) {
    console.log(pow(x, n));
} else {
    console.log('Эта степень не поддерживается')
}

//arrow-functions

function ask(question, yes, no) {
  if (confirm(question)) yes()
  else no();
}

ask (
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
    for (let i = 1; i < str.length;  i++) {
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

