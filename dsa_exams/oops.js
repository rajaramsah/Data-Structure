// 1. Encapsulation (डेटा को सुरक्षित रखना)

// Data और functions को एक साथ bind करना और direct access को रोकना।

class Person {
  constructor(name) {
    this.name = name;
  }

  showName() {
    console.log(this.name);
  }
}

let p1 = new Person("Raja");
p1.showName();


// 2. Inheritance (गुणों को विरासत में लेना)

// एक class दूसरी class के properties और methods को use करती है।


class Animal {
  sound() {
    console.log("Animal makes sound");
  }
}

class Dog extends Animal {
}

let d1 = new Dog();
d1.sound();


// 3. Polymorphism (एक method के कई रूप)

// Same method अलग-अलग तरीके से काम करता है।



class Animal {
  sound() {
    console.log("Animal sound");
  }
}

class Cat extends Animal {
  sound() {
    console.log("Meow");
  }
}

let c1 = new Cat();
c1.sound();



// 4. Abstraction (जरूरी चीजें दिखाना)

// Complex implementation छुपाकर केवल जरूरी functionality दिखाना।


class Car {
  start() {
    this.#engine();
    console.log("Car Started");
  }

  #engine() {
    console.log("Engine Working");
  }
}

let c1 = new Car();
c1.start();