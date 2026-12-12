//პროფილის ბარათის შექმნა და მონაცემების ტიპების შემოწმება

const fullName = "ქეთევანი"
const city = "თბილისი"

let age = 22;
let completedLectures = 2;
let isEmployed = true;

completedLectures = completedLectures + 1;

console.log(`სახელი: ${fullName}
ქალაქი: ${city}
ასაკი: ${age} 
გავლილი ლექციები: ${completedLectures}
დასაქმებული: ${isEmployed}`);

console.log(typeof fullName);
console.log(typeof age);
console.log(typeof isEmployed);
