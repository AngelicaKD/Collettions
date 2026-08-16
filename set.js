function unique(arr) {
  return [...new Set(arr)];
} 

function union(setA, setB) {
  return new Set([...setA, ...setB]);
}

function intersection(setA, setB) {
  return new Set([...setA].filter(x => setB.has(x)));
}

function difference(setA, setB) {
  return new Set([...setA].filter(x => !setB.has(x)));
}

function countUniqueWords(text) {
  const words = text
    .toLowerCase()
    .match(/[а-яїієґa-z0-9']+/gi) || [];

  return new Set(words).size;
}


// unique
console.log(unique([1, 2, 2, 3, 3, 3, 4])); 
// [1, 2, 3, 4]

// union / intersection / difference
const a = new Set([1, 2, 3, 4]);
const b = new Set([3, 4, 5, 6]);

console.log(union(a, b));        // Set(6) {1, 2, 3, 4, 5, 6}
console.log(intersection(a, b));  // Set(2) {3, 4}
console.log(difference(a, b));    // Set(2) {1, 2}

// countUniqueWords
const text = "Кіт спить. Кіт грає. Собака теж грає, а кіт спить далі.";
console.log(countUniqueWords(text)); // 6

// .add(), .has(), .delete(), .size — базові операції
const s = new Set();
s.add(1).add(2).add(3);   // методи ланцюжком, add() повертає сам Set
console.log(s.has(2));    // true
s.delete(2);
console.log(s.has(2));    // false
console.log(s.size);      // 2