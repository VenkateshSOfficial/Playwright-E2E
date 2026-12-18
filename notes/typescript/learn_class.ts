/* 

1. how to create a class
2. read only property
3. optional property
4. static variables and methods
   static properties/methods are common to all instances of the class and can be accessed without creating an object of the class.
   static properties/methods can be accessed using the class name directly.
   static properties/methods can be modified using any object of the class.

*/

class Student {
  readonly studentId: number; /* read only allows to store the value only once, that too via constructor only : csn extract but cannot modify the value */
  name: string;
  email?: string; /* ? means optional property */
  static schoolName: string = "greenwood high school"; // shared amng all the objects

  constructor(
    studentId: number,
    name: string,
    email?: string,
  ) {
    this.studentId = studentId;
    this.name = name;
    this.email = email;
  }

  // method
  displayStudentInfo(): void {
    console.log(`Student ID: ${this.studentId}`);
    console.log(`Name: ${this.name}`);
    console.log(`Email:${this.email ? this.email : " Not provided"}`);
    console.log(`School Name: ${Student.schoolName}`);
  }
  static changeSchoolName(newSchoolName: string): void {
    Student.schoolName = newSchoolName;
  }

}

let Ram = new Student(1, "Ram");
let Sachin = new Student(2, "Sachin");
Ram.displayStudentInfo();
Sachin.displayStudentInfo();
Student.changeSchoolName("bluewood high school");
Ram.displayStudentInfo();
Sachin.displayStudentInfo();    

//Ram.studentId = 10; /* can read the value */
Ram.email = "ram_new@example.com"; /* can modify optional property */
