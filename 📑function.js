// var uzgaruvchi = prompt("salom👋").trim();
// var uzgaruvchi = prompt("").trim();
// function calc(a) {
//     console.log(a);
// }

// function calc(b) {
//     if(b % 0){
//         console.log(b);
//     }
// }

// calc(20);
// calc(70);
// calc(60);
// calc(50);
// calc(40);
// calc(30);
// calc(10);

// calc("salom");




var ism = prompt("Ismingizni yozing").trim();
var name = "";

for (var i = ism.length - 1; i >= 0; i--) {
    name += ism[i];
}
console.log(name);