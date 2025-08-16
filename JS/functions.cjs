// 1-Masala
function showAge(age) {
  console.log(`Sizning yoshingiz: ${age}`);
}

// 2-Masala
function addNumbers(a, b) {
  console.log(a + b);
}

// 3-Masala
function greet(name) {
  console.log(`Salom ${name}`);
}

// 4-Masala
function fullName(firstName, lastName) {
  console.log(`Sizning ismingiz ${firstName}, familyangiz ${lastName}`);
}

// 5-Masala
function rectanglePerimeter(width, length) {
  console.log(2 * (width + length));
}

// 6-Masala
function triangleSides(a, b, c) {
  [a, b, c].forEach((side) => console.log(`Tomon: ${side}`));
}

// 7-Masala
function squareNumber(num) {
  console.log(num * num);
}

// 8-Masala
function animalInfo(name, age) {
  console.log(`Bu ${name} ${age} yoshda`);
}

// 9-Masala
function sayHello(name) {
  console.log(`${name} Dunyo!`);
}

// 10-Masala
function printNames(name1, name2, name3, name4, name5) {
  console.log(`${name1}\n${name2}\n${name3}\n${name4}\n${name5}`);
}

// Export qilish
module.exports = {
  showAge,
  addNumbers,
  greet,
  fullName,
  rectanglePerimeter,
  triangleSides,
  squareNumber,
  animalInfo,
  sayHello,
  printNames,
};
