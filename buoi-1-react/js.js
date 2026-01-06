import { sum as TinhTong, handleAlert } from './import.js';
import { link } from './constant.js';
// as => sum = TinhTong
// 1. var c = 30; => vị trí đầu tiên trong file
// 2. let const

const root = document.getElementById('root')
root.innerHTML = `
    <h1> Hello React </h1>
    <ul>
        ${link.map(item => `<li><a href="${item.path}">${item.name}</a></li>`).join('')}
    </ul>
`;

// handleAlert('Hello world từ file js.js');
// 1. function sum => cấp 1
// 2. function arrowFunc, scope => cấp 2
    console.log({tinhTong: TinhTong( 1,9)});
    


let a = 10;
a = 15
var c = 30;
c = 12391293
c = function () {
    return 'đã thay đổi giá trị ban đầu, kiểu dữ liệu';
}
console.log(c());


let functionTest = function () {

}

functionTest = 'textasdasd'
console.log(functionTest);

console.log(a); // 10
// console.log(b); // undefined
console.log(c); // 30
const box = function () { // === hosting của biến let const
    // function expression
    return 'box';
}
// arrow function
const arrowFunc = () => { // === hosting của biến let const
    // function arrow
    return 'arrow function';
}
// box arrowFunc => giống nhau



function scope() {
    console.log('sum', sum(1, 2)); // log = 3
    // console.log('box ===' , box()); // log = box
    console.log('arrowFunc ===', arrowFunc()); // log = box

}

console.log(scope());

function sum(a, b) { // === hosting của biến var
    // nguyên thủy
    console.log(a, b);

    return a + b;
}

// const box = function () { // === hosting của biến let const
//     // function expression
//     return 'box';
// }
// // arrow function
// const arrowFunc = () => { // === hosting của biến let const
//     // function arrow
//     return 'arrow function';
// }

const b = 20;




console.log(sum(a, c));
console.log('string' + []);


// object
const so1 = 1

// let var => 

// tìm số lớn nhất trong 3 số

const array = [1, 2, 3, 123, 234, 444444]

// let max = array[0] // default 1 1 > 1
// for (let i = 0; i < array.length; i++) {
//     const item = array[i]; // 1 2 3
//     if (item < max) {
//         max = item
//     } else {
//         continue
//     }
// }

const findMax = (arr) => {
    // 1. var max = arr[0] // default 1 1 > 1
    let max = arr[0] // default 1 1 > 1
    
    for (let i = 0; i < arr.length; i++) {
        const item = arr[i]; // 1 2 3
        if (item > max) {
            max = item // const không thể gán lại giá trị
        } else {
            continue
        }
    }
    var max2 = arr[0] // default 1 1 > 1
    console.log({max});
    // return max
}

findMax(array);
// console.log({ max: findMax(array) });

// array.forEach((item, index, arr) => {
//     if(item > max) {

//     } else {
//         return null
//     }
// })

const student = { // object => đối tướng, this = student.name
    address: 'Hanoi',


    // ...rest
    name: 'Nguyen Van A',
    age: 18,
    isStatus: true,
    getName: () => {
        const root = document.getElementById('root');
        root.innerHTML = student.name
            + ' - '
            + student.address + ' - '
            // + student.age + ' tuổi'; // + công chuỗi
            + `${student.age} tuổi`; // + template strings
        return root
    }
}
// Destructuring
const { getName, address , ...rest } = student
// ...rest => phần còn lại của object student ( Rest Parameter )
// console.log({ rest });



// console.log(student.getName());

//spread operator []

const teamsA = ['A1', 'A2', 'A3', [1,3,4,5,5,6,6]] // => 'A1' === index 0
const teamsB = ['B1', [1,3,4,5,5,6,6], 'B2', 'B3']

// Rest Parameter
// const [index0, index1, index2] = teamsA
// const index0 = teamsA[0]
// const index1 = teamsA[1]
// index2 = 'A3333'
// console.log({index0});
// console.log({index2});


const newTeams = [...teamsA, ...teamsB]
console.log({newTeams});

const arrayV = [123,23,4,3]
const newArray = arrayV.unshift('new item')

console.log({newArray}); // length của mảng

console.log({arrayV});

//  forEach == for => return => ra gì 
// newTeams.forEach((item, index) => {
//     const newArray2 = []
//     if (Array.isArray(item)) {
//         newArray2.push(...item)
//     }else {
//         newArray2.push(item)
//     }
//     arrayV.push(...newArray2)
// })

console.log({arrayV});



// nguyên thủy // tham chiếu
// 'string', 12312, true, false, null, undefined //=> nguyên thủy
// [], {}, function () {}  // => tham chiếu ==> lưu theo địa chỉ ô nhớ

// if (count == max) return true
console.log('typeof', typeof function(){}); // object
// == => so sánh value
// === => so sánh value và kiểu dữ liệu
const mangA = [] // địa chỉ ô nhớ 0x123456
const mangB = [] // địa chỉ ô nhớ 0x987654
console.log('so sanh',  function () {} == function () {}  ) 

console.log(1 === 1);

// => sonh sánh dữ liệu tham chiếu, nó so sánh địa chỉ ô nhớ
// const 
