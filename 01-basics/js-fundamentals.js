// Задача 1. Работа с переменными
let admin;
let name = 'Джон';
admin = name;
console.log (admin);
// Задача 2. Придумайте правильные имена
let ourEarth = 'Земля';
let currentName = 'Джон';
console.log (ourEarth, currentName );
// Задача 3. Шаблонные строки (что выведет скрипт)
let hisName = "Ilya";
console.log( `hello ${1}` ); // hello 1 (число)
console.log( `hello ${"hisName"}` ); // hello hisName (строка)
console.log( `hello ${hisName}` ); // hello Ilya (переменная)

// Задача 4. Постфиксная и префиксная формы
let a = 1, b = 1;
let c = ++a;
let d = b++;
console.log (c);console.log (d);