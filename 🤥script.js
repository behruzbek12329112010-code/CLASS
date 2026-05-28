function add(a, b) {
    console.log(a + b)
    
}
function s(a, b) {
    console.log(a - b)
    
}
function m(a, b) {
    console.log(a * b)
    
}
function divide(a, b) {
    console.log(a / b)
    
}
// var add = (a, b) => a + b;
// var s = (a, b) => a - b;
// var m = (a, b) => a * b;
// var divide = (a, b) => b === 0 ? "Xato Nolga bo'lish mumkinmas" : a / b;

var son1 = prompt("Birinchi sonni kiriting:").trim().toLowerCase();
var amal = prompt("Amalni kiriting + - * /:");
var son2 = prompt("Ikkinchi sonni kiriting:").trim().toLowerCase();

var n1 = parseFloat(son1);
var n2 = parseFloat(son2);

var natija;

if (isNaN(n1) || isNaN(n2)) {
    natija = "Xato";
} else {
    switch (amal) {
        case '+': natija = add(n1, n2); break;
        case '-': natija = s(n1, n2); break;
        case '*': natija = m(n1, n2); break;
        case '/': natija = divide(n1, n2); break;
        default: natija = "Xato";
    }
}

console.log(`Hisob: ${n1} ${amal} ${n2} = ${natija}`);
