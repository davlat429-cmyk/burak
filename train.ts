console.log("lets train")
// TASK L
let makeReverse = function(reverser: string) {
let word = reverser
let str = "Im davlat from mit";
let result = "";
let soz = "";
    for(let index = 0; index < word.length; index++){
        if(str[index] === " ") {
            result += soz + " ";
            soz = "";
        } else soz = str[index] + soz;
    }
    result += soz
    return result;
}
let result = makeReverse ("Im davlat from mit");
console.log(result)






// let aralash: number | string ="hello";

// aralash = 125;


// // Objects
// interface Odamcha {
//     name: string,
//     age: number,
//     nation: string,
// }

// let odamcha: Odamcha = {
//     name: 'Jinx',
//     age: 20,
//     nation: "arcane",
// }


// // Arrays
// let skills: (string| number)[];
// skills = ["nimadir", "kimdir", 100]


// // Class
// class Person {
//     age: number;
//     firstName: string;

//     constructor(age: number, firstName: string){
//     this.age = age;
//     this.firstName = firstName;
//     }
// }