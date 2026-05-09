
// objects

class Employee {
    //Write the code here
    constructor(name, year, address) {
        this.name = name;
        this.year = year;
        this.address = address;
    }
    print_details() {
        console.log(`${this.name} ${this.year} ${this.address}`);
    }



}
//Do Not change the Below  Code



var t = new Employee("ram", 1992, "Bangalore");
t.print_details();

var x = new Employee("shyam", 2010, "Lucknow");
x.print_details();

var y = new Employee("babu_rao", 2015, "Delhi");
y.print_details();


// Given an Array of Objects(Name,Salary). Return An Array containing Objects sorted in Ascending Order of Salary using any of the sorting mechanism.


class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }
}
//Dont change the above code.
/**
 * @param {Employee[]} arr
 * @param {number} length
 * @return {Employee[]}
 */
function sort_array(arr, length) {
    /*Function to sort the array in ascending order
    After sorting return the sorted array */
    arr.sort((a, b) => a.salary - b.salary);
    return arr;

}


//? 27 Create a class Employee Having 3 attributes (name, year of joining, address), Create a function print_details to print the details of the employee. (it should be just separated by a space).

class Employee {
    constructor(name, year, address) {
        this.n = name;
        this.y = year;
        this.a = address;
    }
    print_details() {
        console.log(`${this.n} ${this.y} ${this.a}`);
    }
}

e = new Employee("ram", 1992, "Bangalore");
e.print_details();
//! Output ram 1992 Bangalore




//? 26 Inheritance in js

class Parent {
    print() {
        console.log("this is a parent class");
    }
}
class Child extends Parent {
    print() {
        console.log("this is a child class");
    }
}

//Do Not change the Below  Code

let pt = new Parent();
pt.print();

let cd = new Child();
cd.print();
//! Output this is a parent class
//! this is a child class


//? 25 Oops Classes Concept Functions and objects

class Triangle {
    constructor(side1, side2, side3) {
        this.sd1 = side1;
        this.sd2 = side2;
        this.sd3 = side3;
    }
    calculate_area() {
        return this.sd1 * this.sd2 * this.sd3;
    }
    calculate_perimeter() {
        return this.sd1 + this.sd2 + this.sd3;
    }
}

let t = new Triangle(3, 4, 5);
console.log(t.calculate_area());
let per = t.calculate_perimeter();
console.log(per);
//! Output 60 12


//? 24 Oops Classes Concept Functions

class Student {
    constructor(name = "Ram", roll = 12) {
        this.name = name;
        this.roll = roll;
    }
    display() {
        console.log(this.name, this.roll);
    }
}

let x = new Student();
let y = new Student((name = "Sita"), (roll = 15));

x.display();
y.display();


//? 23 Oops Classes Concept Constructors

class Student {
    constructor(name = "RajaRam", roll = 16) {
        this.name = name;
        this.roll = roll;
    }
}

//let x = new Student("Ram",10);
console.log(x.name, x.roll);






