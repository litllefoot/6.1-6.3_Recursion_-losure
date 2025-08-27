// Реализуйте функцию getNumbersByParity, которая принимает массив чисел в качестве первого аргумента и строку "even" или "odd" в качестве второго. Функция должна вернуть новый массив, состоящий из четных чисел, если вторым аргументом было передано "even" и нечетных, если было передано "odd". Оба аргумента функции обязательны. Первый обязательно будет массивом, а второй - строкой "even"/"odd".

const getNumbersByParity = (data, parity) => {
  let result = [];
  if (parity === "even") {
    for (const element of data) {
      if (element % 2 === 0) {
        result.push(element);
      }
    }
    return result;
  } else if (parity === "odd") {
    for (const element of data) {
      if (element % 2 !== 0) {
        result.push(element);
      }
    }
    return result;
  }
};

const data = [1, 2, 3, 4, 5, 6];

console.log(getNumbersByParity(data, "even")); // [2, 4, 6];
console.log(getNumbersByParity(data, "odd")); // [1, 3, 5];

// Нормальное решение

const getNumbersByParity2 = (data, parity) => {
  if (!Array.isArray(data)) {
    throw new Error("первый параметр должен быть массив");
  } else if (parity !== "even" && parity !== "odd") {
    throw new Error("2ой параметр должен быть even или odd");
  } else {
    return data2.filter((item) =>
      parity === "even" ? item % 2 === 0 : item % 2 !== 0
    );
  }
};

const data2 = [1, 2, 3, 4, 5, 6];

console.log(getNumbersByParity2(data2, "even")); // [2, 4, 6];
console.log(getNumbersByParity2(data2, "odd")); // [1, 3, 5];

// Реализуйте функцию hasArrays, которая принимает массив данных разных типов и возвращает true, если этот массив содержит массив внутри себя. Если нет, функция должна вернуть false.

function hasArrays(data) {
  for (const element of data) {
    if (Array.isArray(element)) {
      return true;
    }
  }
  return false;
}

const data3 = [false, true, [1, 2], {}, [], 1, "e", NaN];
console.log(hasArrays(data3)); // true
const data4 = [];
console.log(hasArrays(data4)); // false

// решение 2

function hasArrays2(data) {
  return data.some((item) => Array.isArray(item));
}

const data5 = [false, true, [1, 2], {}, [], 1, "e", NaN];
console.log(hasArrays(data5)); // true
const data6 = [{}];
console.log(hasArrays(data6)); // false

// Реализуйте функцию moveToStart, которая принимает массив и число п. Функция должна переставить n элементов массива из конца в начало. Если второй аргумент больше или равен длине массива, то должен быть возвращен новый массив, порядок элементов которого совпадает с изначальным. Функция должна возвращать новый массив, а не мутировать старый.

function moveToStart(arr, n) {
  return n >= arr.length ? [...arr] : [...arr.slice(-n), ...arr.slice(0, -n)];
}
console.log(moveToStart([1, 2, 3, 4, 5], 3)); // [3, 4, 5, 1, 2]
console.log(moveToStart([1, 2, 3, 4, 5], 3)); // [3, 4, 5, 1, 2]
console.log(moveToStart([1, 2, 3, 4, 5], 5)); // [1, 2, 3, 4, 5]

// Реализуйте (с использованием рекурсии) функцию getStringCount, которая должна принимать массив или объект и считать количество строк в массиве / значениях объекта с учетом вложенности. P.S. Для корректного прохождения проверку на рекурсию - вы должны вызывать именно функцию getStringCount

function getStringCount(obj) {
  if (obj === null) return 0;
  if (typeof obj === "string") return 1;
  if (typeof obj !== "object") return 0;
  let sum = 0;
  let value = Array.isArray(obj) ? obj : Object.values(obj);
  for (const element of value) {
    sum += getStringCount(element);
  }
  return sum;
}
console.log(
  getStringCount({
    first: "1",
    second: { prop: "2" },
    third: false,
    fourth: ["anytime", 2, 3, 4],
    fifth: null,
    sixth: "R",
  })
); // 3

console.log(getStringCount(["1", "2", ["3"]])); // 3
