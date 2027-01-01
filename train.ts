console.log("lets train")
//TASK Q
 function hasProperty (obj:any, property: any) {
    return property in obj
};
const result = hasProperty({ name: "BMW" }, "name")
console.log(result)

// TASK P
// function objecttoArray (obj: any): any[] {
//     let arr = [];
//     for (let key in obj) {
//         arr.push([key, obj[key]]);
//     }
//     return arr
// }
// const result = objecttoArray({a: 10, b: 20})
// console.log(result)
//TASK O
    // function calculateSumofNumbers(arr: any[]): number {
    //     let count = 0
    //     for (let index = 0; index < arr.length; index++) {
    //         if (typeof arr[index] === "number") {
    //             count += arr[index];
    //         }
    //     }
    //     return count
    // }
    // const result = calculateSumofNumbers(["10", 10, {son: 46}, true, 5, 8])
    // console.log("natija:", result)


//TASK N
// const palindromCheck = function(word:string){
//     let reverse = ""
//     for (let index = word.length -1; index >= 0; index--){
//         reverse += word[index];
//     }
//     if(reverse === word ){
//        return true;
//     } else { 
//         return false
//     };
// }
// const result = palindromCheck("dad")
// const result2 = palindromCheck("mother")

// console.log('natija:', result)
// console.log('natija2:', result2)



//TASK M
// let getSquareNumbers = function(numbers:number[]) {
//     let arr = []
//     for(let index = 0; index < numbers.length; index++){

//     arr.push({
//         number: numbers[index],
//         square: numbers[index] * numbers[index]
//         })
//     } 
//     return arr
// } 
// let result = getSquareNumbers([1,2,3])
// console.log('natija', result)


// // TASK L
// let makeReverse = function(reverser: string) {
// let word = reverser
// let str = "Im davlat from mit";
// let result = "";
// let soz = "";
//     for(let index = 0; index < word.length; index++){
//         if(str[index] === " ") {
//             result += soz + " ";
//             soz = "";
//         } else soz = str[index] + soz;
//     }
//     result += soz
//     return result;
// }
// let result = makeReverse ("Im davlat from mit");
// console.log(result)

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
//}


/*. PROJECT STANDARDS:
    -Logging standards by morgan
    -Naming standards
         function, method, variable => CAMEL    goHome
         class = PASCAL                         MemberService
         folder => KEBAB                        router-admin
         css => SNAKE                           button_style
    
    
    -ERROR handling
*/