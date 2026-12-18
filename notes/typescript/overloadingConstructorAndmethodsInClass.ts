// method overloading and constructor over loading

class Calculator {
  constructor(); // default constructor
  constructor(a: number, b: number); // parameterized constructor

  constructor(a?: number, b?: number) {
    a !== undefined && b !== undefined
      ? console.log(`SUM : ${a + b}`)
      : console.log(`Default constructor called `, 0);
  }

  /* method overloading */
  add(a: number, b: number): number;
  add(a: number, b: number, c: number): number;

  add(a: number, b: number, c?: number): number {
    return c !== undefined ? a + b + c : a + b;
  }
}

let calc1 = new Calculator();
let calc2 = new Calculator(5, 10);
console.log(calc1.add(2, 3));
console.log(calc2.add(1, 2, 3));
