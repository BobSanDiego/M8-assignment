//STEP 1
let favoriteMovies1 = [
  "Oh Brother, Where Art Thou?",
  "Die Hard",
  "Raising Arizona",
  "There's Something About Mary",
  "It's a Wonderful Life",
];
console.log(favoriteMovies1[1]);

//STEP 2
let movies2 = new Array(5);
movies2[0] = "Oh Brother, Where Art Thou?";
movies2[1] = "Die Hard";
movies2[2] = "Raising Arizona";
movies2[3] = "There's Something About Mary";
movies2[4] = "It's a Wonderful Life";
console.log(movies2[0]);

//STEP 3
let movies3 = new Array(5);
movies3[0] = "Oh Brother, Where Art Thou?";
movies3[1] = "Die Hard";
movies3[2] = "Raising Arizona";
movies3[3] = "There's Something About Mary";
movies3[4] = "It's a Wonderful Life";

movies3.splice(2, 0, "Saving Private Ryan");
console.log(movies3.length);

//STEP 4
let movies4 = [
  "Oh Brother, Where Art Thou?",
  "Die Hard",
  "Raising Arizona",
  "There's Something About Mary",
  "It's a Wonderful Life",
];
delete movies4[0];
console.log(movies4);

//STEP 5
let movies5 = [
  "Oh Brother, Where Art Thou?",
  "Die Hard",
  "Raising Arizona",
  "There's Something About Mary",
  "It's a Wonderful Life",
  "Saving Private Ryan",
  "Forrest Gump",
];

for (let index in movies5) {
  console.log(movies5[index]);
}

//STEP 6
let movies6 = [
  "Oh Brother, Where Art Thou?",
  "Die Hard",
  "Raising Arizona",
  "There's Something About Mary",
  "It's a Wonderful Life",
  "Saving Private Ryan",
  "Forrest Gump",
];

for (let movie of movies6) {
  console.log(movie);
}

//STEP 7
let movies7 = [
  "Oh Brother, Where Art Thou?",
  "Die Hard",
  "Raising Arizona",
  "There's Something About Mary",
  "It's a Wonderful Life",
  "Saving Private Ryan",
  "Forrest Gump",
];
movies7.sort();

for (let movie of movies7) {
  console.log(movie);
}

//STEP 8
let movies8 = [
  "Oh Brother, Where Art Thou?",
  "Die Hard",
  "Raising Arizona",
  "There's Something About Mary",
  "It's a Wonderful Life",
  "Saving Private Ryan",
  "Forrest Gump",
];

let leastFavMovies8 = ["Sharknado", "The English Patient", "Twilight"];

console.log("Movies I like:\n");
for (let movie of movies8) console.log(movie);

console.log("\nMovies I regret watching:\n");
for (let movie of leastFavMovies8) console.log(movie);

//STEP 9
let movies9 = [
  "Oh Brother, Where Art Thou?",
  "Die Hard",
  "Raising Arizona",
  "There's Something About Mary",
  "It's a Wonderful Life",
  "Saving Private Ryan",
  "Forrest Gump",
];
let leastFavMovies9 = ["Sharknado", "The English Patient", "Twilight"];

let allMovies9 = movies9.concat(leastFavMovies9);
allMovies9.sort().reverse();

for (let movie of allMovies9) console.log(movie);

//STEP 10
let movies10 = [
  "Oh Brother, Where Art Thou?",
  "Die Hard",
  "Raising Arizona",
  "There's Something About Mary",
  "It's a Wonderful Life",
  "Saving Private Ryan",
  "Forrest Gump",
];
let leastFavMovies10 = ["Sharknado", "The English Patient", "Twilight"];

let allMovies10 = movies10.concat(leastFavMovies10);
allMovies10.sort().reverse();

console.log(allMovies10[allMovies10.length - 1]);

//STEP 11
let movies11 = [
  "Oh Brother, Where Art Thou?",
  "Die Hard",
  "Raising Arizona",
  "There's Something About Mary",
  "It's a Wonderful Life",
  "Saving Private Ryan",
  "Forrest Gump",
];
let leastFavMovies11 = ["Sharknado", "The English Patient", "Twilight"];

let allMovies11 = movies11.concat(leastFavMovies11);
allMovies11.sort().reverse();

console.log(allMovies11[0]);

//STEP 12
let movies12 = [
  "Oh Brother, Where Art Thou?",
  "Die Hard",
  "Raising Arizona",
  "There's Something About Mary",
  "It's a Wonderful Life",
  "Sharknado",
  "The English Patient",
  "Twilight",
];
let leastFavMovies12 = ["Sharknado", "The English Patient", "Twilight"];

for (let i = 0; i < movies12.length; i++) {
  if (leastFavMovies12.includes(movies12[i])) {
    console.log(`Index of disliked movie "${movies12[i]}": ${i}`);
    movies12[i] = "Inception";
  }
}

console.log(movies12);

//STEP 13
let movies13 = [
  ["Oh Brother, Where Art Thou?", 1],
  ["Die Hard", 2],
  ["Raising Arizona", 3],
  ["There's Something About Mary", 4],
  ["It's a Wonderful Life", 5],
];

let movieNames13 = movies13.flat().filter((item) => typeof item === "string");

console.log(movieNames13);

//STEP 14
let employees14 = ["ZAK", "JESSICA", "MARK", "FRED", "SALLY"];

let showEmployee14 = function (employeeArray) {
  console.log("Employees:\n");
  for (let employee of employeeArray) console.log(employee);
};

showEmployee14(employees14);

//STEP 15
function filterValues15(arr) {
  return arr.filter(Boolean);
}
console.log(filterValues15([58, "", "abcd", true, null, false, 0]));

//STEP 16
function getRandomItem16(arr) {
  let randomIndex = Math.floor(Math.random() * arr.length);
  return arr[randomIndex];
}
let numbers16 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(getRandomItem16(numbers16));

//STEP 17
function getLargestNumber17(arr) {
  return Math.max(...arr);
}
let numericArray17 = [10, 5, 25, 8, 15];
console.log(getLargestNumber17(numericArray17));
