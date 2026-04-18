//1 - forEach

// const arr = [1 , 2 , 3 , 4]

// arr.forEach((a) => {
//    console.log(a);
// });

//2 - map
const arr1 = [1 , 2 , 3]

const map = arr1.map((a) => {
return a * 2
})
// console.log(map);


//3 !!!!!!!!!!!!!!!!!!!!!!!!!!!!!11
const arr2 = [1 , 2 , 3 , 4 , 5]

const filter = arr2.filter((b) =>{
    if( arr2 % 2 === 0){
        return b++
    }
    else {
        return 0
    }
})
// console.log(filter);

//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!


//4 - some

const arr = [1, 3, 5, 8];

const some = arr.some((a) => a % 2 === 0)
// console.log(some);//true


//5

const arr3 = [2, 4, 5];

const every = arr3.every((acc) => acc % 2 ===0)
// console.log(every);//false


//6

const fruits = ["apple", "banana", "orange"];

const includes = fruits.includes('banana')
console.log(includes);

console.log(fruits.indexOf('banana'));


//7
const num = [10, 20, 30];

const number = num.reduce((acc, num) => acc + num ,0)
console.log(number);