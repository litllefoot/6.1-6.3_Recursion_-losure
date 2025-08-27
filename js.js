/* let value = "Сюрприз!";
function f() {
  let value = "ближайшее значение";
  function g() {
    debugger; // в консоли: напишите alert(value); Сюрприз! TODO:???
  }
  return g;
}
let g = f();
g(); */

// ___________________________________Рекурсия_______________________________________________
// Написать функцию возведения в степень
function stepen(x, y) {
  if (y === 1) {
    return x;
  } else {
    return x * stepen(x, y - 1);
  }
}
console.log(stepen(2, 4));
// Хвостовая вариант (1) рекурсивный вызов был последней операцией в функции, 2)Не требует сохранения контекста в стеке вызовов (аккумулятор) 3) может быть переделана в цикл компиляторами

function stepenTail(x, y, acc = 1) {
  if (y === 0) {
    return acc;
  } else {
    return stepenTail(x, y - 1, acc * x);
  }
}
console.log(stepenTail(2, 4));

// Сумма числа 4 это 4+3+2+1=10
function sum(amount) {
  if (amount === 1) {
    return amount;
  } else {
    return amount + sum(amount - 1);
  }
}
console.log(sum(6));
//Хвостовая рекурсия сумма чисел

function sumTail(amount, acc = 0) {
  if (amount === 0) {
    return acc;
  } else {
    return sumTail(amount - 1, acc + amount);
  }
}
console.log(sum(6));

// Факториал
function factorial(count) {
  if (count === 1) {
    return 1;
  } else {
    return count * factorial(count - 1);
  }
}
console.log(factorial(5));

function factorialTail(count, acc = 1) {
  if (count === 1) {
    return acc;
  } else {
    return factorialTail(count - 1, acc * count);
  }
}
console.log(factorialTail(4));

// Число Фибоначи

function fib(count) {
  if (count === 1) {
    return 1;
  } else if (count === 2) {
    return 1;
  } else {
    return fib(count - 1) + fib(count - 2);
  }
}
console.log(fib(7));

// Найти максимальное число у массива через рекурсию
function arrMax(arr, i = 0, max = -Infinity) {
  if (i === arr.length) {
    return max;
  } else {
    if (arr[i] > max) max = arr[i];
    i++;
    return arrMax(arr, i, max);
  }
}
console.log(arrMax([3, 8, 2, 5]));
console.log(arrMax([-1, -5, -3]));
console.log(arrMax([-100, 50, 30000]));

// Написать рекурсивную функцию, которая считает, сколько раз элемент встречается в массиве.

function countOccurrences(arr, x, i = 0, sum = 0) {
  if (i === arr.length) {
    return sum;
  } else {
    if (arr[i] === x) sum += 1;
    i++;
    return countOccurrences(arr, x, i, sum);
  }
}
console.log(countOccurrences([1, 2, 2, 3, 2], 2)); // 3
console.log(countOccurrences(["a", "b", "a"], "a")); // 2

// Написать рекурсивную функцию, которая проверяет, правильно ли расставлены скобки (), [], {}.
function isBalanced(str) {
  if (str === "") return true;

  let first = str[0];
  let last = str[str.length - 1];

  let check =
    (first === "(" && last === ")") ||
    (first === "{" && last === "}") ||
    (first === "[" && last === "]");

  if (!check) {
    return false;
  } else {
    return isBalanced(str.slice(1, -1));
  }
}

console.log(isBalanced("({[]})")); // true
console.log(isBalanced("([)]")); // false

// Найти сумму зп
let company = {
  sales: [
    { name: "John", salary: 1000 },
    { name: "Alice", salary: 600 },
  ],
  development: {
    sites: [
      { name: "Peter", salary: 2000 },
      { name: "Alex", salary: 1800 },
    ],
    internals: [{ name: "Jack", salary: 1300 }],
  },
};
function sumSalary(obj) {
  sum = 0;
  if (Array.isArray(obj)) {
    let sumEasy = obj.reduce((acc, item) => (acc += item.salary), 0);
    sum += sumEasy;
    return sum;
  } else {
    for (const element of Object.values(obj)) {
      sum += sumSalary(element);
    }
    return sum;
  }
}

console.log(sumSalary(company));

// Найти общую стоимость всех товаров:
const store = {
  electronics: {
    laptops: [
      { name: "MacBook Pro", price: 2000 },
      { name: "Dell XPS", price: 1500 },
    ],
    phones: [
      { name: "iPhone 15", price: 1000 },
      { name: "Samsung Galaxy", price: 800 },
    ],
  },
  furniture: {
    chairs: [
      { name: "Office Chair", price: 200 },
      { name: "Gaming Chair", price: 300 },
    ],
    tables: [{ name: "Desk", price: 500 }],
  },
};

function sumGoods(obj) {
  let sum = 0;
  if (Array.isArray(obj)) {
    return obj.reduce((acc, item) => (acc += item.price), 0);
  } else {
    for (const element of Object.values(obj)) {
      sum += sumGoods(element);
    }
    return sum;
  }
}

console.log(sumGoods(store));

// __________________________ЗАМЫКАНИЕ________________________________________________________________

let x = 2;
function f1() {
  x++;
}
function f2() {
  f1();
  return x; // своего x нет, берет из глобала
}
function f3() {
  let x = 0;
  f1(); // доступ к переменной по созданию функции,  а не по вызову то есть 3ка из f2 стала 4
  return x; // 0
}
console.log(f2()); // 3
console.log(f3()); // 0
console.log("x", x); // 4

let y = 10;

function f4() {
  console.log(у); // Temporal Dead Zone, так как let внутри
  let y = 20;
}
//f4();// у не инициализирован ошибка

let z = 10;
function f5() {
  z = 20; // переназначили
  console.log(z); // 20
}
f5();

let u = 10;
function f6() {
  console.log(u); //10
  u = 20; // переназначили
}
f6();

let t = "first";
function f7(x) {
  if (x) {
    let t = "second";
    console.log(t); // second
  }
  console.log(t); // first блочная область видимости
}
f7(5);

//____________________________________________________________________________________

let d = "first";
function f8(x) {
  let d = "third";
  if (x) {
    let d = "second";
    console.log(d); // second
  }
  console.log(d); // third
}

function f9(fun) {
  let d = "fourth";
  fun(); // переменные определяются по месту создания функции не вызову
}
f9(f8); //third

// что будет показано: "John" или "Pete"?
let name1 = "John";
function sayHi() {
  console.log("Hi, " + name1);
}
name1 = "Pete";
sayHi(); // "Pete"

// что будет показано: "John" или "Pete"?
function makeWorker() {
  let name = "Pete";
  return function () {
    console.log(name);
  };
}
let name = "John";
let work = makeWorker();
work(); // "Pete"

// Что покажет второй счётчик? 0,1 или 2,3 или что-то ещё?
function makeCounter() {
  let count = 0;
  return function () {
    return count++;
  };
}
let counter = makeCounter();
let counter2 = makeCounter();
console.log(counter()); // 0
console.log(counter()); // 1
console.log(counter2()); // 0
console.log(counter2()); // 1

// Что покажет счетчик?
function Counter() {
  let count = 0;
  this.up = function () {
    return ++count;
  };
  this.down = function () {
    return --count;
  };
}

let counter3 = new Counter();

console.log(counter3.up()); // 1
console.log(counter3.up()); // 2
console.log(counter3.down()); // 1

let phrase = "Hello";
if (true) {
  let user10 = "John";
  function sayHi2() {
    console.log(`${phrase}, ${user10}`);
  }
}
sayHi2(); // в режиме use strict ошибка функция существет только в рамках if{}

// Напишите функцию sum, которая работает таким образом: sum(a)(b) = a+b.
function sum1(a) {
  return function (b) {
    return a + b;
  };
}
console.log(sum1(7)(3));

// Что выведет код
let x5 = 1;
function func() {
  console.log(x5); // ошибка  Temporal Dead Zone,
  let x5 = 2;
}
//func();

// Задачи Славы
let w = 100;
function foo() {
  console.log(w);
}
(function (funArg) {
  let w = 200;
  funArg(); // тут работает функция foo(), берет из места создания w
})(foo); // функция вызывает сама себя
//100

function foo2() {
  let bar = 10;
  function baz(quux) {
    console.log(quux + bar);
  }
  return baz;
}

let bat = foo2();
bat(20);
// 30

function test() {
  function test2(hz) {
    console.log(hz);
  }
  return test2;
}

let question = test();
question(1000); // 1000 обязательно сохраняем в переменную
test()(1000); // или запускаем внешнюю потом внутреннюю функцию

// что будет????
let g = 10;
function foo3() {
  console.log(g);
}

function foo4(funcArg) {
  let g = 20;
  funcArg(g); // берет там где создавалась
}

foo4(foo3); //10

