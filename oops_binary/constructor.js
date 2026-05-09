//write the code here in Constructors

//Create a class named 'Student' with String variable 'name' and integer variable 'roll_no'.
//Create a constructor through which you can assign values through objects on creation of objects.
//if No value is passed through object then by default name should be initialized to "john" and roll_no as 2 


// class Student {
//   constructor(name = "john", a = 2) {
//     this.name = name;
//     this.roll_no = a;
//   }
// }

// Do not touch the Code  Below
// let x = new Student("vaibhav", 5);
// console.log(x.name);
// console.log(x.roll_no);

// let y = new Student("rahul", 10);
// console.log(y.name);
// console.log(y.roll_no);
// let z = new Student();
// console.log(z.name);



// Functional object oriented 

// A class named 'Student' with String variable 'name' and integer variable 'roll_no' and Constructor is already created.

//Create a method display to print the attributes name and roll_no.

// class Student {
//   constructor(name = "john", a = 2, age=38) {
//     this.name = name;
//     this.roll_no = a;
//     this.age = age;
//   }
// create the method display below
//   display() {
//     console.log(this.name);
//     console.log(this.roll_no);
//     console.log(this.age);
//   }
// }

// var x = new Student("vaibhav", 101,25);

// var y = new Student("rahul", 102,30);

// var z = new Student();

// x.display();
// y.display();
// z.display();




//Functions and objects


//Create a class Triangle Having 3 sides as attributes (side1, side2, side 3).

//Create a constructor to initialize the sides in realtime on object creation.

//Create 2 functions calculate_area and calculate_perimeter

//calculate_area functions returns the area of the triangle ( side1 * side2 * side3)

//calculate_perimeter functions returns the perimeter of the triangle (side1+side2+side3).


// class Triangle {
//   constructor(side1, side2, side3) {
//     this.sd1 = side1;
//     this.sd2 = side2;
//     this.sd3 = side3;
//   }
//Write the code here
//   calculate_area() {
//     return this.sd1 * this.sd2 * this.sd3;
//   }
//   calculate_perimeter() {
//     return this.sd1 + this.sd2 + this.sd3;
//   }
// }
//Do Not change the Below  Code

// let  t = new Triangle(2, 4, 5);
// console.log(t.calculate_area());
// let  tri = t.calculate_perimeter();
// console.log(tri);
// t = new Triangle(5, 10, 11);
// console.log(t.calculate_area());
// per = t.calculate_perimeter();
// console.log(per);




// object in oops

//Create a class Employee Having 3 attributes (name, year of joining, address)

//Create a constructor to initialize the attributes in realtime on object creation.

//Create a function print_details to print the details of the employee. (it should be just separated by a space).

// class Employee {
//  Write the code here
//   constructor(name, year, address,age) {
//     this.n = name;
//     this.y = year;
//     this.a = address;
//     this.age = age;
//   }
//   print_details() {
//     console.log(`${this.n} ${this.y} ${this.a},${this.age}`);
//   }
// }
// Do Not change the Below  Code

// var t = new Employee("ram", 1992, "Bangalore",25);
// t.print_details();

// var x = new Employee("shyam", 2010, "Lucknow",30);
// x.print_details();

// var y = new Employee("babu_rao", 2015, "Delhi",35);
// y.print_details();




//function and objects


//Create a class Employee Having 2 attributes (salary , working_hours).

I//t will contain the following methods :- 

//1 - 'getInfo()' which takes the salary, number of hours of work per day of employee as parameter and initializes the attributes. (Note there is no constructor instead get_info method is used)
//2 - 'AddSal()' which adds 10 to salary of the employee if it is less than 500. (note you don't have to print or return anything)
//3 - 'AddWork()' which adds 5 to salary of employee if the working_hours is more than 6 hours. (note you don't have to print or return anything)

class Employee {
//Write the code here
  getInfo(salary, working_hours) {
    this.salary = salary;
    this.working_hours = working_hours;
  }
  AddSal() {
    if (this.salary < 500) {
      this.salary += 10;
    }
  }
  AddWork() {
    if (this.salary > 6) {
      this.salary += 5;
    }
  }
}
//Do Not change the Below  Code

var t = new Employee();
t.getInfo(400, 7);
t.AddSal();
t.AddWork();
console.log(t.salary);
var x = new Employee();
x.getInfo(600, 8);
x.AddSal();
x.AddWork();
console.log(x.salary);



// Write a program to create a class count_objects and calculate the number of objects that has been created in realtime.

// class count_objects {
//   Write the code here
//   static i = 0;
//   constructor() {
//     count_objects.i++;
//   }
//   static getObjectCount() {
//     return count_objects.i;
//   }
// }
// Do Not change the Below  Code

// var a = new count_objects();
// var b = new count_objects();
// var c = new count_objects();
// console.log(count_objects.i);
// var d = new count_objects();
// console.log(count_objects.i);
// var e = new count_objects();
// console.log(count_objects.i);

// Inheritance oops

// Create a base class named Shape: This class should have a method called printShape that prints "This is shape".

//Rectangle: Inherit from Shape and have a method called print that prints "This is rectangle".

//Circle: Also inherit from Shape and have a method called print that prints "This is circle".

//Create a subclass named Square: This should inherit from Rectangle and have a method called printSquare that prints "Square is rectangle".

// Write the code Below
// class Shape {
//   printShape() {
//     console.log("This is shape");
//   }
// }
// class Rectangle extends Shape {
//   print() {
//     console.log("This is rectangle");
//   }
// }
// class Circle extends Shape {
//   print() {
//     console.log("This is circle");
//   }
// }
// class Square extends Rectangle {
//   printSquare() {
//     console.log("Square is rectangle");
//   }
// }

//  Do Not change the Below  Code

// var x = new Square();
// x.printSquare();
// x.printShape();
// x.print();
// var y = new Circle();
// y.print();
// y.printShape();

// Write the code Below

// class PARENT {
//   print() {
//     console.log("this is a parent class");
//   }
// }
// class CHILD extends PARENT {
//   print() {
//     console.log("this is a child class");
//   }
// }

// Do Not change the Below  Code

// var obj_parent = new PARENT();
// obj_parent.print();

// var obj_child = new CHILD();
// obj_child.print();

// var obj_parent = new PARENT();
// obj_parent.print();

// Create a class named 'Member' having the following attributes:

// Data Attributes of Member Class

// 1 - Name

// 2 - Age

// 3 - Phone number

// 4 - Address

// 5 - Salary

//  It also has a method named 'printSalary' which prints the salary of the members.

//  Two classes 'Employee' and 'Manager' inherits the 'Member' class. The 'Employee' and 'Manager' classes have attributes 'specialization' and 'department' respectively.

// Both these classes will also have a method print_details.

//  Print_details of Employee class will print name & 'specialization' and will also call the printSalary method.

//  Print_details of Manager class will print name & 'department' and will also call the printSalary method.

//  Now, assign name, age, phone number, address and salary to an employee and a manager by making an object of both of these classes.

//  and print the same.

//Multi Inheritance:= JavaScript does not support multiple inheritance natively with classes. An object or a class in JavaScript can only have one direct prototype link, meaning a class can only extend a single other class.

// Write the code Below
// class Member {
//     constructor(name,age,phoneNumber,address,salary) {
//         this.name = name;
//         this.age = age;
//         this.phoneNumber = phoneNumber;
//         this.address = address;
//         this.salary = salary;
//     }
//     printSalary() {
//         console.log(`${this.salary}`);
//     }
//  }
// class Employee extends Member{
//     constructor(name, age, phoneNumber, address, salary, specialization) {
//         super(name, age, phoneNumber, address, salary);
//         this.specialization = specialization;

//     }
//     print_details() {
//         console.log(`${this.name}`);
//         console.log(`${this.specialization}`);
//         this.printSalary();
//     }
// }

// class Manager extends Member{
//     constructor(name, age, phoneNumber, address, salary, department) {
//         super(name, age, phoneNumber, address, salary,);
//         this.department = department;

//     }
//     print_details() {
//         console.log(`${this.name}`);
//         console.log(`${this.department}`);
//         this.printSalary();
//     }
// }

// Do Not change the Below  Code

// var obj = new Employee("Ram",25,"7003","Bangalore",1000,"cse");
// obj.print_details();

// var obj1 = new Employee("Shyam",250,"8098","Chennai",2000,"civil");
// obj1.print_details();

// var obj_Man = new Manager("babu",100,"1234","Bangalore",1000,"JP");
// obj_Man.print_details();

// var obj1_Man = new Manager("Rao",250,"456","Kerala",3000,"GC");
// obj1_Man.print_details();

//  Immutable and Mutable Strings

//  Asked In :Google

// class Person {
//   constructor(name, age) {
//     this.name = name;        // property
//     this.age = age;
//   }

//   greet() {                  // method
//     console.log(`Hi, I'm ${this.name} and I'm ${this.age}`);
//   }
// }

// class Student extends Person {  // inheritance
//   constructor(name, age, grade) {
//     super(name, age);
//     this.grade = grade;
//   }

//   greet() {                     // polymorphism (override)
//     console.log(
//       `Hi, I'm ${this.name}, ${this.age} years old, in grade ${this.grade}`
//     );
//   }
// }

// const alice = new Student("Alice", 16, 10);
// alice.greet();  // “Hi, I'm Alice, 16 years old, in grade 10”
