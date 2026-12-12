/* 

Objects : 
=============
1. object contains properties and behaviour
2. object contains variables and methods
2. object is collection of key and value pairs

*/

/* 

Empleyee object :
=================
employee name, id, designation -> properties or variables
employee bonus, employee details -> behaviour or variables

*/

/* 

Different ways to create an object (JS / TS)
1. using object type -> directly define the values for variable(JS/TS)
2. Inline type object -> we also define datatype of keys(TS)
3. using type aliases(JS/TS)
4. using classes(JS ES16/TS)

*/

/* 

1. using object type -> directly define the values for variable(JS/TS)
Typescript 'object' type represents all values that are not in primitive types  

*/
let employee = {
    name: "John",
    age: 30,
    salary: 50000,
    job: "Tester"
}
// when using object keyword to represent the type then we can create only key value pairs and no methods
// we can create methods by exclusing the type as object

let employeeDetails = {
    name: "John",
    age: 30,
    salary: 50000,
    job: "Tester",
    getDetails: function (): string {
        return `${this.name} aged ${this.age} is a ${this.job} earning RS.${this.salary}`
    }
}

console.log(typeof (employee));
console.log(typeof (employeeDetails));

/* 

accessing methods :
===================
1. using dot(.) operator
2. bracket () notation

*/

// 1. using dot(.) operator
console.log(`The Employee name is ${employee.name}`)
console.log(`The employee details : ${employeeDetails.getDetails()}`)

// 2. bracket () notation
console.log(`The salary : ${employee["salary"]}`)
console.log(`The salary : ${employeeDetails["getDetails"]()}`)


// modifying the values : 
//======================
employee.job = "doctor";
employeeDetails.salary = 100000;

console.log(` New job : ${employee.job}`);
console.log(`New salary : ${employeeDetails.salary}`);

/* 2. Inline type object -> we also define datatype of keys(TS) */

// object declaration (creating the structure) but no initialization
let student: {
    name: string,
    age: number,
    grade: string,
    getSummary(): string,
} = {
    name: "Arrow",
    age: 25,
    grade: "A",
    getSummary: function () {
        return `${this.name} is ${this.age} years old and scored ${this.grade} grade`
    }
}

console.log(student.getSummary());

/* 3. using type aliases(JS/TS) */

// example 1 : 

type product = {
    name: string,
    price: number,
    getInfo(): string
}

let book1: product =
{
    name: "Learn Java",
    price: 200,
    getInfo: function (): string {
        return `The price of ${this.name} costs ${this.price}`
    }
}

let book2: product = {
    name: "learn TYPESCRIPT",
    price: 300,
    getInfo: function (): string {
        return `The price of ${this.name} costs ${this.price}`
    }
}

console.log(book2.getInfo());

/* intersection types */

type personal = {
    name: string,
    age: number
}

type contact = {
    email: string,
    phone: number
}

type candidate = personal & contact & {
    getContactinfo(): string
}

let details:candidate={
    name:"Ram",
    age:30,
    email:"abc@mail.com",
    phone:1234,
    getContactinfo:function():string {
        return `${this.name} is ${this.age} years old, email address is ${this.email} and mobile no is ${this.phone}`
    },

}

console.log(details.getContactinfo());

/* 4. using classes(JS ES16/TS) */

// creating a class

class Person{
    ssn:string;
    firstName:string;
    lastName:string;

    constructor(ssn:string,firstName:string,lastName:string){
        this.ssn=ssn
        this.firstName=firstName;
        this.lastName=lastName;
    }

    getFullName():string{ 
        return `${this.firstName} ${this.lastName}`;
    }

    getDetails():string{
        return `${this.ssn} NAME : ${this.getDetails()}`
    }
}

let person1=new Person("ENROLL001","Sachin","Tendulkar");
console.log(`The full name : ${person1.getFullName()}`);