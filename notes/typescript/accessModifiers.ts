/* 

access modifiers : 
==================
1. public
2. protected
3. private

The above access modifiers are used t o define the scope

*/

class Person {
    /* by default, when no keyword is given before the properties its public */
    public name: string; // (public) can be accessd everywhere and anywhere
    protected age: number; // protected means can be accessed in this class and the child class to this class
    private ssn: number; // access from within this class only, not even accessable to subclasses

    constructor(name: string, age: number, ssn: number) {
        this.name = name;
        this.age = age;
        this.ssn = ssn;
    }

    display() {
        console.log(`Name : ${this.name}, Age : ${this.age}, Ssn : ${this.ssn}`);
    }
}

class Employee extends Person {
    private employeeId: number;
    constructor(name: string, age: number, ssn: number, employeeId: number) {
        super(name, age, ssn);
        this.employeeId = employeeId;
    }
    showEmployeeDetails() {
        console.log(`Name : ${this.name}`);
        console.log(`Age : ${this.age}`);
        /* 
        console.log(`Ssn : ${this.ssn}`); -> private property
        Error: Property 'ssn' is private and only accessible within class 'Person'. 
        */
        console.log(`Employee ID : ${this.employeeId}`);
    }
}

let emp = new Employee("John", 20, 12345, 101);
emp.display();
console.log("*********************");
emp.showEmployeeDetails();