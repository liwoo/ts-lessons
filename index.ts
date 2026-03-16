interface Student {
  studentName: string;
  age: number;
  regNumber: string;
}

interface GoogleImage {
  smallImageUrl: string;
  xlImageUrl: string;
  caption: string;
}

interface GoogleUser {
  id: string;
  firstName: string;
  lastName: string;
  dob: Date;
  username: string;
  email: string;
  image: GoogleImage;
}

const obinna: Student = {
  studentName: "Obinna",
  age: 22,
  regNumber: "234525",
};

const jenyo: Student = {
  studentName: "Jenyo",
  age: 24,
  regNumber: "245924T",
};

const students: Array<Student> = [obinna, jenyo];

const showUser = ({ username, image }: GoogleUser): void => {
  //render -> (AVATER) (Username)
  console.log(`(${image.smallImageUrl}) ${username}`);
};

// console.log(myName);
// string concatenation
// "Hi, my name is Obinna (22) and my Reg Number is w524544"
//
// Object destruction
//

// This is how we define a function in TS
const studentPrinter = ({ studentName, age, regNumber }: Student): void => {
  const message = `Hi my name is ${studentName} (${age}) and my Reg Number is ${regNumber}`;
  console.log(message);
};

// This is a special method on arrays called map
// It loops through each element of the array and takes a predicate
// A predicate is just a function that does some work on the current item
students.map(studentPrinter);
