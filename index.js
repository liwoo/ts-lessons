"use strict";
const obinna = {
    studentName: "Obinna",
    age: 22,
    regNumber: "234525",
};
const jenyo = {
    studentName: "Jenyo",
    age: 24,
    regNumber: "245924T",
};
const students = [obinna, jenyo];
const showUser = ({ username, image }) => {
    //render -> (AVATER) (Username)
    console.log(`(${image.smallImageUrl}) ${username}`);
};
// console.log(myName);
// string concatenation
// "Hi, my name is Obinna (22) and my Reg Number is w524544"
//
// Object destruction
const studentPrinter = ({ studentName, age, regNumber }) => {
    const message = `Hi my name is ${studentName} (${age}) and my Reg Number is ${regNumber}`;
    console.log(message);
};
students.map(studentPrinter);
