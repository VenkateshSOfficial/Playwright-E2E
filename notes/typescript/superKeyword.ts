/* 

super() - used to invoke immediate parent class constructor
super - used to invoke immediate parent class method
super cannot be used to invooke the parent class property

*/

class Parent {
    num: number = 10;
    constructor() {
        console.log("This is parent class constructor : ");
    }
    display() {
        console.log("This is display() method..from parent class");
    }
}

class Child extends Parent {
    num: number = 20;
    constructor() {
        super();
        console.log("This is child class constructor");
    }
    show() {
        console.log("This is show() method from child class");
    }
    display() {
        super.display(); // invoke parent display method
        console.log("This is display() method from child class");
    }
}