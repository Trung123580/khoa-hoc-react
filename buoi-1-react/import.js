console.log('file import')
// import { sum, box, arrowFunc } from './js.js';
// console.log(sum(1, 2));
// console.log(box());
// console.log(arrowFunc());

export function sum(a, b) {
  return a + b
}

export const handleAlert = (message) => {
  alert(message)
}

export const user = {
  name: 'Trung',
}
