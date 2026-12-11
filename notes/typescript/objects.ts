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
employee.job="doctor";
employeeDetails.salary=100000;

console.log(` New job : ${employee.job}`);
console.log(`New salary : ${employeeDetails.salary}`);

/* 2. Inline type object -> we also define datatype of keys(TS) */

// object declaration (creating the structure) but no initialization
let student:{
    name : string,
    age:number,
    grade:string,
    getSummary():string,
}={
    name:"Arrow",
    age:25,
    grade:"A",
    getSummary:function(){
        return `${this.name} is ${this.age} years old and scored ${this.grade} grade`
    }
}

console.log(student.getSummary());
