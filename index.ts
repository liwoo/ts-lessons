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

// ===================== EXERCISES =====================
//
// Exercise 1: Create a `Course` interface with properties: courseName (string),
// courseCode (string), and credits (number). Then create two course objects.
//
// Exercise 2: Create a `Lecturer` interface that has a name (string),
// department (string), and an array of courses they teach (Array<Course>).
//
// Exercise 3: Write a function `coursePrinter` that takes a Course and logs:
// "Course: <courseName> (<courseCode>) - <credits> credits"
// Use destructuring in the function parameter.
//
// Exercise 4: Create an array of at least 3 Course objects and use `.map()`
// with your `coursePrinter` function to print them all.
//
// Exercise 5: Write a function `getFullName` that takes a GoogleUser and
// returns a string in the format "firstName lastName" (not void — return it).
//
// Exercise 6: Create a `Result` interface with: student (Student),
// course (Course), and grade (string). Then create a result object that
// reuses the obinna and one of your Course objects.
//
// Exercise 7: Write a function `resultPrinter` that takes a Result and logs:
// "<studentName> scored <grade> in <courseName>"
// Use nested destructuring to pull out studentName and courseName directly.
//
// Exercise 8: Create an array of 3 results and use `.map()` to print them.
// Then use `.filter()` to get only results where the grade is "A".
//
// Exercise 9: Write a function `countCredits` that takes an Array<Course>
// and uses `.reduce()` to return the total number of credits.
//
// Exercise 10: Create a `StudentProfile` interface that has a student (Student),
// enrolledCourses (Array<Course>), and gpa (number). Write a function
// `profileSummary` that takes a StudentProfile and logs:
// "<studentName> is enrolled in <number> courses with a GPA of <gpa>"
