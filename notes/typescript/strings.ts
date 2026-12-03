/* 
string -> Text value or a combination of characters
1. single quote : string literal ('singleQuote') 
2. double quote : string literal ("doubleQuote")
3. backtick(``) -> string template when we try to use a string variable
*/

// declaration of strings

let str1:string="This is a string with double quote";
let str2:string='This is a string with single quote';
let str3:string=`This is backtick string`;

console.log(str1);
console.log(str2);
console.log(str3);

// when to use back tick operator

let num:number=10;
console.log(`The num is ${num}`);

// string methods

let str:string="hello typescript";
let strCaps:string="HELLO! TYPESCRIPT";

// 1. length -> To find the length of the string
console.log(`length of str is ${str.length}`);

// 2. toUpperCase() and toLowerCase() to convert the cases of a string
console.log(`Converted to upper case : ${str.toUpperCase()}`);
console.log(`Converted to lower case : ${str.toLowerCase()}`);

// 3. charAt(index) amnd indexOf(string)
console.log(`The value on index 12 is ${str.charAt(12)}`);
console.log(`The index of S is ${str.indexOf('s')}`);

// 4. substring()
let greet:string="welcome";
console.log(`substring : ${greet.substring(3,7)}`);

/* 044 33661234
044 66651234 */

// 5. includes() -> returns true or false (boolean value will be returned)
console.log(` abc : : ${greet.includes('abc')}`);
console.log(` typescript ? ${greet.includes('Come')}`);

// 6. startswith() and endswith() -> returns boolean value (true or false)
console.log(`starts with hello ? ${greet.startsWith('wel')}`)
console.log(`ends with come ? ${greet.endsWith('come')}`)

// 7. replace() -> replaces the string
let replaced:string=greet.replace("welcome","Javascript");
console.log(`Replaced string : ${replaced}`);

// 8. split() -> break the string into multiple parts based on the delimeter, returns an array
let splitGreet:string[]=str.split(" ");
console.log(`split values : ${splitGreet[0]}`);

// 9. trim(), trimStart(), trimEnd()

let learntrim:string=" kaushi  is good guy "
// trim()
console.log(`original string : ${learntrim}`);
console.log(`trim() -> ${learntrim.trim()}`);
console.log(`trimStart() -> ${learntrim.trimStart()}`);
console.log(`trimEnd() -> ${learntrim.trimEnd()}`);

// 10. concat() -> join two or more strings
let name1: string="Kaushik";
let name2:string="Swaminathan";
console.log(`Concatinated name : ${name1.concat(name2)}`); // always recomended
console.log(`Concatinated name : ${name1 + " " + name2}`); // not recomended

// concept of string immitability

let values:number=10;
let adVal:number=values+5;
console.log(adVal);
console.log(values);
