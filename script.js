//Javascript - Lesson 6
//Task 1
const arr_1= [101, 202, 303, 404, 505];
const arr_2 = [606, 707, 808, 909];
const superArr = [...arr_1, ...arr_2];
console.log("The values of superArr are " + superArr);
//Task 2
console.log("The smallest value of superArr is " + Math.min(...superArr));
//Task 3
const givenObject = {
    width: 300,
    height: 550
};
const myObject = {
    ...givenObject,
    area: function() {return givenObject.width * givenObject.height}
}; 
console.table(myObject);
console.log("The area of myObject is " + myObject.area());
//Task 4
function sumAll(...args) {
    let array = [...args];
    return array.reduce((acc, value) => acc + value, 0);
}
console.log("The sum is " + sumAll(1,2,3,4,5));
//Task 5
//Получить узел html
const html = document.documentElement;
console.log(html);
//Поменять фоновый цвет всего документа на синий
html.style.backgroundColor = "blue";
//Пользуясь узлом document.body получить узлы <b> и <i>
const bold = document.body.firstChild.nextSibling.firstChild.nextSibling.firstChild.nextSibling;
console.log(bold);
const italic = document.body.firstChild.nextSibling.firstChild.nextSibling.nextSibling.nextSibling.firstChild.nextSibling;
console.log(italic);
//Поменять текст в обоих узлах
bold.innerText = "Измененный текст внутри первого блока";
console.log(bold.innerText);
italic.innerText = "Измененный текст внутри второго блока";
console.log(italic.innerText);
//Задайте тегу <b> класс bold, а тегу <i> класс cursive
bold.classList.add("bold");
italic.classList.add("cursive");
//Получить текстовый узел Линкод находящийся внутри тега <title>, и поменять его на 'Lincode’.
const title = document.head.firstChild.nextSibling.innerText = "Lincode";
console.log(title);
//Удалить узел <b>**
bold.remove();
//Task 6
const getRandomNumber = new Promise((resolve) => {
    let randomNumber = Math.floor(Math.random() * 10) + 1;
        resolve(randomNumber);
});

getRandomNumber.then((random) => {
 console.log("The random number is " + random);   
})
//Task 7
const returnNumber = (number) => {
    return new Promise((resolve, reject) => {
    if (number < 10) {
        resolve("Success!");
    } else {
        reject("Error!");
    }
});
}

returnNumber(2).then((result) => {
    console.log(result);
}).catch((result) => {
    console.log(result);   
});
//Task 8
const immediatePromise = Promise.resolve("Already done!").then(message => console.log(message));
//Task 9
const delayedAction = new Promise((resolve) => {
    setTimeout(() => {
        resolve("This is a delayed action");
    }, 2000);
});

delayedAction.then((message) => {
    console.log(message)
});
//Task 10
const firstEvent = new Promise((resolve) => {
    setTimeout(() => {
        resolve("This is the first event");
    }, 1000);
});
const secondEvent = new Promise((resolve) => {
    setTimeout(() => {
        resolve("This is the second event");
    }, 3000);
});

Promise.all([firstEvent, secondEvent]).then((message) => {
    console.log(message);
});
//Task 11
Promise.race([firstEvent, secondEvent]).then((message) => {
    console.log(message);
});;
//Task 12
const numbers = [1, 2, 3];
const [a, b, c] = numbers;
console.log("The value of a is " + a);
console.log("The value of b is " + b);
console.log("The value of c is " + c);
//Task 13
const person = {
    name: "John",
    age: 37,
    city: "New York"
}
const {name, age, city} = person;
console.log("The person's name is " + name);
console.log("The person's age is " + age);
console.log("The person's city is " + city);
//Task 14
const letters = ["a", "b", "c", "d", "e"];
const [first, second, ...rest] = letters;
console.log(first);
console.log(second);
console.log(rest);
//Task 15
const student = {
    studentName: "James",
    studentAge: 20,
    studentAddress: {
        studentCity: "London",
        studentCountry: "England"
    }
}
const {studentName, studentAge, studentAddress:{studentCity, studentCountry}} = student;
console.log("The student's name is " + studentName);
console.log("The student's age is " + studentAge);
console.log("The student's city is " + studentCity);
console.log("The student's country is " + studentCountry);



