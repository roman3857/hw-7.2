const massiw = ["3", "1", "8"];
massiw[1] = "10";
console.log(massiw);

const massiw2 = ["Roma", "Denys", "Wowa"];
massiw2.push = "Macsym";
console.log(massiw2);

let arr = [1, 2, 3, 4, 5];

let sum = 0;
for (let i = 0; i < arr.length; i++) {
  sum += arr[i];
}

console.log(sum);

let numbers = [3, 7, 1, 9, 5];

for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}

let words = ["apple", "banana", "cat", "computer", "sun"];

for (let i = 0; i < words.length; i++) {
  if (words[i].length > 5) {
    console.log(words[i]);
  }
}

let numbers2 = [5, 12, 7, 3, 18, 9, 21, 4, 6, 10];

let max = numbers2[0];

for (let i = 1; i < numbers2.length; i++) {
  if (numbers2[i] > max) {
    max = numbers2[i];
  }
}

console.log("Максимальне число:", max);

let numbers3 = [5, 12, 7, 3, 18, 9, 21, 4, 6, 10];

for (let i = 0; i < numbers3.length; i++) {
  if (numbers3[i] % 2 === 0) {
    console.log(numbers3[i]);
  }
}

