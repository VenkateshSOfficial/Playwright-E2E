/* 

Inheritance : 
===============
1. A class can reuse the properties of nother class
2. Inheritance is a mechanism where one class(child) can inherit the propeeties and methods
   of another class(parent)  
3. Inheritance allows you to reuse the functionality of an existing class without rewriting it

Method Overriding :
===================
A subclass/child class can provide a specific implementation of a method that is already defined in its subclass
The method must have the same name, return type and parameters

*/

class Car {
    name: string;
    color: string;
    model: string;

    constructor(name: string, color: string, model: string) {
        this.name = name;
        this.color = color;
        this.model = model;
    }

    start() {

        console.log("car started...");
    }
    stop() {
        console.log("car stopped....");
    }
    displayInfo() {
        console.log(`name : ${this.name}, color : ${this.color}, model : ${this.model}`);
    }
}

class Honda extends Car {
    year: number;

    constructor(year: number, name: string, color: string, model: string) {
        super(name, color, model);
        this.year = year
    }

    // method overriding concept
    start() {
        console.log("Honda started....")
    }

    yearOfManufacturing() {
        console.log(`YOM : ${this.year}`);
    }
}

class Maruthi extends Car{
     year: number;

    constructor(year: number, name: string, color: string, model: string) {
        super(name, color, model);
        this.year = year
    }

    // method overriding concept
   /*  start() {
        console.log("Maruti started....")
    } */

    yearOfManufacturing() {
        console.log(`YOM : ${this.year}`);
    }
}

// Honda object
let honda = new Honda(2027, "jazz", "white", "wbr");
honda.displayInfo();

// maruthi object
let maruthi=new Maruthi(2021,"Dezire","blue","sedan");
maruthi.start();
maruthi.displayInfo();
maruthi.yearOfManufacturing();

// parent class variable holding child class objects
let car:Car = new Honda(2027, "jazz", "white", "wbr");
car.displayInfo();
car.start();

