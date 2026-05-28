

var userr = prompt("Nechta nomer kerak?"); 
var surte = [];

function getNumber() {
  return Math.trunc(Math.random() * 100000)
    .toString()
    .padEnd(7, "0");
}

for (var i = 0; i < userr; i++) {
  var Nan = "+998 (93)" + getNumber();
  surte.push(Nan);
}
console.log(surte);

var caunt = {};

for (var i = 0; i < surte.length; i++) {
  var Nan = surte[i];
  if (caunt[Nan]) {
    caunt[Nan]++;

  } else {
    caunt[Nan] = 1;
  }
}

// for (var kofe in caunt) {
//   if (caunt[kofe] > 1) {
//     console.log(kofe + "  " + caunt[kofe] + " marta takrorlandi");
//   }
// }

















